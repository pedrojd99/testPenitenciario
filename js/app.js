// IIAPP - Lógica principal y enrutado de pantallas

window.IIAPP = window.IIAPP || {};

(function() {
  const Storage = window.IIAPP.Storage;
  const Stats = window.IIAPP.Stats;
  const SRS = window.IIAPP.SRS;
  const Data = window.IIAPP.Data;
  const TEMARIO = window.IIAPP.TEMARIO;
  const QUESTIONS = window.IIAPP.QUESTIONS;

  // Estado global de la aplicación
  const App = {
    currentScreen: 'home',
    test: null,
    timerInterval: null
  };

  // ========== UTILIDADES ==========

  // Escapa datos controlados por el usuario (alias, email de un backup importado)
  // antes de interpolarlos en innerHTML/atributos
  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Escapa un valor que va como literal de string JS DENTRO de un atributo HTML
  // (p.ej. onclick="fn('...')"): primero para el string JS, luego para el atributo
  function jsInAttr(s) {
    return String(s == null ? '' : s)
      .replace(/\\/g, '\\\\').replace(/'/g, "\\'")
      .replace(/&/g, '&amp;').replace(/"/g, '&quot;')
      .replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function $(sel) { return document.querySelector(sel); }
  function $$(sel) { return document.querySelectorAll(sel); }

  function fmt(n, decimals = 0) {
    if (n == null || isNaN(n)) return '—';
    return n.toFixed(decimals).replace('.', ',');
  }

  function fmtTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function nowIso() { return new Date().toISOString(); }

  function uuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  // ========== ROUTER ==========

  async function show(screen, params = {}) {
    // Evitar abandonar en silencio un test activo al navegar por el header.
    // confirmExit() y finishTest() ponen App.test = null antes de navegar, así
    // que este guard solo salta en la navegación directa del usuario.
    if (screen !== 'test' && App.currentScreen === 'test' &&
        App.test && !App.test.finished && App.test.answers.length > 0) {
      if (!confirm('¿Salir del test? Se perderá el progreso de esta sesión.')) return;
      App.test = null;
    }

    App.currentScreen = screen;
    $$('.screen').forEach(s => s.classList.add('hidden'));

    // Limpiar timer si salimos del test
    if (screen !== 'test' && App.timerInterval) {
      clearInterval(App.timerInterval);
      App.timerInterval = null;
    }

    const target = $('#screen-' + screen);
    if (!target) {
      $('#screen-home').classList.remove('hidden');
      return;
    }
    target.classList.remove('hidden');

    // Render dinámico según pantalla
    if (screen === 'home') await renderHome();
    if (screen === 'study') await renderStudy();
    if (screen === 'history') await renderHistory();
    if (screen === 'temario') await renderTemario();
    if (screen === 'tribunal') await renderTribunal();
    if (screen === 'planes') await renderPlanes();
    if (screen === 'cuenta') await renderCuenta();
    if (screen === 'settings') await renderSettings();
    if (screen === 'result') await renderResult(params.sessionId);

    // Actualizar nav activa
    $$('.nav-item').forEach(n => n.classList.remove('active'));
    const active = $(`[data-nav="${screen}"]`);
    if (active) active.classList.add('active');

    window.scrollTo(0, 0);
  }

  // ========== PANTALLA: HOME (DASHBOARD) ==========

  async function renderHome() {
    const target = $('#screen-home');
    const g = await Stats.global();
    const last7 = await Stats.last7Days();
    const modules = await Stats.byModule();
    const prediction = await Stats.predictApproval();
    const dueCount = await SRS.countDue();
    const profile = await Storage.getAllProfile();

    const greeting = profile.alias ? `Hola, ${escapeHtml(profile.alias)}` : 'Hola, opositor';

    target.innerHTML = `
      <div class="container">
        <div class="header-row">
          <div>
            <h1 class="page-title">${greeting}</h1>
            <p class="page-subtitle">${g.total === 0 ? 'Empieza con un test de diagnóstico' : `${g.total} preguntas respondidas · ${g.simulacros} simulacros`}</p>
          </div>
          ${g.currentStreak > 1 ? `<div class="streak-badge">🔥 ${g.currentStreak} días</div>` : ''}
        </div>

        <div class="cards-grid">
          <div class="metric-card">
            <div class="metric-label">Últimos 7 días</div>
            <div class="metric-value">${last7.count}</div>
            <div class="metric-sub">preguntas</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">% acierto</div>
            <div class="metric-value ${last7.accuracy >= 60 ? 'metric-ok' : 'metric-warn'}">${last7.count ? fmt(last7.accuracy, 0) + '%' : '—'}</div>
            <div class="metric-sub">últimos 7 días</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Simulacros</div>
            <div class="metric-value">${g.simulacros}</div>
            <div class="metric-sub">completados</div>
          </div>
          <div class="metric-card metric-prediction">
            <div class="metric-label">Predicción IA</div>
            <div class="metric-value">${prediction.probability != null ? prediction.probability + '%' : '—'}</div>
            <div class="metric-sub">de aprobar</div>
          </div>
        </div>

        <div class="two-col">
          <div class="col-main">
            <div class="card">
              <div class="card-header">
                <h3>Tu progreso por bloque</h3>
                <span class="text-muted">% acierto</span>
              </div>
              <div class="module-list">
                ${TEMARIO.modules.map(m => {
                  const data = modules[m.number];
                  const pct = data && data.accuracy != null ? data.accuracy : 0;
                  const status = data && data.accuracy != null
                    ? (pct >= 70 ? 'ok' : pct >= 50 ? 'mid' : 'warn')
                    : 'empty';
                  return `
                    <div class="module-row">
                      <div class="module-row-head">
                        <span class="module-name">${m.shortName}</span>
                        <span class="module-pct ${status}">${data && data.accuracy != null ? fmt(pct, 0) + '%' : 'sin datos'} ${data && data.total ? `<span class="text-muted">(${data.correct}/${data.total})</span>` : ''}</span>
                      </div>
                      <div class="bar"><div class="bar-fill bar-${status}" style="width:${pct}%; background:${status === 'empty' ? '#e2e8f0' : m.color}"></div></div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="card">
              <div class="card-header">
                <h3>Acción recomendada</h3>
              </div>
              ${renderRecommendation(modules, prediction)}
            </div>
          </div>

          <div class="col-side">
            <div class="card srs-card">
              <div class="card-header">
                <h3>Repaso de hoy</h3>
                <span class="badge badge-warn">SRS</span>
              </div>
              <p class="text-muted small">${dueCount > 0 ? `${dueCount} preguntas listas para repasar` : 'Sin nada pendiente. Haz tests para alimentar el SRS.'}</p>
              <button class="btn btn-primary btn-block" ${dueCount === 0 ? 'disabled' : ''} onclick="IIAPP.UI.startSrsReview()">
                ${dueCount > 0 ? 'Empezar repaso' : 'No hay pendiente'}
              </button>
            </div>

            <div class="card">
              <div class="card-header"><h3>Inicio rápido</h3></div>
              <div class="quick-actions">
                <button class="quick-btn" onclick="IIAPP.UI.startQuick(10)">
                  <div class="quick-btn-num">10</div>
                  <div class="quick-btn-label">preguntas mixtas</div>
                </button>
                <button class="quick-btn" onclick="IIAPP.UI.startQuick(25)">
                  <div class="quick-btn-num">25</div>
                  <div class="quick-btn-label">test medio</div>
                </button>
                <button class="quick-btn" onclick="IIAPP.UI.startSimulacro()">
                  <div class="quick-btn-num">⏱</div>
                  <div class="quick-btn-label">Simulacro</div>
                </button>
                <button class="quick-btn" onclick="IIAPP.UI.startFailedReview()">
                  <div class="quick-btn-num">↻</div>
                  <div class="quick-btn-label">Repasar fallos</div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderRecommendation(modules, prediction) {
    // Encuentra el módulo más flojo con datos
    const modArr = Object.values(modules).filter(m => m.accuracy != null);
    if (modArr.length === 0) {
      return `
        <p>Aún no tenemos datos de tu rendimiento. Empieza con un <b>test de 10 preguntas mixtas</b> para que la IA detecte tus puntos fuertes y débiles.</p>
        <button class="btn btn-primary" onclick="IIAPP.UI.startQuick(10)">Empezar diagnóstico</button>
      `;
    }
    const weakest = modArr.reduce((a, b) => a.accuracy < b.accuracy ? a : b);
    if (weakest.accuracy < 60) {
      return `
        <p>Tu punto más flojo es <b>${weakest.moduleName}</b> (${fmt(weakest.accuracy, 0)}% acierto). Empezar con un repaso enfocado de 25 preguntas en este módulo.</p>
        <button class="btn btn-primary" onclick="IIAPP.UI.startModule(${weakest.moduleNumber}, 25)">Practicar ${weakest.moduleName}</button>
      `;
    }
    return `
      <p>Tu rendimiento es bueno en todos los módulos. Para consolidar y subir la predicción, te sugiero un <b>simulacro completo</b> esta semana.</p>
      <button class="btn btn-primary" onclick="IIAPP.UI.startSimulacro()">Empezar simulacro</button>
    `;
  }

  // ========== PANTALLA: STUDY (CONFIGURADOR DE TEST) ==========

  async function renderStudy() {
    const target = $('#screen-study');
    const profile = await Storage.getAllProfile();
    const penaltyDefault = profile.defaultPenalty !== false;
    const shuffleDefault = profile.defaultShuffle !== false;
    const simCount = Math.min(120, (QUESTIONS && QUESTIONS.length) || 120);
    target.innerHTML = `
      <div class="container">
        <h1 class="page-title">Configurar test</h1>
        <p class="page-subtitle">Elige modo y opciones. Se aplican tus preferencias guardadas.</p>

        <div class="card">
          <h3>Modo</h3>
          <div class="mode-list">
            <label class="mode-option">
              <input type="radio" name="mode" value="weighted" checked>
              <div>
                <div class="mode-title">Mixto ponderado</div>
                <div class="mode-desc">Preguntas de los 4 módulos según peso del examen real</div>
              </div>
            </label>
            <label class="mode-option">
              <input type="radio" name="mode" value="module">
              <div>
                <div class="mode-title">Por módulo</div>
                <div class="mode-desc">Solo del módulo que selecciones</div>
              </div>
            </label>
            <label class="mode-option">
              <input type="radio" name="mode" value="failed">
              <div>
                <div class="mode-title">Repaso de fallos</div>
                <div class="mode-desc">Solo preguntas que has fallado anteriormente</div>
              </div>
            </label>
            <label class="mode-option">
              <input type="radio" name="mode" value="srs">
              <div>
                <div class="mode-title">Repaso SRS</div>
                <div class="mode-desc">Preguntas pendientes según algoritmo de espaciado</div>
              </div>
            </label>
            <label class="mode-option">
              <input type="radio" name="mode" value="simulacro">
              <div>
                <div class="mode-title">Simulacro completo</div>
                <div class="mode-desc">Formato real: ${simCount} preguntas, cronometrado, con penalización</div>
              </div>
            </label>
          </div>
        </div>

        <div class="card" id="module-selector" style="display:none">
          <h3>Módulo</h3>
          <div class="module-chips">
            ${TEMARIO.modules.map(m => `
              <label class="chip">
                <input type="radio" name="moduleNum" value="${m.number}">
                <span>M${m.number}: ${m.shortName}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="card" id="num-selector">
          <h3>Número de preguntas</h3>
          <div class="num-buttons">
            <label><input type="radio" name="num" value="10"><span>10</span></label>
            <label><input type="radio" name="num" value="25" checked><span>25</span></label>
            <label><input type="radio" name="num" value="50"><span>50</span></label>
            <label><input type="radio" name="num" value="100"><span>100</span></label>
          </div>
        </div>

        <div class="card">
          <h3>Opciones</h3>
          <label class="check-row">
            <input type="checkbox" id="opt-penalty" ${penaltyDefault ? 'checked' : ''}>
            <div>
              <div>Penalización por error</div>
              <div class="text-muted small">Resta 1/3 por fallo, como en el examen real</div>
            </div>
          </label>
          <label class="check-row">
            <input type="checkbox" id="opt-shuffle" ${shuffleDefault ? 'checked' : ''}>
            <div>
              <div>Mezclar opciones A/B/C/D</div>
              <div class="text-muted small">Evita memorizar la posición</div>
            </div>
          </label>
          <label class="check-row">
            <input type="checkbox" id="opt-instant" checked>
            <div>
              <div>Feedback inmediato</div>
              <div class="text-muted small">Ver resultado y explicación tras cada respuesta</div>
            </div>
          </label>
        </div>

        <button class="btn btn-primary btn-large btn-block" onclick="IIAPP.UI.startCustom()">
          Empezar test
        </button>
      </div>
    `;

    // Mostrar/ocultar selector de módulo según modo
    target.querySelectorAll('input[name="mode"]').forEach(r => {
      r.addEventListener('change', e => {
        const showModule = e.target.value === 'module';
        $('#module-selector').style.display = showModule ? 'block' : 'none';
        const isSimulacro = e.target.value === 'simulacro';
        $('#num-selector').style.display = isSimulacro ? 'none' : 'block';
        if (isSimulacro) {
          $('#opt-penalty').checked = true;
          $('#opt-instant').checked = false;
        }
      });
    });
  }

  // ========== PANTALLA: TEST ==========

  async function startTest(config) {
    let pool = [];
    const num = config.num || 10;

    switch (config.mode) {
      case 'weighted': pool = Data.weighted(num); break;
      case 'module': pool = Data.fromModules([config.moduleNum], num); break;
      case 'failed': pool = await Data.fromFailed(num); break;
      // Sin default: el repaso trae TODAS las pendientes, no solo 10
      case 'srs': pool = await Data.fromSrsDue(config.num); break;
      case 'simulacro': pool = Data.simulacro(); break;
      default: pool = Data.weighted(num);
    }

    if (pool.length === 0) {
      alert(config.mode === 'failed'
        ? 'No tienes preguntas falladas todavía. Haz algunos tests primero.'
        : config.mode === 'srs'
          ? 'No hay preguntas pendientes en el SRS. Vuelve mañana.'
          : 'No hay preguntas disponibles para esta selección.');
      return;
    }

    if (config.shuffle) {
      pool = pool.map(q => Data.shuffleOptions(q));
    }

    App.test = {
      sessionId: uuid(),
      mode: config.mode,
      questions: pool,
      currentIndex: 0,
      answers: [],
      penalty: config.penalty,
      instant: config.instant,
      shuffle: config.shuffle,
      startedAt: Date.now(),
      questionStartedAt: Date.now(),
      timeLimit: config.mode === 'simulacro' ? 105 * 60 : null,
      finished: false
    };

    show('test');
    renderQuestion();
    startTimer();
  }

  function startTimer() {
    if (App.timerInterval) clearInterval(App.timerInterval);
    App.timerInterval = setInterval(() => {
      if (!App.test || App.test.finished) return;
      const elapsed = Math.floor((Date.now() - App.test.startedAt) / 1000);
      const remaining = App.test.timeLimit ? App.test.timeLimit - elapsed : null;
      const timerEl = $('#test-timer');
      if (!timerEl) return;
      if (remaining != null) {
        if (remaining <= 0) {
          finishTest();
          return;
        }
        timerEl.textContent = fmtTime(remaining);
        if (remaining < 60) timerEl.classList.add('timer-warn');
      } else {
        timerEl.textContent = fmtTime(elapsed);
      }
    }, 1000);
  }

  function renderQuestion() {
    const t = App.test;
    if (!t) return;
    const q = t.questions[t.currentIndex];
    const total = t.questions.length;
    const isLast = t.currentIndex === total - 1;
    const target = $('#screen-test');

    target.innerHTML = `
      <div class="test-shell">
        <div class="test-header">
          <button class="btn-link" onclick="IIAPP.UI.confirmExit()">◀ Salir</button>
          <div class="test-progress-text">Pregunta ${t.currentIndex + 1} / ${total}</div>
          <div id="test-timer" class="test-timer">${(() => {
            const elapsed = Math.floor((Date.now() - t.startedAt) / 1000);
            return fmtTime(t.timeLimit ? Math.max(0, t.timeLimit - elapsed) : elapsed);
          })()}</div>
        </div>

        <div class="progress-bar"><div class="progress-fill" style="width:${((t.currentIndex + 1) / total) * 100}%"></div></div>

        <div class="question-card">
          <div class="question-tags">
            <span class="tag">M${q.module}: ${TEMARIO.modules[q.module - 1].shortName}</span>
            <span class="tag tag-light">Tema ${q.topic}</span>
            ${q.difficulty === 3 ? '<span class="tag tag-warn">Difícil</span>' : ''}
          </div>
          <h2 class="question-text">${q.text}</h2>
          <div id="options" class="options-list"></div>
        </div>

        <div id="feedback" class="feedback-area hidden" aria-live="polite"></div>

        <div class="test-footer">
          ${t.instant ? `
          <div class="counters">
            <span class="counter-ok">✓ <span id="cnt-ok">${t.answers.filter(a => a.isCorrect).length}</span></span>
            <span class="counter-err">✗ <span id="cnt-err">${t.answers.filter(a => !a.isCorrect && a.given).length}</span></span>
          </div>` : ''}
          <button id="next-btn" class="btn btn-primary hidden" onclick="IIAPP.UI.nextQuestion()">${isLast ? 'Ver resultado →' : 'Siguiente →'}</button>
          ${!t.instant ? `<button id="skip-btn" class="btn btn-primary" onclick="IIAPP.UI.skipNoFeedback()">${isLast ? 'Finalizar →' : 'Siguiente →'}</button>` : ''}
        </div>
      </div>
    `;

    const optsEl = $('#options');
    q.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.dataset.letter = opt.letter;
      btn.innerHTML = `
        <span class="option-letter">${opt.letter}</span>
        <span class="option-text">${opt.text}</span>
      `;
      btn.onclick = () => answerQuestion(opt.letter);
      optsEl.appendChild(btn);
    });

    App.test.questionStartedAt = Date.now();
  }

  async function answerQuestion(letter) {
    const t = App.test;
    if (!t) return;
    // Guard anti doble-tap: si ya hay respuesta para esta pregunta, ignorar
    if (t.answers.length > t.currentIndex) return;
    // Deshabilitar los botones de forma síncrona en ambos modos para que un
    // segundo tap no registre otra respuesta ni programe otro avance
    $$('.option-btn').forEach(btn => { btn.disabled = true; });

    const q = t.questions[t.currentIndex];
    const isCorrect = letter === q.correct;
    const timeSpent = Math.floor((Date.now() - t.questionStartedAt) / 1000);

    t.answers.push({
      questionId: q.id,
      given: letter,
      correct: q.correct,
      isCorrect,
      timeSpentSeconds: timeSpent,
      answeredAt: nowIso()
    });

    if (t.instant) {
      // Marcar opciones visualmente
      $$('.option-btn').forEach(btn => {
        const l = btn.dataset.letter;
        if (l === q.correct) btn.classList.add('option-correct');
        else if (l === letter) btn.classList.add('option-wrong');
        else btn.classList.add('option-faded');
      });

      // Actualizar contadores
      $('#cnt-ok').textContent = t.answers.filter(a => a.isCorrect).length;
      $('#cnt-err').textContent = t.answers.filter(a => !a.isCorrect && a.given).length;

      // Mostrar feedback
      setTimeout(() => showFeedback(q, isCorrect, letter), 300);
    } else {
      // Modo simulacro: avanzar inmediatamente
      setTimeout(() => nextQuestion(), 80);
    }
  }

  function showFeedback(q, isCorrect, given) {
    const fb = $('#feedback');
    const originalLetter = q.options.find(o => o.letter === given)?.originalLetter || given;

    let iaBlock = '';
    if (!isCorrect && q.iaFallo && q.iaFallo[originalLetter]) {
      iaBlock = `
        <div class="fb-card fb-ia">
          <div class="fb-tag">IA · TU FALLO</div>
          <p>${q.iaFallo[originalLetter]}</p>
        </div>
      `;
    }

    let temarioBlock = '';
    if (q.temarioText) {
      const highlightedTemario = q.temarioHighlight && q.temarioText.includes(q.temarioHighlight)
        ? q.temarioText.replace(q.temarioHighlight, `<span class="highlight">${q.temarioHighlight}</span>`)
        : q.temarioText;
      temarioBlock = `
        <div class="fb-card fb-temario">
          <div class="fb-tag">📖 Del temario</div>
          <blockquote>"${highlightedTemario}"</blockquote>
          <div class="fb-source">${q.temarioSource || ''}</div>
        </div>
      `;
    }

    fb.classList.remove('hidden');
    fb.innerHTML = `
      <div class="fb-card ${isCorrect ? 'fb-ok' : 'fb-err'}">
        <div class="fb-title">${isCorrect ? '✓ Correcto' : '✗ Incorrecto'}</div>
        <p>${q.explanation}</p>
      </div>
      ${iaBlock}
      ${temarioBlock}
      ${!isCorrect ? `
        <button class="btn-link fb-tutor-link" onclick="IIAPP.Tutor.askAboutCurrent()">
          💬 Preguntar al tutor IA sobre esta pregunta
        </button>
      ` : ''}
    `;

    $('#next-btn').classList.remove('hidden');
  }

  async function nextQuestion() {
    const t = App.test;
    if (!t) return;
    t.currentIndex++;
    if (t.currentIndex >= t.questions.length) {
      await finishTest();
    } else {
      renderQuestion();
    }
  }

  async function finishTest() {
    const t = App.test;
    if (!t || t.finished) return;
    t.finished = true;
    if (App.timerInterval) clearInterval(App.timerInterval);

    const correct = t.answers.filter(a => a.isCorrect).length;
    const incorrect = t.answers.filter(a => !a.isCorrect && a.given).length;
    const unanswered = t.questions.length - t.answers.length;
    const duration = Math.floor((Date.now() - t.startedAt) / 1000);

    // Cálculo de nota con o sin penalización
    let rawScore = correct;
    if (t.penalty) rawScore = correct - (incorrect / 3);
    const score = Math.max(0, (rawScore / t.questions.length) * 10);

    const session = {
      id: t.sessionId,
      mode: t.mode,
      questionsCount: t.questions.length,
      correctCount: correct,
      incorrectCount: incorrect,
      unansweredCount: unanswered,
      score: Math.round(score * 100) / 100,
      penalty: t.penalty,
      durationSeconds: duration,
      startedAt: t.startedAt,
      finishedAt: Date.now()
    };

    try {
      await Storage.saveSession(session);
    } catch (err) {
      console.error('Error guardando sesión', err);
    }

    // Persistir respuestas y actualizar SRS — un fallo aislado no debe
    // bloquear que el usuario vea su resultado.
    for (const a of t.answers) {
      try {
        await Storage.saveAnswer({
          sessionId: t.sessionId,
          questionId: a.questionId,
          given: a.given,
          correct: a.correct,
          isCorrect: a.isCorrect,
          timeSpentSeconds: a.timeSpentSeconds,
          answeredAt: a.answeredAt || nowIso()
        });
      } catch (err) {
        console.error('Error guardando respuesta', a.questionId, err);
      }
      try {
        // La calidad 5 (respuesta rápida) se reserva al repaso SRS explícito;
        // en un test normal una respuesta rápida no debe inflar el ease factor
        const quickness = (t.mode === 'srs' && a.timeSpentSeconds < 15) ? 'fast' : 'normal';
        await SRS.record(a.questionId, a.isCorrect, quickness);
      } catch (err) {
        console.error('Error actualizando SRS', a.questionId, err);
      }
    }

    App.test = null;
    show('result', { sessionId: session.id });
  }

  // ========== PANTALLA: RESULTADO ==========

  async function renderResult(sessionId) {
    const target = $('#screen-result');
    const session = await Storage.getSession(sessionId);
    if (!session) {
      target.innerHTML = '<div class="container"><p>Sesión no encontrada.</p></div>';
      return;
    }

    const answers = await Storage.getAnswersBySession(sessionId);
    const corte = TEMARIO.exam.cutOffHistory[2024];
    const vsCorte = session.score - corte;
    const prediction = await Stats.predictApproval();

    // Desglose por módulo de esta sesión
    const moduleStats = {};
    answers.forEach(a => {
      const q = window.IIAPP.QUESTION_BY_ID[a.questionId];
      if (!q) return;
      if (!moduleStats[q.module]) moduleStats[q.module] = { ok: 0, total: 0 };
      moduleStats[q.module].total += 1;
      if (a.isCorrect) moduleStats[q.module].ok += 1;
    });

    target.innerHTML = `
      <div class="container">
        <div class="result-head">
          <h1 class="page-title">Resultado</h1>
          <p class="page-subtitle">${session.questionsCount} preguntas · ${fmtTime(session.durationSeconds)} · ${{
            weighted: 'mixto', module: 'por módulo', failed: 'repaso de fallos',
            srs: 'repaso SRS', simulacro: 'simulacro'
          }[session.mode]}</p>
        </div>

        <div class="card score-card">
          <div class="score-label">TU NOTA</div>
          <div class="score-value">${fmt(session.score, 1)}<span class="score-max">/10</span></div>
          <div class="score-vs ${vsCorte >= 0 ? 'ok' : 'warn'}">
            ${vsCorte >= 0
              ? `Por encima de la nota de corte 2024 (${fmt(corte, 1)})`
              : `${fmt(Math.abs(vsCorte), 1)} puntos por debajo de la nota de corte 2024 (${fmt(corte, 1)})`}
          </div>
          <div class="score-counts">
            <span class="ok">✓ ${session.correctCount} correctas</span>
            <span class="err">✗ ${session.incorrectCount} fallos</span>
            ${session.unansweredCount ? `<span class="muted">○ ${session.unansweredCount} sin contestar</span>` : ''}
            ${session.penalty ? '<span class="muted small">con penalización −1/3</span>' : ''}
          </div>
        </div>

        ${prediction.probability != null ? `
          <div class="card prediction-card">
            <div class="card-header">
              <h3>Predicción de aprobado actualizada</h3>
            </div>
            <div class="prediction-num">${prediction.probability}%</div>
            <p class="text-muted">${prediction.message}</p>
          </div>
        ` : ''}

        <div class="card">
          <div class="card-header"><h3>Tu rendimiento por bloque</h3></div>
          <div class="module-list">
            ${TEMARIO.modules.filter(m => moduleStats[m.number]).map(m => {
              const d = moduleStats[m.number];
              const pct = (d.ok / d.total) * 100;
              const status = pct >= 70 ? 'ok' : pct >= 50 ? 'mid' : 'warn';
              return `
                <div class="module-row">
                  <div class="module-row-head">
                    <span class="module-name">${m.shortName}</span>
                    <span class="module-pct ${status}">${fmt(pct, 0)}% <span class="text-muted">(${d.ok}/${d.total})</span></span>
                  </div>
                  <div class="bar"><div class="bar-fill" style="width:${pct}%; background:${m.color}"></div></div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="actions-row">
          <button class="btn btn-secondary" onclick="IIAPP.UI.show('home')">Volver al inicio</button>
          <button class="btn btn-primary" onclick="IIAPP.UI.startFailedReview()">Repasar fallos</button>
        </div>
      </div>
    `;
  }

  // ========== PANTALLA: HISTÓRICO ==========

  async function renderHistory() {
    const target = $('#screen-history');
    const sessions = (await Storage.getAllSessions())
      .filter(s => s.finishedAt)
      .sort((a, b) => b.finishedAt - a.finishedAt);
    const g = await Stats.global();

    target.innerHTML = `
      <div class="container">
        <h1 class="page-title">Historial</h1>
        <p class="page-subtitle">Todas tus sesiones completadas</p>

        <div class="cards-grid">
          <div class="metric-card">
            <div class="metric-label">Total preguntas</div>
            <div class="metric-value">${g.total}</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">% acierto global</div>
            <div class="metric-value">${g.total ? fmt(g.accuracy, 0) + '%' : '—'}</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Sesiones</div>
            <div class="metric-value">${g.sessions}</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Tiempo total</div>
            <div class="metric-value">${Math.floor(g.timeSpentSeconds / 60)} min</div>
          </div>
        </div>

        ${sessions.length === 0 ? `
          <div class="empty-state">
            <p>Todavía no has completado ninguna sesión.</p>
            <button class="btn btn-primary" onclick="IIAPP.UI.startQuick(10)">Empezar primer test</button>
          </div>
        ` : `
          <div class="card">
            <div class="card-header"><h3>Sesiones (${sessions.length})</h3></div>
            <div class="session-list">
              ${sessions.map(s => `
                <div class="session-row">
                  <div class="session-meta">
                    <div class="session-mode">${{
                      weighted: 'Mixto', module: 'Por módulo', failed: 'Repaso fallos',
                      srs: 'SRS', simulacro: '⏱ Simulacro'
                    }[s.mode] || s.mode}</div>
                    <div class="session-date">${new Date(s.finishedAt).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' })}</div>
                  </div>
                  <div class="session-stats">
                    <div class="session-score ${s.score >= TEMARIO.exam.cutOffHistory[2024] ? 'ok' : 'warn'}">${fmt(s.score, 1)}</div>
                    <div class="session-detail">${s.correctCount}/${s.questionsCount} · ${fmtTime(s.durationSeconds)}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `}
      </div>
    `;
  }

  // ========== PANTALLA: TEMARIO ==========

  const TTS = {
    utterance: null,
    currentTopic: null,
    rate: 1.0,
    voice: null,

    pickVoice() {
      if (!('speechSynthesis' in window)) return null;
      const voices = window.speechSynthesis.getVoices();
      // Preferir voz nativa española de calidad
      const preferred = ['Microsoft Helena', 'Microsoft Pablo', 'Google español', 'Helena', 'Pablo'];
      for (const name of preferred) {
        const v = voices.find(vv => vv.name.includes(name));
        if (v) return v;
      }
      // Fallback: primera voz es-* disponible
      return voices.find(v => v.lang.startsWith('es')) || voices[0] || null;
    },

    play(topicNum, content, onEnd) {
      this.stop();
      if (!('speechSynthesis' in window)) {
        alert('Tu navegador no soporta síntesis de voz. Prueba Chrome, Edge o Safari.');
        return false;
      }
      const u = new SpeechSynthesisUtterance(content);
      u.lang = 'es-ES';
      u.rate = this.rate;
      u.pitch = 1.0;
      const v = this.pickVoice();
      if (v) u.voice = v;
      u.onend = () => {
        TTS.currentTopic = null;
        TTS.utterance = null;
        if (onEnd) onEnd();
      };
      u.onerror = (e) => {
        console.warn('TTS error', e);
        TTS.currentTopic = null;
        TTS.utterance = null;
        if (onEnd) onEnd();
      };
      this.utterance = u;
      this.currentTopic = topicNum;
      window.speechSynthesis.speak(u);
      return true;
    },

    pause() {
      if (window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
      }
    },

    resume() {
      if (window.speechSynthesis && window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    },

    stop() {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      this.utterance = null;
      this.currentTopic = null;
    },

    setRate(rate) {
      this.rate = rate;
      // Si está hablando, hay que reiniciar para que aplique
      if (this.utterance) {
        const text = this.utterance.text;
        const num = this.currentTopic;
        this.stop();
        this.play(num, text);
      }
    },
  };

  async function renderTemario() {
    const target = $('#screen-temario');
    const profile = await Storage.getAllProfile();
    const userPlan = profile.plan || 'free';
    const hasAudio = userPlan === 'pro' || userPlan === 'top';
    const hasPdf = userPlan !== 'free';
    const CONTENT = window.IIAPP.TEMARIO_CONTENT || {};

    // Asegurar que las voces estén cargadas (Chrome a veces tarda)
    if ('speechSynthesis' in window && window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        // re-render solo del badge de voz
        const badge = $('#tts-voice-name');
        if (badge) {
          const v = TTS.pickVoice();
          badge.textContent = v ? v.name : 'voz por defecto';
        }
      }, { once: true });
    }
    const voice = TTS.pickVoice();

    const moduleSections = TEMARIO.modules.map(m => {
      const items = m.topics.map(t => {
        const hasContent = !!CONTENT[t.number];
        const dur = hasContent ? Math.round(CONTENT[t.number].length / 14) : 0; // ~14 chars/seg a 1x
        return `
          <div class="tema-row" data-topic="${t.number}">
            <div class="tema-left">
              <span class="tema-num">${String(t.number).padStart(2, '0')}</span>
              <div class="tema-info">
                <div class="tema-name">${t.name}</div>
                <div class="tema-meta">${hasContent ? `≈ ${dur}s · resumen` : 'pendiente de redactar'}</div>
              </div>
            </div>
            <div class="tema-actions">
              ${hasContent ? (hasAudio
                ? `<button class="btn-icon tema-play" data-topic="${t.number}" onclick="IIAPP.UI.playTema(${t.number})" title="Reproducir audio">▶</button>`
                : `<button class="btn-icon tema-locked" onclick="IIAPP.UI.show('planes')" title="Audio disponible en Pro">🔒</button>`) : ''}
              ${hasContent ? (hasPdf
                ? `<button class="btn-icon tema-pdf" onclick="IIAPP.UI.downloadTemaPdf(${t.number})" title="Descargar PDF">📄</button>`
                : `<button class="btn-icon tema-locked" onclick="IIAPP.UI.show('planes')" title="PDF disponible en Lite o superior">🔒</button>`) : ''}
              ${!hasContent ? `<span class="tema-pending">—</span>` : ''}
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="card module-section">
          <div class="module-section-head">
            <h3 style="color: ${m.color}">Módulo ${m.number} · ${m.name}</h3>
            <span class="text-muted small">${m.topics.length} temas</span>
          </div>
          <div class="tema-list">${items}</div>
        </div>
      `;
    }).join('');

    target.innerHTML = `
      <div class="container">
        <h1 class="page-title">Temario</h1>
        <p class="page-subtitle">50 temas oficiales · audio para escuchar y PDF para imprimir</p>

        <div class="card">
          <div class="temario-actions">
            <div>
              <h3>Descarga completa</h3>
              <p class="text-muted small">Todo el temario en un único PDF · 50 temas · ${Object.keys(CONTENT).length} con resumen disponible</p>
            </div>
            ${hasPdf
              ? `<button class="btn btn-primary" onclick="IIAPP.UI.downloadAllTemarioPdf()">📥 Descargar todo el temario en PDF</button>`
              : `<button class="btn btn-secondary" onclick="IIAPP.UI.show('planes')">🔒 Disponible en Lite</button>`}
          </div>
        </div>

        ${!hasAudio ? `
          <div class="card info-card">
            <h3>🔒 Función disponible en Pro</h3>
            <p>El audio temario está incluido en los planes <b>Pro (89 €/año)</b> y <b>Top (129 €/año)</b>. Tu plan actual es <b>${userPlan === 'free' ? 'Gratuito' : 'Lite'}</b>.</p>
            <p class="text-muted small">Mientras otras academias cobran el pack de audio aparte, en IIAPP está incluido. Durante la beta las voces son las nativas del navegador; las voces premium en MP3 llegarán en una actualización.</p>
            <button class="btn btn-primary" onclick="IIAPP.UI.show('planes')">Ver planes</button>
          </div>
        ` : `
          <div class="card audio-player" id="audio-player">
            <div class="ap-now">
              <div class="ap-status">
                <div id="ap-track-name" class="ap-track">Selecciona un tema</div>
                <div id="ap-track-meta" class="text-muted small">Voz: <span id="tts-voice-name">${voice ? voice.name : 'voz por defecto'}</span> · Idioma es-ES</div>
              </div>
              <div class="ap-controls">
                <button class="btn-icon" id="ap-prev" onclick="IIAPP.UI.prevTema()" title="Anterior">⏮</button>
                <button class="btn-icon ap-play-main" id="ap-toggle" onclick="IIAPP.UI.toggleTema()" title="Play/Pause">▶</button>
                <button class="btn-icon" id="ap-next" onclick="IIAPP.UI.nextTema()" title="Siguiente">⏭</button>
                <button class="btn-icon" id="ap-stop" onclick="IIAPP.UI.stopTema()" title="Parar">■</button>
              </div>
            </div>
            <div class="ap-options">
              <span class="text-muted small">Velocidad:</span>
              ${[0.75, 1.0, 1.25, 1.5, 2.0].map(r => `
                <button class="speed-btn ${TTS.rate === r ? 'active' : ''}" onclick="IIAPP.UI.setSpeed(${r})">${r}×</button>
              `).join('')}
            </div>
          </div>
        `}

        ${moduleSections}

        <div class="card">
          <h3>Sobre el audio temario</h3>
          <p class="text-muted small">El audio usa la síntesis de voz nativa de tu navegador o móvil
          (funciona sin conexión y sin coste). La calidad depende del dispositivo: en Chrome, Edge y
          Safari las voces en español son buenas. Las voces premium pregrabadas en MP3 llegarán en
          una próxima actualización.</p>
        </div>
      </div>
    `;
  }

  // ========== PANTALLA: TRIBUNAL ==========

  async function renderTribunal() {
    const target = $('#screen-tribunal');
    const KEYS = window.IIAPP.OFFICIAL_KEYS || {};
    const convs = Object.keys(KEYS).sort().reverse();

    const cards = convs.map(conv => {
      const k = KEYS[conv];
      const nTest = Object.keys(k.test_principales || {}).length;
      const nReserva = Object.keys(k.test_reserva || {}).length;
      const nSup = Object.values(k.supuestos || {}).reduce((a, b) => a + Object.keys(b).length, 0);
      const total = nTest + nReserva + nSup;
      const ready = total > 0;
      const fecha = k.examen_fecha ? new Date(k.examen_fecha).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : '—';
      const label = conv.replace('OEP_', 'OEP ').replace('_', '–');

      return `
        <div class="card tribunal-card ${ready ? '' : 'tribunal-pending'}">
          <div class="tribunal-head">
            <h3>${label}</h3>
            <span class="tag ${ready ? 'tag-ok' : 'tag-warn'}">${ready ? '✓ ' + total + ' respuestas oficiales' : 'Pendiente OCR'}</span>
          </div>
          <p class="text-muted small">Examen del ${fecha} · Fuente: ${k.fuente || '—'}</p>
          <div class="tribunal-stats">
            <span><b>${nTest}</b> test</span>
            <span><b>${nReserva}</b> reserva</span>
            <span><b>${nSup}</b> supuestos</span>
          </div>
          ${ready ? `
            <div class="actions-row">
              <button class="btn btn-primary" onclick="IIAPP.UI.tribunalLookup('${conv}')">Consultar respuesta oficial</button>
              <button class="btn btn-secondary" onclick="IIAPP.UI.tribunalSimulacro('${conv}')">Simulacro con tu banco</button>
            </div>
          ` : `
            <p class="text-muted small">Las respuestas se cargarán cuando se procesen los PDFs con OCR. Por ahora puedes practicar con el simulacro general.</p>
          `}
        </div>
      `;
    }).join('');

    const total = convs.reduce((sum, c) => {
      const k = KEYS[c];
      return sum + Object.keys(k.test_principales || {}).length
                 + Object.keys(k.test_reserva || {}).length
                 + Object.values(k.supuestos || {}).reduce((a, b) => a + Object.keys(b).length, 0);
    }, 0);

    target.innerHTML = `
      <div class="container">
        <h1 class="page-title">Modo Tribunal</h1>
        <p class="page-subtitle">Convocatorias oficiales del Cuerpo de Ayudantes IIPP — ${total} respuestas oficiales verificadas</p>

        <div class="card entrevista-card">
          <div class="card-header">
            <h3>🎙 Simulador de entrevista personal</h3>
            <span class="badge badge-warn">IA · Beta</span>
          </div>
          <p>La entrevista personal es una prueba real del proceso selectivo. Practica con un
          tribunal simulado por IA: te preguntará sobre <b>motivación, experiencia, casos
          hipotéticos y gestión de conflictos</b>, y al final te dará una evaluación con
          fortalezas y áreas a reforzar.</p>
          <button class="btn btn-primary" onclick="IIAPP.Entrevista.start()">Comenzar entrevista</button>
        </div>

        <div class="card info-card">
          <h3>¿Qué es esto?</h3>
          <p>Plantillas correctoras oficiales del Tribunal Cuerpo Ayudantes IIPP (Ministerio del Interior · Secretaría General IIPP), publicadas a través de ACAIP (sindicato mayoritario). Son <b>dominio público</b> según el art. 13 del TRLPI.</p>
          <p class="text-muted small">Cuando se procesen los PDFs de enunciados con OCR podrás practicar cada examen completo. Por ahora puedes consultar la respuesta oficial de cualquier pregunta y hacer simulacros con tu banco actual. Las preguntas que faltan en algunas plantillas corresponden a preguntas anuladas por el Tribunal.</p>
        </div>

        <div class="cards-grid tribunal-grid">${cards}</div>
      </div>
    `;
  }

  // ========== PANTALLA: PLANES ==========

  const PLAN_CATALOG = {
    free: {
      id: 'free', name: 'Gratuito', price: 0, priceLabel: '0 €',
      tag: '', recommended: false,
      features: [
        '25 preguntas/día (Módulo 1)',
        '1 simulacro completo gratuito al mes',
        'Modo Tribunal últimos 2 años',
        'Test de diagnóstico inicial',
        'Histórico últimos 7 días',
        'Soporte por email (48 h)',
      ],
    },
    lite: {
      id: 'lite', name: 'Lite', price: 49, priceLabel: '49 €/año',
      tag: 'Sin IA', recommended: false, monthly: '5,90 €/mes',
      features: [
        'Todo lo gratuito',
        'Tests ilimitados, todos los módulos',
        'Banco completo (~3.000 preguntas)',
        'Modo Tribunal todos los años (2018–2025)',
        'Simulacros cronometrados ilimitados',
        'Estadísticas detalladas y filtros',
        'Descarga PDF con soluciones',
        'Sincronización entre dispositivos',
      ],
      excludes: ['IA pedagógica', 'Audio temario', 'Plan adaptativo'],
    },
    pro: {
      id: 'pro', name: 'Pro', price: 89, priceLabel: '89 €/año',
      tag: 'Recomendado', recommended: true, monthly: '9,90 €/mes',
      features: [
        'Todo lo de Lite',
        'Explicación IA personalizada de tus fallos',
        'Generación de preguntas adaptadas',
        'Resumen semanal con plan accionable',
        'Predicción de probabilidad de aprobado',
        'Repaso espaciado (Anki-style)',
        'Audio temario completo (50 temas)',
        'Highlight visual del temario',
        'Chat IA limitado (5 consultas/día)',
        'WhatsApp Business (24 h)',
      ],
    },
    top: {
      id: 'top', name: 'Top', price: 129, priceLabel: '129 €/año',
      tag: 'Academia con IA', recommended: false, monthly: '14,90 €/mes',
      features: [
        'Todo lo de Pro',
        'Chat ilimitado con tutor IA',
        'Conversación post-fallo (3 turnos)',
        'Análisis predictivo de temas calientes',
        'Mapa mental visual del temario',
        'Glosario jurídico contextual',
        'Diario personal de notas por tema',
        'WhatsApp prioritario (4 h)',
        'Acceso anticipado a betas',
        'Garantía de devolución 14 días',
      ],
      compare: '6× más barato que Funcionarioprisiones (700 €/año)',
    },
  };

  async function renderPlanes() {
    const target = $('#screen-planes');
    const profile = await Storage.getAllProfile();
    const current = profile.plan || 'free';

    const cards = ['free', 'lite', 'pro', 'top'].map(id => {
      const p = PLAN_CATALOG[id];
      const isCurrent = id === current;
      const monthly = p.monthly ? `<span class="plan-monthly">o ${p.monthly}</span>` : '';
      const tag = p.tag ? `<span class="plan-tag ${p.recommended ? 'plan-tag-rec' : ''}">${p.tag}</span>` : '';
      const compare = p.compare ? `<p class="plan-compare">${p.compare}</p>` : '';

      return `
        <div class="plan-card ${p.recommended ? 'plan-recommended' : ''} ${isCurrent ? 'plan-current' : ''}">
          <div class="plan-head">
            <h3>${p.name}</h3>
            ${tag}
          </div>
          <div class="plan-price">${p.priceLabel}</div>
          ${monthly}
          ${compare}
          <ul class="plan-features">
            ${p.features.map(f => `<li>${f}</li>`).join('')}
          </ul>
          ${isCurrent
            ? `<button class="btn btn-secondary" disabled>Tu plan actual</button>`
            : id === 'free'
              ? ''
              : `<button class="btn ${p.recommended ? 'btn-primary' : 'btn-secondary'}" onclick="IIAPP.UI.startUpgrade('${id}')">${current === 'free' ? 'Activar' : 'Cambiar a'} ${p.name}</button>`}
        </div>
      `;
    }).join('');

    target.innerHTML = `
      <div class="container">
        <h1 class="page-title">Planes</h1>
        <p class="page-subtitle">Tu tutor particular para Penitenciarías. Cancela cuando quieras.</p>

        <div class="card info-card">
          <h3>🎉 Beta pública</h3>
          <p>Durante la beta la activación de planes es <b>gratuita y simulada</b> (no se cobra nada):
          pulsa "Activar" y prueba todas las funciones del plan. Los precios mostrados son los
          previstos para el lanzamiento — los primeros usuarios de la beta tendrán descuento.</p>
        </div>

        <div class="plans-grid">${cards}</div>

        <div class="card info-card">
          <h3>Cómo funciona el pago</h3>
          <p>Toda compra ocurre en <b>iaiipp.com</b> con Stripe (Apple Pay, Google Pay, Bizum, tarjeta) — nunca dentro de la app de tienda. Eso significa <b>0% de comisión Apple/Google</b> y mejor precio para ti.</p>
          <p class="text-muted small">Cuando pulses "Activar", se enviará un magic link a tu email. Pago en <b>1 toque biométrico</b>, vuelve a la app, plan activado en menos de 2 segundos.</p>
        </div>

        <div class="card">
          <h3>Comparativa rápida</h3>
          <div class="compare-table">
            <div class="compare-row compare-head">
              <span></span><span>Gratuito</span><span>Lite</span><span>Pro</span><span>Top</span>
            </div>
            ${[
              ['Banco completo (~3.000 preg)', '−', '✓', '✓', '✓'],
              ['Modo Tribunal todos los años', 'parcial', '✓', '✓', '✓'],
              ['IA explica tus fallos', '−', '−', '✓', '✓'],
              ['Audio temario incluido', '−', '−', '✓', '✓'],
              ['Predicción de aprobado', '−', '−', '✓', '✓'],
              ['Chat ilimitado tutor IA', '−', '−', '5/día', '✓'],
              ['Mapa mental del temario', '−', '−', '−', '✓'],
              ['WhatsApp Business', '−', '−', '24h', '4h'],
            ].map(row => `
              <div class="compare-row">
                <span class="compare-feat">${row[0]}</span>
                ${row.slice(1).map(c => `<span class="compare-cell ${c === '✓' ? 'compare-yes' : c === '−' ? 'compare-no' : ''}">${c}</span>`).join('')}
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // ========== PANTALLA: CUENTA ==========

  async function renderCuenta() {
    const target = $('#screen-cuenta');
    const profile = await Storage.getAllProfile();
    const g = await Stats.global();
    const current = profile.plan || 'free';
    const planInfo = PLAN_CATALOG[current];

    const isRegistered = profile.email && profile.name;
    const memberSince = profile.registeredAt
      ? new Date(profile.registeredAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
      : '—';
    const expires = profile.planExpires
      ? new Date(profile.planExpires).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
      : null;

    target.innerHTML = `
      <div class="container">
        <h1 class="page-title">Mi cuenta</h1>

        ${!isRegistered ? `
          <div class="card info-card">
            <h3>Bienvenido</h3>
            <p>Aún no has completado tu registro. Rellena tus datos para poder activar un plan, sincronizar entre dispositivos y recibir tu plan personalizado por email.</p>
          </div>
        ` : ''}

        <div class="card">
          <h3>Datos personales</h3>
          <label class="form-row">
            <span>Nombre</span>
            <input type="text" id="cuenta-name" value="${escapeHtml(profile.name || '')}" placeholder="Tu nombre" maxlength="60">
          </label>
          <label class="form-row">
            <span>Email</span>
            <input type="email" id="cuenta-email" value="${escapeHtml(profile.email || '')}" placeholder="tu@email.com" maxlength="120">
          </label>
          <label class="form-row">
            <span>Alias en ranking</span>
            <input type="text" id="cuenta-alias" value="${escapeHtml(profile.alias || '')}" placeholder="Sin alias" maxlength="20">
          </label>
          <button class="btn btn-primary" onclick="IIAPP.UI.saveCuenta()">Guardar datos</button>
        </div>

        <div class="card">
          <h3>Plan actual</h3>
          <div class="plan-status">
            <div>
              <div class="plan-status-name plan-tag-${current}">${planInfo.name}${planInfo.tag ? ' · ' + planInfo.tag : ''}</div>
              <div class="text-muted small">
                Miembro desde ${memberSince}${expires ? ' · Renovación el ' + expires : ''}
              </div>
            </div>
            <div class="plan-status-price">${planInfo.priceLabel}</div>
          </div>
          <p class="text-muted small">${planInfo.features.slice(0, 3).join(' · ')}${planInfo.features.length > 3 ? '...' : ''}</p>
          <div class="actions-row">
            ${current === 'free' ? `
              <button class="btn btn-primary" onclick="IIAPP.UI.show('planes')">Mejorar a Pro</button>
              <button class="btn btn-secondary" onclick="IIAPP.UI.startUpgrade('lite')">Probar Lite</button>
            ` : current === 'top' ? `
              <button class="btn btn-secondary" onclick="IIAPP.UI.show('planes')">Ver planes</button>
              <button class="btn btn-link" onclick="IIAPP.UI.cancelPlan()">Cancelar suscripción</button>
            ` : `
              <button class="btn btn-primary" onclick="IIAPP.UI.show('planes')">Mejorar plan</button>
              <button class="btn btn-link" onclick="IIAPP.UI.cancelPlan()">Cancelar suscripción</button>
            `}
          </div>
        </div>

        <div class="card">
          <h3>Tu actividad</h3>
          <div class="cards-grid">
            <div class="metric-card">
              <div class="metric-label">Total respuestas</div>
              <div class="metric-value">${g.total}</div>
            </div>
            <div class="metric-card">
              <div class="metric-label">% acierto global</div>
              <div class="metric-value">${g.total ? fmt(g.accuracy, 0) + '%' : '—'}</div>
            </div>
            <div class="metric-card">
              <div class="metric-label">Sesiones</div>
              <div class="metric-value">${g.sessions}</div>
            </div>
            <div class="metric-card">
              <div class="metric-label">Examen previsto</div>
              <div class="metric-value small">${profile.examDate || '—'}</div>
            </div>
          </div>
        </div>

        <div class="card">
          <h3>Datos del examen</h3>
          <label class="form-row">
            <span>Fecha del examen</span>
            <input type="date" id="cuenta-exam-date" value="${profile.examDate || ''}">
          </label>
          <label class="form-row">
            <span>Horas de estudio al día</span>
            <input type="number" id="cuenta-hours" value="${profile.hoursDay || ''}" min="0" max="12" placeholder="ej. 3">
          </label>
          <button class="btn btn-secondary" onclick="IIAPP.UI.saveCuenta()">Guardar</button>
        </div>

        <div class="card">
          <h3>Preferencias</h3>
          <label class="check-row">
            <input type="checkbox" id="pref-dark" ${profile.darkMode ? 'checked' : ''} onchange="IIAPP.UI.toggleDarkMode(this.checked)">
            <div>
              <div>Modo oscuro</div>
              <div class="text-muted small">Reduce el contraste para sesiones largas de estudio</div>
            </div>
          </label>
          <label class="check-row">
            <input type="checkbox" id="pref-penalty" ${profile.defaultPenalty !== false ? 'checked' : ''} onchange="IIAPP.UI.setPref('defaultPenalty', this.checked)">
            <div>
              <div>Penalización por defecto en tests</div>
              <div class="text-muted small">Resta 1/3 por cada fallo, como en el examen oficial</div>
            </div>
          </label>
          <label class="check-row">
            <input type="checkbox" id="pref-shuffle" ${profile.defaultShuffle !== false ? 'checked' : ''} onchange="IIAPP.UI.setPref('defaultShuffle', this.checked)">
            <div>
              <div>Mezclar opciones de respuesta</div>
              <div class="text-muted small">Cambia el orden de A/B/C/D para evitar memorización posicional</div>
            </div>
          </label>
          <label class="form-row">
            <span>Idioma de la interfaz</span>
            <select id="pref-lang" disabled>
              <option>Español (única opción)</option>
            </select>
          </label>
        </div>
      </div>
    `;
  }

  // ========== PANTALLA: SETTINGS ==========

  async function renderSettings() {
    const target = $('#screen-settings');
    const profile = await Storage.getAllProfile();
    const g = await Stats.global();
    const learned = await SRS.countLearned();

    target.innerHTML = `
      <div class="container">
        <h1 class="page-title">Ajustes</h1>

        <div class="card">
          <h3>Perfil</h3>
          <label class="form-row">
            <span>Alias para el ranking</span>
            <input type="text" id="alias-input" value="${escapeHtml(profile.alias || '')}" placeholder="Sin alias" maxlength="20">
          </label>
          <label class="form-row">
            <span>Fecha del examen</span>
            <input type="date" id="exam-date" value="${profile.examDate || ''}">
          </label>
          <label class="form-row">
            <span>Horas de estudio al día</span>
            <input type="number" id="hours-day" value="${profile.hoursDay || ''}" min="0" max="12" placeholder="ej. 3">
          </label>
          <button class="btn btn-primary" onclick="IIAPP.UI.saveProfile()">Guardar</button>
        </div>

        <div class="card">
          <h3>Apariencia</h3>
          <label class="check-row">
            <input type="checkbox" id="opt-darkmode" ${profile.darkMode ? 'checked' : ''} onchange="IIAPP.UI.toggleDarkMode(this.checked)">
            <div>Modo oscuro</div>
          </label>
        </div>

        <div class="card">
          <h3>Datos</h3>
          <p class="text-muted">${g.total} respuestas · ${g.sessions} sesiones · ${learned} preguntas en SRS</p>
          <div class="actions-row">
            <button class="btn btn-secondary" onclick="IIAPP.Storage.exportAll()">Exportar a JSON</button>
            <label class="btn btn-secondary">
              Importar JSON
              <input type="file" accept=".json" onchange="IIAPP.UI.importBackup(event)" style="display:none">
            </label>
            <button class="btn btn-danger" onclick="IIAPP.UI.confirmClear()">Borrar todo</button>
          </div>
        </div>

        <div class="card">
          <h3>Sobre la app</h3>
          <p class="text-muted small">IIAPP — beta pública v1.0</p>
          <p class="text-muted small">App de tests para Ayudantes de Instituciones Penitenciarias.
          Tus tests, progreso y racha se guardan 100% en tu dispositivo; el tutor IA y el simulador
          de entrevista usan un servidor mínimo y no almacenan tus conversaciones.</p>
          <p class="text-muted small">${QUESTIONS.length} preguntas en el banco actual (en crecimiento) · 7 convocatorias oficiales.</p>
        </div>
      </div>
    `;
  }

  // ========== FLUJO DE UPGRADE DEEP-LINK (simulado) ==========

  function runUpgradeFlow(planId, email) {
    const plan = PLAN_CATALOG[planId];
    const overlay = document.createElement('div');
    overlay.className = 'tribunal-overlay upgrade-flow';
    document.body.appendChild(overlay);

    // Paso 1: app pide token y abre navegador
    overlay.innerHTML = `
      <div class="upgrade-screen up-step1">
        <div class="up-device-frame">
          <div class="up-device-screen">
            <div class="up-app-bar">IIAPP · Cuenta</div>
            <div class="up-loading">
              <div class="up-spinner"></div>
              <p>Solicitando token seguro...</p>
              <p class="text-muted small">POST /api/auth/upgrade-token</p>
            </div>
          </div>
        </div>
        <div class="up-caption">
          <h4>Paso 1 · La app pide al backend un JWT efímero (5 min de vida)</h4>
          <p class="text-muted small">El token contiene tu userId y un scope limitado a "upgrade". Tu app móvil nunca tiene la clave de firma.</p>
        </div>
      </div>
    `;
    setTimeout(() => stepBrowser(), 1200);

    // Paso 2: navegador abre la web con el token
    function stepBrowser() {
      overlay.innerHTML = `
        <div class="upgrade-screen up-step2">
          <div class="up-browser-frame">
            <div class="up-browser-bar">
              <span class="up-url">🔒 iaiipp.com/u?t=eyJhbGc...&plan=${planId}</span>
            </div>
            <div class="up-browser-page">
              <div class="up-checkout">
                <h3>Activar ${plan.name}</h3>
                <div class="up-price-row">
                  <span>${plan.name} · 1 año</span>
                  <b>${plan.priceLabel}</b>
                </div>
                <div class="up-row text-muted small">
                  <span>IVA incluido</span>
                  <span>Renovación anual · Cancela cuando quieras</span>
                </div>
                <div class="up-pay-buttons">
                  <button class="up-paybtn up-applepay" onclick="IIAPP.UI._payStep('${planId}', '${jsInAttr(email)}', 'Apple Pay')">
                     Pay
                  </button>
                  <button class="up-paybtn up-googlepay" onclick="IIAPP.UI._payStep('${planId}', '${jsInAttr(email)}', 'Google Pay')">
                    G Pay
                  </button>
                  <button class="up-paybtn up-bizum" onclick="IIAPP.UI._payStep('${planId}', '${jsInAttr(email)}', 'Bizum')">
                    Bizum
                  </button>
                  <button class="up-paybtn up-card" onclick="IIAPP.UI._payStep('${planId}', '${jsInAttr(email)}', 'Tarjeta')">
                    💳 Tarjeta
                  </button>
                </div>
                <p class="up-secure-text">Pago seguro con Stripe · Powered by ${email}</p>
              </div>
            </div>
          </div>
          <div class="up-caption">
            <h4>Paso 2 · Stripe Checkout en navegador externo (no webview)</h4>
            <p class="text-muted small">El token validó tu sesión. Elige método de pago — todo es 1 toque biométrico. Comisión Stripe ~1,8%, comisión Apple/Google <b>0%</b>.</p>
          </div>
          <button class="btn-link up-cancel" onclick="this.closest('.tribunal-overlay').remove()">✕ Cancelar simulación</button>
        </div>
      `;
    }
  }

  async function _payStep(planId, email, method) {
    const plan = PLAN_CATALOG[planId];
    const overlay = document.querySelector('.tribunal-overlay.upgrade-flow');
    if (!overlay) return;

    // Paso 2.5: biometría
    overlay.innerHTML = `
      <div class="upgrade-screen up-step2b">
        <div class="up-bio-prompt">
          <div class="up-bio-icon">${method === 'Apple Pay' ? '👤' : method === 'Google Pay' ? '👆' : method === 'Bizum' ? '📱' : '🔐'}</div>
          <h3>Confirmar con ${method}</h3>
          <p class="text-muted">${plan.priceLabel} a IIAPP</p>
          <div class="up-bio-action">
            <div class="up-bio-pulse"></div>
            <p class="small">Autentícate para confirmar el pago</p>
          </div>
        </div>
        <div class="up-caption">
          <h4>Biometría nativa (FaceID / TouchID / huella)</h4>
          <p class="text-muted small">Mismo gesto que un pago in-app, pero la pasarela es Stripe.</p>
        </div>
      </div>
    `;
    await new Promise(r => setTimeout(r, 1400));

    // Paso 3: procesando webhook
    overlay.innerHTML = `
      <div class="upgrade-screen up-step3">
        <div class="up-pipeline">
          <div class="up-pipe-step up-done">
            <div class="up-check">✓</div>
            <span>Stripe cobra ${plan.priceLabel}</span>
          </div>
          <div class="up-pipe-arrow">↓</div>
          <div class="up-pipe-step up-active">
            <div class="up-spinner"></div>
            <span>Webhook → backend actualiza users.plan</span>
          </div>
          <div class="up-pipe-arrow">↓</div>
          <div class="up-pipe-step">
            <div class="up-circle"></div>
            <span>Universal Link abre la app</span>
          </div>
        </div>
        <div class="up-caption">
          <h4>Paso 3 · Webhook async actualiza tu plan en BD (&lt;2 s)</h4>
          <p class="text-muted small">Idempotente — si Stripe reenvía el evento, no se duplica gracias a la tabla stripe_events.</p>
        </div>
      </div>
    `;

    const oneYear = 365 * 24 * 60 * 60 * 1000;
    await Storage.setProfile('plan', planId);
    await Storage.setProfile('planActivatedAt', Date.now());
    await Storage.setProfile('planExpires', Date.now() + oneYear);
    await new Promise(r => setTimeout(r, 1500));

    // Paso 4: deep link de retorno
    overlay.innerHTML = `
      <div class="upgrade-screen up-step4">
        <div class="up-redirect">
          <div class="up-redirect-icon">↩</div>
          <h3>iiapp://payment/success</h3>
          <p class="text-muted small">El sistema operativo abre la app instalada</p>
          <div class="up-spinner"></div>
        </div>
        <div class="up-caption">
          <h4>Paso 4 · Universal Link / App Link de retorno</h4>
          <p class="text-muted small">La app refresca el perfil con GET /api/me y desbloquea las funciones del nuevo plan.</p>
        </div>
      </div>
    `;
    await new Promise(r => setTimeout(r, 1100));

    // Paso 5: app vuelve con plan activo
    overlay.innerHTML = `
      <div class="upgrade-screen up-success">
        <div class="up-success-icon">✓</div>
        <h2>${plan.name} activado</h2>
        <p>Tu cuenta <b>${email}</b> tiene ahora todas las funciones de ${plan.name} disponibles durante 1 año.</p>
        <div class="up-features-quick">
          ${plan.features.slice(0, 4).map(f => `<div class="up-feat">✓ ${f}</div>`).join('')}
        </div>
        <button class="btn btn-primary" onclick="this.closest('.tribunal-overlay').remove(); IIAPP.UI.show('cuenta');">Ir a mi cuenta</button>
      </div>
    `;
  }

  // ========== GENERACIÓN DE PDFs (vía window.print) ==========

  function _renderTemaHtml(tema, content) {
    return `
      <article class="pdf-tema">
        <header class="pdf-tema-head" style="border-color: ${tema.mod ? tema.mod.color : '#0C447C'}">
          <div class="pdf-tema-num">${String(tema.number).padStart(2, '0')}</div>
          <div>
            ${tema.mod ? `<div class="pdf-tema-mod">Módulo ${tema.mod.number} · ${tema.mod.name}</div>` : ''}
            <h1>${tema.name}</h1>
          </div>
        </header>
        <section class="pdf-tema-body">
          <p>${content}</p>
        </section>
        <footer class="pdf-tema-foot">
          <span>IIAPP · Tutor IA generativo para Ayudantes IIPP</span>
          <span>iaiipp.com</span>
        </footer>
      </article>
    `;
  }

  function _openPrintWindow(title, htmlBody) {
    const w = window.open('', '_blank', 'width=900,height=700');
    if (!w) {
      alert('Tu navegador bloqueó la apertura de ventana. Permite popups de localhost para descargar el PDF.');
      return;
    }
    const styles = `
      <style>
        @page { size: A4; margin: 18mm 16mm; }
        * { box-sizing: border-box; }
        body {
          font-family: 'Inter', system-ui, sans-serif;
          color: #0f172a; line-height: 1.55; margin: 0; padding: 0;
          font-size: 11.5pt;
        }
        h1, h2 { font-weight: 600; }
        .pdf-cover {
          padding: 60px 30px; min-height: 90vh;
          display: flex; flex-direction: column; justify-content: center; gap: 12px;
          page-break-after: always;
        }
        .pdf-logo {
          background: #0C447C; color: white;
          width: 80px; height: 80px; border-radius: 16px;
          display: flex; align-items: center; justify-content: center;
          font-size: 28px; font-weight: 700; margin-bottom: 24px;
        }
        .pdf-cover h1 { font-size: 36pt; margin: 0; }
        .pdf-cover h2 { font-size: 16pt; color: #64748b; font-weight: 500; margin: 8px 0 24px; }
        .pdf-cover-meta { color: #64748b; font-size: 10pt; margin-bottom: 32px; }
        .pdf-cover-modules { display: flex; flex-direction: column; gap: 8px; margin-top: 16px; }
        .pdf-cover-mod {
          padding: 10px 14px; border-left: 4px solid #ccc; background: #f8fafc;
          font-size: 11pt;
        }
        .pdf-module-title {
          font-size: 22pt; padding: 8px 0; margin: 24px 0 8px;
          border-bottom: 3px solid;
        }
        .pdf-module-desc { color: #64748b; margin: 0 0 24px; }
        .pdf-tema {
          page-break-inside: avoid;
          break-inside: avoid;
          padding: 12px 0;
        }
        .pdf-tema-head {
          display: flex; align-items: center; gap: 16px;
          padding-bottom: 12px; margin-bottom: 16px;
          border-bottom: 2px solid #0C447C;
        }
        .pdf-tema-num {
          background: #0C447C; color: white;
          width: 48px; height: 48px; border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 18pt; font-weight: 700; flex-shrink: 0;
        }
        .pdf-tema-mod { font-size: 9pt; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; }
        .pdf-tema-head h1 { font-size: 18pt; margin: 4px 0 0; line-height: 1.2; }
        .pdf-tema-body { padding: 0 4px; text-align: justify; }
        .pdf-tema-body p { margin: 0 0 12px; }
        .pdf-tema-foot {
          margin-top: 18px; padding-top: 8px;
          border-top: 1px solid #e2e8f0;
          display: flex; justify-content: space-between;
          font-size: 8pt; color: #94a3b8;
        }
        .page-break { page-break-after: always; break-after: page; height: 0; }
        .text-muted { color: #64748b; }
        .small { font-size: 9pt; }
        @media print {
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      </style>
    `;
    w.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>${title}</title>${styles}</head><body>${htmlBody}<script>window.addEventListener('load', () => setTimeout(() => window.print(), 300));<\/script></body></html>`);
    w.document.close();
  }

  // ========== UI HELPERS ==========

  const UI = {
    _payStep,
    show,

    confirmExit() {
      if (App.test && !App.test.finished && App.test.answers.length > 0) {
        if (!confirm('¿Salir del test? Se perderá el progreso de esta sesión.')) return;
      }
      App.test = null;
      show('home');
    },

    nextQuestion,

    skipNoFeedback() {
      if (App.test && !App.test.instant) nextQuestion();
    },

    startQuick(num) {
      startTest({
        mode: 'weighted', num,
        penalty: false, instant: true, shuffle: true
      });
    },

    startSimulacro() {
      startTest({
        mode: 'simulacro', num: 120,
        penalty: true, instant: false, shuffle: true
      });
    },

    tribunalLookup(conv) {
      const k = (window.IIAPP.OFFICIAL_KEYS || {})[conv];
      if (!k) { alert('Convocatoria no encontrada.'); return; }
      const label = conv.replace('OEP_', 'OEP ').replace('_', '–');
      const overlay = document.createElement('div');
      overlay.className = 'tribunal-overlay';
      overlay.innerHTML = `
        <div class="tribunal-modal">
          <div class="modal-head">
            <h3>${label} — consulta de respuestas oficiales</h3>
            <button class="btn-link" onclick="this.closest('.tribunal-overlay').remove()">✕ Cerrar</button>
          </div>
          <div class="modal-body">
            <div class="lookup-tabs">
              <button class="tab-btn active" data-tab="test">Test (${Object.keys(k.test_principales).length})</button>
              <button class="tab-btn" data-tab="reserva">Reserva (${Object.keys(k.test_reserva).length})</button>
              <button class="tab-btn" data-tab="supuestos">Supuestos</button>
            </div>
            <div id="lookup-content"></div>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);

      const renderTab = (tab) => {
        const c = overlay.querySelector('#lookup-content');
        if (tab === 'test' || tab === 'reserva') {
          const data = tab === 'test' ? k.test_principales : k.test_reserva;
          c.innerHTML = `
            <div class="answer-grid">
              ${Object.entries(data).map(([n, l]) => `
                <div class="answer-cell">
                  <span class="answer-num">${n}</span>
                  <span class="answer-letter answer-${l}">${l}</span>
                </div>
              `).join('')}
            </div>
            <p class="text-muted small">Plantilla oficial publicada por el Tribunal Cuerpo Ayudantes IIPP. ${Object.keys(data).length} preguntas.</p>
          `;
        } else {
          c.innerHTML = Object.entries(k.supuestos).map(([s, preguntas]) => `
            <div class="supuesto-block">
              <h4>Supuesto práctico ${s}</h4>
              <div class="answer-grid">
                ${Object.entries(preguntas).map(([n, l]) => `
                  <div class="answer-cell">
                    <span class="answer-num">${n}</span>
                    <span class="answer-letter answer-${l}">${l}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('');
        }
      };

      overlay.querySelectorAll('.tab-btn').forEach(btn => {
        btn.onclick = () => {
          overlay.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          renderTab(btn.dataset.tab);
        };
      });
      renderTab('test');
    },

    tribunalSimulacro(conv) {
      const k = (window.IIAPP.OFFICIAL_KEYS || {})[conv];
      const nTotal = k ? Object.keys(k.test_principales).length : 120;
      if (!confirm(`Simulacro estilo ${conv}: ${nTotal} preguntas cronometradas con tu banco actual.\n\nAl terminar verás tu nota frente a la nota de corte histórica del Tribunal.\n\n¿Empezar?`)) return;
      startTest({
        mode: 'simulacro', num: nTotal,
        penalty: true, instant: false, shuffle: true,
        tribunalConv: conv
      });
    },

    startFailedReview() {
      startTest({
        mode: 'failed', num: 25,
        penalty: false, instant: true, shuffle: true
      });
    },

    startSrsReview() {
      startTest({
        mode: 'srs',
        penalty: false, instant: true, shuffle: true
      });
    },

    startModule(moduleNum, num) {
      startTest({
        mode: 'module', moduleNum, num,
        penalty: false, instant: true, shuffle: true
      });
    },

    startCustom() {
      const mode = document.querySelector('input[name="mode"]:checked').value;
      const numEl = document.querySelector('input[name="num"]:checked');
      const num = numEl ? parseInt(numEl.value) : 25;
      const moduleEl = document.querySelector('input[name="moduleNum"]:checked');
      const moduleNum = moduleEl ? parseInt(moduleEl.value) : null;
      const penalty = $('#opt-penalty').checked;
      const shuffle = $('#opt-shuffle').checked;
      const instant = $('#opt-instant').checked;

      if (mode === 'module' && !moduleNum) {
        alert('Selecciona un módulo.');
        return;
      }

      startTest({
        mode, num, moduleNum,
        penalty, shuffle, instant
      });
    },

    async saveProfile() {
      const alias = $('#alias-input').value.trim();
      const examDate = $('#exam-date').value;
      const hoursDay = $('#hours-day').value;
      await Storage.setProfile('alias', alias);
      if (examDate) await Storage.setProfile('examDate', examDate);
      if (hoursDay) await Storage.setProfile('hoursDay', parseInt(hoursDay));
      alert('Perfil guardado.');
    },

    async saveCuenta() {
      const profile = await Storage.getAllProfile();
      const wasNew = !profile.email && !profile.name;
      const fields = {
        name: ($('#cuenta-name')?.value || '').trim(),
        email: ($('#cuenta-email')?.value || '').trim(),
        alias: ($('#cuenta-alias')?.value || '').trim(),
        examDate: $('#cuenta-exam-date')?.value || '',
        hoursDay: parseInt($('#cuenta-hours')?.value || '') || null,
      };
      for (const [k, v] of Object.entries(fields)) {
        if (v !== '' && v !== null) await Storage.setProfile(k, v);
      }
      if (wasNew && fields.email) {
        await Storage.setProfile('registeredAt', Date.now());
      }
      alert('Datos guardados.');
      show('cuenta');
    },

    async setPref(key, value) {
      await Storage.setProfile(key, value);
    },

    async startUpgrade(planId) {
      const plan = PLAN_CATALOG[planId];
      if (!plan) return;
      const profile = await Storage.getAllProfile();
      const email = profile.email;

      if (!email) {
        const overlay = document.createElement('div');
        overlay.className = 'tribunal-overlay';
        overlay.innerHTML = `
          <div class="tribunal-modal upgrade-modal">
            <div class="modal-head">
              <h3>Necesitas un email registrado</h3>
              <button class="btn-link" onclick="this.closest('.tribunal-overlay').remove()">✕</button>
            </div>
            <div class="modal-body">
              <p>Para activar un plan tu cuenta debe tener un email asociado. El email recibe el recibo de Stripe y permite recuperar el acceso si cambias de dispositivo.</p>
              <div class="actions-row" style="margin-top: 16px;">
                <button class="btn btn-primary" onclick="document.querySelector('.tribunal-overlay').remove(); IIAPP.UI.show('cuenta');">Ir a Cuenta</button>
                <button class="btn btn-secondary" onclick="this.closest('.tribunal-overlay').remove()">Cancelar</button>
              </div>
            </div>
          </div>
        `;
        document.body.appendChild(overlay);
        return;
      }

      runUpgradeFlow(planId, email);
    },

    async cancelPlan() {
      if (!confirm('¿Cancelar suscripción? Mantendrás el acceso hasta la fecha de renovación. En producción esta acción la gestionaría el portal de Stripe.')) return;
      await Storage.setProfile('plan', 'free');
      await Storage.setProfile('planExpires', null);
      alert('Suscripción cancelada (simulado).');
      show('cuenta');
    },

    // -------- Reproductor temario --------
    playTema(num) {
      const content = window.IIAPP.TEMARIO_CONTENT[num];
      const tema = TEMARIO.modules.flatMap(m => m.topics).find(t => t.number === num);
      if (!content || !tema) return;
      const trackName = $('#ap-track-name');
      if (trackName) trackName.textContent = `Tema ${num} · ${tema.name}`;
      $$('.tema-row').forEach(r => r.classList.remove('tema-playing'));
      const row = document.querySelector(`.tema-row[data-topic="${num}"]`);
      if (row) row.classList.add('tema-playing');
      const toggle = $('#ap-toggle');
      if (toggle) toggle.textContent = '⏸';
      TTS.play(num, content, () => {
        if (row) row.classList.remove('tema-playing');
        if (toggle) toggle.textContent = '▶';
      });
    },

    toggleTema() {
      if (!TTS.utterance) {
        // Sin tema seleccionado, arrancar el primero del primer módulo
        const first = TEMARIO.modules[0].topics[0].number;
        if (window.IIAPP.TEMARIO_CONTENT[first]) UI.playTema(first);
        return;
      }
      if (window.speechSynthesis.paused) {
        TTS.resume();
        const t = $('#ap-toggle'); if (t) t.textContent = '⏸';
      } else if (window.speechSynthesis.speaking) {
        TTS.pause();
        const t = $('#ap-toggle'); if (t) t.textContent = '▶';
      }
    },

    stopTema() {
      TTS.stop();
      $$('.tema-row').forEach(r => r.classList.remove('tema-playing'));
      const t = $('#ap-toggle'); if (t) t.textContent = '▶';
      const tn = $('#ap-track-name'); if (tn) tn.textContent = 'Selecciona un tema';
    },

    nextTema() {
      const current = TTS.currentTopic;
      const allTopics = TEMARIO.modules.flatMap(m => m.topics).map(t => t.number);
      const i = current ? allTopics.indexOf(current) : -1;
      const next = allTopics[i + 1];
      if (next && window.IIAPP.TEMARIO_CONTENT[next]) UI.playTema(next);
    },

    prevTema() {
      const current = TTS.currentTopic;
      const allTopics = TEMARIO.modules.flatMap(m => m.topics).map(t => t.number);
      const i = current ? allTopics.indexOf(current) : 0;
      const prev = allTopics[i - 1] || allTopics[0];
      if (prev && window.IIAPP.TEMARIO_CONTENT[prev]) UI.playTema(prev);
    },

    setSpeed(rate) {
      TTS.setRate(rate);
      $$('.speed-btn').forEach(b => b.classList.remove('active'));
      $$('.speed-btn').forEach(b => {
        if (parseFloat(b.textContent) === rate) b.classList.add('active');
      });
    },

    downloadTemaPdf(num) {
      const tema = TEMARIO.modules.flatMap(m => m.topics.map(t => ({ ...t, mod: m }))).find(t => t.number === num);
      const content = window.IIAPP.TEMARIO_CONTENT[num];
      if (!tema || !content) return;
      _openPrintWindow(`Tema ${num} — ${tema.name}`, _renderTemaHtml(tema, content));
    },

    downloadAllTemarioPdf() {
      const CONTENT = window.IIAPP.TEMARIO_CONTENT || {};
      const sections = TEMARIO.modules.map(m => {
        const temas = m.topics.filter(t => CONTENT[t.number]).map(t => _renderTemaHtml({ ...t, mod: m }, CONTENT[t.number])).join('<div class="page-break"></div>');
        return `
          <div class="pdf-module">
            <h2 class="pdf-module-title" style="border-color: ${m.color}; color: ${m.color}">Módulo ${m.number} · ${m.name}</h2>
            <p class="pdf-module-desc">${m.topics.length} temas · ${(m.weight * 100).toFixed(0)}% del temario</p>
          </div>
          <div class="page-break"></div>
          ${temas}
        `;
      }).join('<div class="page-break"></div>');
      const cover = `
        <div class="pdf-cover">
          <div class="pdf-logo">IIAPP</div>
          <h1>Temario completo</h1>
          <h2>Cuerpo de Ayudantes de Instituciones Penitenciarias</h2>
          <p class="pdf-cover-meta">${TEMARIO.modules.length} módulos · 50 temas · Generado el ${new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
          <div class="pdf-cover-modules">
            ${TEMARIO.modules.map(m => `
              <div class="pdf-cover-mod" style="border-left-color: ${m.color}">
                <b>Módulo ${m.number}</b> · ${m.name}<br>
                <span class="text-muted small">${m.topics.length} temas · ${(m.weight * 100).toFixed(0)}%</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      _openPrintWindow('Temario completo IIPP', cover + '<div class="page-break"></div>' + sections);
    },

    async toggleDarkMode(checked) {
      await Storage.setProfile('darkMode', checked);
      document.body.classList.toggle('dark', checked);
    },

    async confirmClear() {
      await Storage.clearAll();
      location.reload();
    },

    async importBackup(e) {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        if (!confirm(`Importar backup del ${data.exportedAt?.slice(0, 10)}? Sustituirá los datos actuales.`)) return;
        await Storage.importAll(data);
        alert('Backup importado correctamente.');
        location.reload();
      } catch (err) {
        alert('Error al importar: ' + err.message);
      }
    }
  };

  window.IIAPP.UI = UI;
  window.IIAPP.App = App;

  // ========== INICIALIZACIÓN ==========

  async function init() {
    try {
      await Storage.open();
    } catch (err) {
      console.error('No se pudo abrir el almacenamiento local', err);
      const home = $('#screen-home');
      if (home) {
        home.classList.remove('hidden');
        home.innerHTML = `
          <div class="container">
            <div class="card">
              <h1 class="page-title">No se pudo iniciar la app</h1>
              <p>El almacenamiento local del navegador no está disponible. Suele
              deberse al modo de navegación privada o a que el almacenamiento
              está lleno o bloqueado.</p>
              <p class="text-muted small">Prueba en una ventana normal (no privada)
              o libera espacio y recarga la página.</p>
              <button class="btn btn-primary" onclick="location.reload()">Reintentar</button>
            </div>
          </div>`;
      }
      return;
    }
    const profile = await Storage.getAllProfile();
    if (profile.darkMode) document.body.classList.add('dark');

    // Service worker (solo si servido por http)
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      try {
        await navigator.serviceWorker.register('service-worker.js');
      } catch (e) { /* ignore */ }
    }

    show('home');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
