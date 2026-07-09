// IIAPP Landing - captura de emails para validacion (Semana 0)
// Envio real al Worker (CONFIG.HOOK_URL) + copia local en IndexedDB como respaldo.
// Si el envio falla, el registro queda en cola local y se reintenta en el proximo pageview.

(function() {
  'use strict';

  // ====== CONFIG ======
  // Endpoint de captura: /api/subscribe (funcion Vercel del mismo dominio, ver
  // api/subscribe.js — requiere RESEND_API_KEY en las env del deploy).
  // Si el endpoint responde 503 (Resend sin configurar) o no hay red, el
  // registro queda en la cola local de IndexedDB y se reintenta en cada pageview.
  // Alternativa Cloudflare Worker: landing/worker/README.md (pega aqui su URL).
  const CONFIG = {
    HOOK_URL: '/api/subscribe',
  };

  // ====== STORAGE ======
  // IndexedDB: respaldo local + cola de reintento si el Worker no responde
  const DB_NAME = 'iiapp-landing';
  const STORE = 'subscribers';
  let db = null;

  function saveSubscriberLocal(data) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      const store = tx.objectStore(STORE);
      const record = {
        ...data,
        createdAt: new Date().toISOString(),
        userAgent: navigator.userAgent.substring(0, 100),
        synced: false,
      };
      const req = store.add(record);
      req.onsuccess = () => resolve({ id: req.result, record });
      req.onerror = (e) => reject(e.target.error);
    });
  }

  function markSynced(id) {
    return new Promise((resolve) => {
      const tx = db.transaction(STORE, 'readwrite');
      const store = tx.objectStore(STORE);
      const getReq = store.get(id);
      getReq.onsuccess = () => {
        const rec = getReq.result;
        if (!rec) return resolve();
        rec.synced = true;
        const putReq = store.put(rec);
        putReq.onsuccess = () => resolve();
        putReq.onerror = () => resolve();
      };
      getReq.onerror = () => resolve();
    });
  }

  async function sendToHook(record) {
    if (!CONFIG.HOOK_URL) return false;
    const res = await fetch(CONFIG.HOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: record.email,
        source: record.source || 'landing',
        ts: record.createdAt || new Date().toISOString(),
        previous_app: record.previous_app || null,
        exam_when: record.exam_when || null,
        need: record.need || null,
      }),
    });
    if (!res.ok) throw new Error('Hook respondio ' + res.status);
    return true;
  }

  // Reintenta el envio de los registros locales pendientes (cola de reintento)
  async function flushPendingQueue() {
    if (!CONFIG.HOOK_URL) return;
    let pending = [];
    try {
      const all = await getAllSubscribers();
      pending = all.filter(s => !s.synced);
    } catch (err) {
      return;
    }
    for (const rec of pending) {
      try {
        await sendToHook(rec);
        await markSynced(rec.id);
      } catch (err) {
        // Sin red o Worker caido: se reintentara en el proximo pageview
        break;
      }
    }
  }

  function getAllSubscribers() {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly');
      const store = tx.objectStore(STORE);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = (e) => reject(e.target.error);
    });
  }

  // ====== FORM HANDLER ======
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  async function handleSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('ef-email').value.trim().toLowerCase();
    if (!EMAIL_RE.test(email)) {
      alert('Por favor introduce un email válido.');
      return;
    }
    const consent = document.getElementById('ef-consent');
    if (consent && !consent.checked) {
      alert('Debes aceptar la política de privacidad para continuar.');
      return;
    }

    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Guardando...';

    const data = {
      email,
      source: 'landing',
      previous_app: document.getElementById('ef-prev').value || null,
      exam_when: document.getElementById('ef-exam').value || null,
      need: document.getElementById('ef-need').value.trim() || null,
    };

    try {
      // Respaldo local primero (nunca se pierde el dato aunque falle la red)
      const { id, record } = await saveSubscriberLocal(data);
      // Envio al Worker; si falla queda en la cola local para reintento
      try {
        if (await sendToHook(record)) await markSynced(id);
      } catch (hookErr) {
        console.warn('[IIAPP Landing] Envio diferido (sin red o Worker caido):', hookErr);
      }

      document.getElementById('email-form').style.display = 'none';
      document.getElementById('ef-success').classList.remove('hidden');
    } catch (err) {
      btn.disabled = false;
      btn.textContent = originalText;
      if (err && err.name === 'ConstraintError') {
        alert('Este email ya está registrado. ¡Te avisaremos al lanzamiento!');
      } else {
        alert('Hubo un error al guardar. Intenta de nuevo.');
        console.error(err);
      }
    }
  }

  // ====== ADMIN HELPERS ======
  // En consola del navegador puedes usar:
  //   IIAPP_LANDING.list()    -> ver todos los suscriptores
  //   IIAPP_LANDING.export()  -> descargar JSON con todos
  //   IIAPP_LANDING.csv()     -> descargar CSV listo para importar a Resend/Tally
  //   IIAPP_LANDING.count()   -> número de inscritos
  //   IIAPP_LANDING.clear()   -> borrar todo (¡cuidado!)
  window.IIAPP_LANDING = {
    async list() {
      const all = await getAllSubscribers();
      console.table(all);
      return all;
    },

    async count() {
      const all = await getAllSubscribers();
      return all.length;
    },

    async export() {
      const all = await getAllSubscribers();
      const blob = new Blob([JSON.stringify(all, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `iiapp-subscribers-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    },

    async csv() {
      const all = await getAllSubscribers();
      const headers = ['email', 'previous_app', 'exam_when', 'need', 'createdAt'];
      const rows = all.map(s =>
        headers.map(h => {
          const v = s[h] || '';
          // Escape CSV
          return `"${String(v).replace(/"/g, '""')}"`;
        }).join(',')
      );
      const csv = [headers.join(','), ...rows].join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `iiapp-subscribers-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    },

    async clear() {
      if (!confirm('¿Borrar TODOS los suscriptores? No se puede deshacer.')) return;
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readwrite');
        const req = tx.objectStore(STORE).clear();
        req.onsuccess = () => { console.log('Borrado'); resolve(); };
        req.onerror = (e) => reject(e.target.error);
      });
    },

    // Fuerza el reintento de envío de la cola local al Worker
    flush: flushPendingQueue,
  };

  // ====== ANALÍTICA COOKIELESS LOCAL ======
  // Sin Google Analytics, sin cookies, sin tracking individual.
  // Solo cuenta page views agrupados por día y referer (de dónde llega).
  // Datos guardados en IndexedDB - solo tú los ves desde admin.html
  const STATS_STORE = 'pageviews';

  function ensureStatsStore() {
    return new Promise((resolve) => {
      const req = indexedDB.open(DB_NAME, 2);
      req.onupgradeneeded = (e) => {
        const d = e.target.result;
        if (!d.objectStoreNames.contains(STATS_STORE)) {
          const s = d.createObjectStore(STATS_STORE, { keyPath: 'id', autoIncrement: true });
          s.createIndex('day', 'day');
          s.createIndex('referer', 'referer');
        }
        if (!d.objectStoreNames.contains(STORE)) {
          const sub = d.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true });
          sub.createIndex('email', 'email', { unique: true });
          sub.createIndex('createdAt', 'createdAt');
        }
      };
      req.onsuccess = (e) => { db = e.target.result; resolve(); };
      req.onerror = () => resolve();
    });
  }

  function trackPageView() {
    if (!db || !db.objectStoreNames.contains(STATS_STORE)) return;
    const day = new Date().toISOString().split('T')[0];
    const ref = document.referrer ? new URL(document.referrer).hostname : 'directo';
    const path = window.location.pathname + window.location.hash;
    const tx = db.transaction(STATS_STORE, 'readwrite');
    tx.objectStore(STATS_STORE).add({
      day, referer: ref, path,
      timestamp: Date.now(),
      // Sin IP, sin user agent fingerprint, sin id de sesión persistente
    });
  }

  async function getStats() {
    return new Promise((resolve) => {
      const tx = db.transaction(STATS_STORE, 'readonly');
      const req = tx.objectStore(STATS_STORE).getAll();
      req.onsuccess = () => {
        const all = req.result;
        const byDay = {};
        const byRef = {};
        const byPath = {};
        for (const v of all) {
          byDay[v.day] = (byDay[v.day] || 0) + 1;
          byRef[v.referer] = (byRef[v.referer] || 0) + 1;
          byPath[v.path] = (byPath[v.path] || 0) + 1;
        }
        resolve({ total: all.length, byDay, byRef, byPath });
      };
    });
  }

  // ====== INIT ======
  async function init() {
    try {
      await ensureStatsStore();
      const form = document.getElementById('email-form');
      if (form) form.addEventListener('submit', handleSubmit);

      // Reintenta enviar al Worker cualquier suscripcion que quedara en cola local
      flushPendingQueue();

      // Page view (privacidad-respetuosa)
      trackPageView();

      // Helpers en consola
      window.IIAPP_LANDING.stats = getStats;

      const count = await getAllSubscribers().then(s => s.length).catch(() => 0);
      console.log(`[IIAPP Landing] Listo. ${count} suscriptores locales · IIAPP_LANDING.stats() para analytics.`);
    } catch (err) {
      console.error('[IIAPP Landing] Error inicializando:', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* === Simulador de nota neta IIPP === */
(function() {
  const $ = id => document.getElementById(id);

  function calcular() {
    const aciertosEl = $('sim-aciertos');
    if (!aciertosEl) return; // No estamos en una página con el simulador

    const a = parseInt(aciertosEl.value) || 0;
    const e = parseInt($('sim-errores').value) || 0;
    const b = parseInt($('sim-blanco').value) || 0;
    const total = parseInt($('sim-total').value) || 100;
    const corte = parseFloat($('sim-corte').value) || 50;

    const suma = a + e + b;

    const tc = $('sim-totalcount');
    let txt = 'Total: ' + suma + ' / ' + total + ' preguntas';
    if (suma !== total && suma > 0) {
      txt += suma > total ? ' (te pasas en ' + (suma - total) + ')' : ' (te faltan ' + (total - suma) + ')';
    }
    tc.textContent = txt;
    tc.className = suma === total ? 'sim-totalcount' : 'sim-totalcount error';

    const denom = Math.max(suma, total);
    const pct = n => denom === 0 ? 0 : (n / denom) * 100;
    $('sim-bar-aciertos').style.width = pct(a) + '%';
    $('sim-bar-errores').style.width = pct(e) + '%';
    $('sim-bar-blanco').style.width = pct(b) + '%';

    const neta = a - (e / 3);
    $('sim-nota').textContent = neta.toFixed(2).replace('.', ',');
    $('sim-total-display').textContent = total;

    const resBox = $('sim-resultado');
    const msg = $('sim-mensaje');

    if (neta >= corte) {
      resBox.classList.add('aprobado');
      resBox.classList.remove('suspenso');
      msg.classList.add('aprobado');
      msg.classList.remove('suspenso');
      const diff = (neta - corte).toFixed(2).replace('.', ',');
      msg.textContent = '✓ Aprobado. Por encima de la nota de corte (margen de ' + diff + ' puntos).';
    } else {
      resBox.classList.add('suspenso');
      resBox.classList.remove('aprobado');
      msg.classList.add('suspenso');
      msg.classList.remove('aprobado');
      const falta = (corte - neta).toFixed(2).replace('.', ',');
      msg.textContent = '✗ Por debajo del corte. Te faltan ' + falta + ' puntos netos para aprobar.';
    }
  }

  function init() {
    ['sim-aciertos','sim-errores','sim-blanco','sim-total','sim-corte'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', calcular);
    });
    if (document.getElementById('sim-aciertos')) calcular();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* === Calculadora de baremo de méritos IIPP === */
(function() {
  const $ = id => document.getElementById(id);

  function num(id) { return parseFloat($(id).value) || 0; }
  function check(id) { return $(id).checked ? 1 : 0; }
  function fmt(n) { return n.toFixed(2).replace('.', ','); }

  function calcular() {
    if (!$('bar-exp-iipp-grupo')) return;

    // Experiencia (con topes individuales por mérito)
    const expGrupo = Math.min(num('bar-exp-iipp-grupo') * 0.10, 10);
    const expOtros = Math.min(num('bar-exp-iipp-otros') * 0.05, 5);
    const expOtras = Math.min(num('bar-exp-otras') * 0.03, 3);
    const exp = expGrupo + expOtros + expOtras;

    // Titulaciones
    const tit = check('bar-grado') * 1 + check('bar-master') * 1 + check('bar-doctorado') * 2;

    // Idiomas
    const idiB2 = Math.min(num('bar-idiomas-b2') * 0.5, 1);
    const idiC1 = Math.min(num('bar-idiomas-c1') * 1, 2);
    const idi = idiB2 + idiC1;

    // Formación + bolsa
    const formacion = Math.min(num('bar-formacion') * 0.01, 2);
    const bolsa = check('bar-bolsa') * 1;
    const formTotal = formacion + bolsa;

    const total = exp + tit + idi + formTotal;

    $('bar-r-exp').textContent = fmt(exp) + ' pts';
    $('bar-r-tit').textContent = fmt(tit) + ' pts';
    $('bar-r-idi').textContent = fmt(idi) + ' pts';
    $('bar-r-for').textContent = fmt(formTotal) + ' pts';
    $('bar-r-total').textContent = fmt(total) + ' pts';
  }

  function init() {
    const ids = ['bar-exp-iipp-grupo','bar-exp-iipp-otros','bar-exp-otras',
                 'bar-grado','bar-master','bar-doctorado',
                 'bar-idiomas-b2','bar-idiomas-c1',
                 'bar-formacion','bar-bolsa'];
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', calcular);
      if (el && el.type === 'checkbox') el.addEventListener('change', calcular);
    });
    if ($('bar-exp-iipp-grupo')) calcular();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
