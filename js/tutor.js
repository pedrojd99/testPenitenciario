// Tutor IA — chat flotante con streaming SSE contra /api/tutor.
// Cita el articulado (LOGP/RP/CE) usando el temario_full que carga el servidor.
// Cuota diaria en cliente (localStorage) además del rate-limit del servidor.

window.IIAPP = window.IIAPP || {};

window.IIAPP.Tutor = (function() {
  const QUOTA_KEY = 'iiapp_tutor_quota';

  const state = {
    built: false,
    open: false,
    busy: false,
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

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function quota() {
    const limit = (window.IIAPP.CONFIG && window.IIAPP.CONFIG.tutorDailyLimit) || 10;
    let q = null;
    try { q = JSON.parse(localStorage.getItem(QUOTA_KEY)); } catch (e) { /* corrupto */ }
    if (!q || q.day !== todayKey()) q = { day: todayKey(), used: 0 };
    return { ...q, limit, left: Math.max(0, limit - q.used) };
  }

  function useQuota() {
    const q = quota();
    q.used += 1;
    try { localStorage.setItem(QUOTA_KEY, JSON.stringify({ day: q.day, used: q.used })); } catch (e) { /* lleno */ }
    updateQuotaBadge();
  }

  function updateQuotaBadge() {
    const el = document.getElementById('tutor-quota');
    if (el) el.textContent = enabled() ? `${quota().left}/${quota().limit} hoy` : 'no disponible';
  }

  // ----- DOM -----

  function build() {
    if (state.built) return;
    state.built = true;

    const fab = document.createElement('button');
    fab.id = 'tutor-fab';
    fab.className = 'tutor-fab';
    fab.title = 'Tutor IA';
    fab.innerHTML = '💬';
    fab.onclick = () => toggle();
    document.body.appendChild(fab);

    const panel = document.createElement('div');
    panel.id = 'tutor-panel';
    panel.className = 'tutor-panel hidden';
    panel.innerHTML = `
      <div class="tutor-head">
        <div>
          <div class="tutor-title">Tutor IA</div>
          <div class="tutor-sub">Responde con cita del articulado · <span id="tutor-quota"></span></div>
        </div>
        <button class="btn-link" onclick="IIAPP.Tutor.close()">✕</button>
      </div>
      <div id="tutor-msgs" class="tutor-msgs"></div>
      <form id="tutor-form" class="tutor-inputrow">
        <input id="tutor-input" type="text" maxlength="500" autocomplete="off"
               placeholder="Pregunta sobre el temario (LOGP, RP, CE...)">
        <button id="tutor-send" class="btn btn-primary" type="submit">Enviar</button>
      </form>
    `;
    document.body.appendChild(panel);

    panel.querySelector('#tutor-form').addEventListener('submit', (e) => {
      e.preventDefault();
      send();
    });

    if (!enabled()) {
      addSystemNote('El tutor IA no está disponible en este despliegue (falta configurar el token de la app). El resto de la app funciona con normalidad.');
    } else {
      addSystemNote('Hola. Pregúntame cualquier duda del temario oficial: respondo citando el artículo concreto (p. ej. "LOGP art. 25"). Durante la beta tienes ' + quota().limit + ' consultas al día.');
    }
    updateQuotaBadge();
  }

  function addSystemNote(text) {
    const wrap = document.getElementById('tutor-msgs');
    if (!wrap) return;
    const div = document.createElement('div');
    div.className = 'tutor-msg tutor-note';
    div.textContent = text;
    wrap.appendChild(div);
    wrap.scrollTop = wrap.scrollHeight;
  }

  function addMsg(role, text) {
    const wrap = document.getElementById('tutor-msgs');
    const div = document.createElement('div');
    div.className = 'tutor-msg tutor-' + role;
    div.innerHTML = esc(text).replace(/\n/g, '<br>');
    wrap.appendChild(div);
    wrap.scrollTop = wrap.scrollHeight;
    return div;
  }

  // ----- Contexto del opositor -----

  async function buildContext() {
    const ctx = {};
    try {
      const profile = await window.IIAPP.Storage.getAllProfile();
      if (profile.alias) ctx.alias = profile.alias;
    } catch (e) { /* sin perfil */ }
    try {
      const mods = await window.IIAPP.Stats.byModule();
      const stats = {};
      Object.values(mods).forEach(m => {
        if (m.accuracy != null) stats[m.moduleNumber] = Math.round(m.accuracy);
      });
      if (Object.keys(stats).length) ctx.moduleStats = stats;
    } catch (e) { /* sin datos */ }
    const test = window.IIAPP.App && window.IIAPP.App.test;
    if (test && !test.finished) {
      const q = test.questions[test.currentIndex];
      // Solo se manda la pregunta actual si ya está respondida (feedback),
      // para que el tutor no dé la respuesta antes de intentarla.
      if (q && test.answers.length > test.currentIndex) {
        ctx.currentQuestionId = q.id;
        ctx.currentTopicId = 'T' + q.topic;
      }
    }
    return ctx;
  }

  // ----- Envío -----

  async function send(prefill) {
    if (state.busy) return;
    build();
    const input = document.getElementById('tutor-input');
    const text = (prefill != null ? prefill : input.value).trim();
    if (!text) return;

    if (!enabled()) {
      addSystemNote('El tutor IA no está disponible en este despliegue.');
      return;
    }
    if (quota().left <= 0) {
      addSystemNote('Has agotado las consultas de hoy. Vuelve mañana — el límite se reinicia a medianoche.');
      return;
    }

    input.value = '';
    state.busy = true;
    document.getElementById('tutor-send').disabled = true;

    addMsg('user', text);
    state.messages.push({ role: 'user', content: text });

    const target = addMsg('assistant', '…');
    let acc = '';

    try {
      const ctx = await buildContext();
      await window.IIAPP.streamSSE('/api/tutor', {
        messages: state.messages.slice(-12),
        context: ctx
      }, {
        token: (t) => {
          acc += (typeof t === 'string' ? t : '');
          target.innerHTML = esc(acc).replace(/\n/g, '<br>');
          const wrap = document.getElementById('tutor-msgs');
          wrap.scrollTop = wrap.scrollHeight;
        },
        error: () => { throw new Error('internal_error'); }
      });
      if (!acc) acc = '(sin respuesta)';
      state.messages.push({ role: 'assistant', content: acc });
      useQuota();
    } catch (err) {
      const code = err && err.message;
      target.className = 'tutor-msg tutor-note';
      target.textContent = code === 'rate_limited'
        ? 'Demasiadas consultas seguidas. Espera unos minutos e inténtalo de nuevo.'
        : code === 'unauthorized' || code === 'service_disabled'
          ? 'El tutor IA no está disponible en este despliegue.'
          : 'No se pudo conectar con el tutor. Comprueba tu conexión e inténtalo de nuevo.';
      // No consumir cuota ni guardar el turno fallido
      state.messages.pop();
    } finally {
      state.busy = false;
      const btn = document.getElementById('tutor-send');
      if (btn) btn.disabled = false;
    }
  }

  // ----- API pública -----

  function open() {
    build();
    state.open = true;
    document.getElementById('tutor-panel').classList.remove('hidden');
    document.getElementById('tutor-fab').classList.add('tutor-fab-open');
    updateQuotaBadge();
    const input = document.getElementById('tutor-input');
    if (input) input.focus();
  }

  function close() {
    if (!state.built) return;
    state.open = false;
    document.getElementById('tutor-panel').classList.add('hidden');
    document.getElementById('tutor-fab').classList.remove('tutor-fab-open');
  }

  function toggle() { state.open ? close() : open(); }

  // Desde el feedback de una pregunta fallada: abre el chat con la duda prellenada
  function askAboutCurrent() {
    open();
    const test = window.IIAPP.App && window.IIAPP.App.test;
    const q = test && test.questions[test.currentIndex];
    const input = document.getElementById('tutor-input');
    if (input && q) {
      input.value = '¿Puedes explicarme por qué la respuesta correcta es la ' + q.correct + ' en esta pregunta?';
      input.focus();
    }
  }

  function init() { build(); }

  return { init, open, close, toggle, send, askAboutCurrent };
})();

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => window.IIAPP.Tutor.init());
} else {
  window.IIAPP.Tutor.init();
}
