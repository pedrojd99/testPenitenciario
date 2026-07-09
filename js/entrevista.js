// Simulador de entrevista personal — modal con streaming SSE contra /api/tribunal.
// El tribunal pregunta (trato de usted), el opositor responde; al turno 15 el
// servidor cierra con la evaluación final.

window.IIAPP = window.IIAPP || {};

window.IIAPP.Entrevista = (function() {
  const MAX_TURNS = 15;

  const state = {
    overlay: null,
    busy: false,
    closed: false,
    turnCount: 0,
    messages: []            // { role: 'user'|'assistant', content }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function enabled() {
    const cfg = window.IIAPP.CONFIG || {};
    return !!cfg.appToken;
  }

  function addMsg(role, text) {
    const wrap = state.overlay.querySelector('#ent-msgs');
    const div = document.createElement('div');
    div.className = 'ent-msg ent-' + role;
    div.innerHTML = esc(text).replace(/\n/g, '<br>');
    wrap.appendChild(div);
    wrap.scrollTop = wrap.scrollHeight;
    return div;
  }

  function addNote(text) {
    const wrap = state.overlay.querySelector('#ent-msgs');
    const div = document.createElement('div');
    div.className = 'ent-msg ent-note';
    div.textContent = text;
    wrap.appendChild(div);
    wrap.scrollTop = wrap.scrollHeight;
  }

  function setBusy(b) {
    state.busy = b;
    const btn = state.overlay && state.overlay.querySelector('#ent-send');
    const input = state.overlay && state.overlay.querySelector('#ent-input');
    if (btn) btn.disabled = b || state.closed;
    if (input) input.disabled = b || state.closed;
  }

  function updateTurns() {
    const el = state.overlay && state.overlay.querySelector('#ent-turns');
    if (el) el.textContent = `Turno ${Math.min(state.turnCount, MAX_TURNS)} / ${MAX_TURNS}`;
  }

  function closeInterview() {
    state.closed = true;
    setBusy(false);
    const input = state.overlay.querySelector('#ent-input');
    const btn = state.overlay.querySelector('#ent-send');
    if (input) { input.disabled = true; input.placeholder = 'Entrevista finalizada'; }
    if (btn) btn.disabled = true;
    addNote('La entrevista ha terminado. Puedes cerrar esta ventana y volver a empezar cuando quieras.');
  }

  async function requestTurn(userText) {
    if (state.busy || state.closed) return;
    setBusy(true);

    if (userText != null) {
      addMsg('user', userText);
      state.messages.push({ role: 'user', content: userText });
    }

    const target = addMsg('assistant', '…');
    let acc = '';
    let doneInfo = null;
    let gotClosed = false;

    try {
      let alias = 'el opositor';
      try {
        const profile = await window.IIAPP.Storage.getAllProfile();
        if (profile.alias) alias = profile.alias;
        else if (profile.name) alias = profile.name;
      } catch (e) { /* sin perfil */ }

      await window.IIAPP.streamSSE('/api/tribunal', {
        mode: 'entrevista',
        alias,
        messages: state.messages.slice(-40)
      }, {
        token: (t) => {
          acc += (typeof t === 'string' ? t : '');
          target.innerHTML = esc(acc).replace(/\n/g, '<br>');
          const wrap = state.overlay.querySelector('#ent-msgs');
          wrap.scrollTop = wrap.scrollHeight;
        },
        done: (d) => { doneInfo = d; },
        closed: () => { gotClosed = true; },
        error: () => { throw new Error('internal_error'); }
      });

      if (!acc) acc = '(sin respuesta)';
      state.messages.push({ role: 'assistant', content: acc });
      state.turnCount = (doneInfo && doneInfo.turnCount) || (state.turnCount + 1);
      updateTurns();
      setBusy(false);

      if (gotClosed || (doneInfo && doneInfo.closed) || state.turnCount >= MAX_TURNS) {
        closeInterview();
      } else {
        const input = state.overlay.querySelector('#ent-input');
        if (input) input.focus();
      }
    } catch (err) {
      const code = err && err.message;
      target.className = 'ent-msg ent-note';
      target.textContent = code === 'rate_limited'
        ? 'Demasiadas peticiones seguidas. Espera unos minutos y continúa.'
        : code === 'interview_closed'
          ? 'La entrevista ya alcanzó el máximo de turnos.'
          : code === 'unauthorized' || code === 'service_disabled'
            ? 'El simulador no está disponible en este despliegue.'
            : 'No se pudo conectar con el simulador. Comprueba tu conexión e inténtalo de nuevo.';
      if (userText != null) state.messages.pop();
      setBusy(false);
      if (code === 'interview_closed') closeInterview();
    }
  }

  function start() {
    if (!enabled()) {
      alert('El simulador de entrevista no está disponible en este despliegue (falta configurar el token de la app).');
      return;
    }
    // Reset completo por entrevista
    if (state.overlay) state.overlay.remove();
    state.messages = [];
    state.turnCount = 0;
    state.closed = false;
    state.busy = false;

    const overlay = document.createElement('div');
    overlay.className = 'tribunal-overlay';
    overlay.innerHTML = `
      <div class="tribunal-modal ent-modal">
        <div class="modal-head">
          <div>
            <h3>Entrevista personal — simulación</h3>
            <span class="text-muted small" id="ent-turns">Turno 0 / ${MAX_TURNS}</span>
          </div>
          <button class="btn-link" onclick="IIAPP.Entrevista.exit()">✕ Salir</button>
        </div>
        <div class="modal-body ent-body">
          <p class="text-muted small ent-intro">El tribunal le hará preguntas sobre motivación,
          experiencia, casos hipotéticos y gestión de conflictos. Responda con naturalidad y
          concreción — la evaluación llega al final. Trato de usted, como en la prueba real.</p>
          <div id="ent-msgs" class="ent-msgs"></div>
          <form id="ent-form" class="ent-inputrow">
            <textarea id="ent-input" rows="2" maxlength="1200"
                      placeholder="Escriba su respuesta al tribunal..."></textarea>
            <button id="ent-send" class="btn btn-primary" type="submit">Responder</button>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    state.overlay = overlay;

    overlay.querySelector('#ent-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = overlay.querySelector('#ent-input');
      const text = input.value.trim();
      if (!text || state.busy || state.closed) return;
      input.value = '';
      requestTurn(text);
    });
    // Enter envía, Shift+Enter hace salto de línea
    overlay.querySelector('#ent-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        overlay.querySelector('#ent-form').requestSubmit();
      }
    });

    // Primer turno: el tribunal abre con la pregunta de motivación
    requestTurn(null);
  }

  function exit() {
    if (state.messages.length > 1 && !state.closed) {
      if (!confirm('¿Salir de la entrevista? Se perderá la conversación actual.')) return;
    }
    if (state.overlay) state.overlay.remove();
    state.overlay = null;
    state.closed = true;
  }

  return { start, exit };
})();
