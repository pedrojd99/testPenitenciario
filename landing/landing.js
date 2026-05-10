// IIAPP Landing - captura de emails para validacion (Semana 0)
// Sin backend ni servicios pagados: guarda en IndexedDB local.
// Cuando esten ≥100 emails recogidos, exportar y migrar a Resend/Tally.

(function() {
  'use strict';

  // ====== STORAGE ======
  // IndexedDB simple para guardar suscriptores
  const DB_NAME = 'iiapp-landing';
  const STORE = 'subscribers';
  let db = null;

  function openDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const d = e.target.result;
        if (!d.objectStoreNames.contains(STORE)) {
          const store = d.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true });
          store.createIndex('email', 'email', { unique: true });
          store.createIndex('createdAt', 'createdAt');
        }
      };
      req.onsuccess = (e) => { db = e.target.result; resolve(db); };
      req.onerror = (e) => reject(e.target.error);
    });
  }

  function saveSubscriber(data) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      const store = tx.objectStore(STORE);
      const record = {
        ...data,
        createdAt: new Date().toISOString(),
        userAgent: navigator.userAgent.substring(0, 100),
      };
      const req = store.add(record);
      req.onsuccess = () => resolve(req.result);
      req.onerror = (e) => reject(e.target.error);
    });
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
  async function handleSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('ef-email').value.trim();
    if (!email || !email.includes('@')) {
      alert('Por favor introduce un email válido.');
      return;
    }

    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Guardando...';

    const data = {
      email,
      previous_app: document.getElementById('ef-prev').value || null,
      exam_when: document.getElementById('ef-exam').value || null,
      need: document.getElementById('ef-need').value.trim() || null,
    };

    try {
      await saveSubscriber(data);
      const all = await getAllSubscribers();
      const total = all.length;
      const remaining = Math.max(0, 200 - total);

      // Hide form, show success
      document.getElementById('email-form').style.display = 'none';
      const success = document.getElementById('ef-success');
      success.classList.remove('hidden');
      const spotsEl = document.getElementById('ef-spots-left');
      if (spotsEl) spotsEl.textContent = remaining;

      console.log('[IIAPP Landing] Suscriptor guardado. Total:', total);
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

    // Para reemplazar IndexedDB por servicio externo (Resend/Tally) cuando llegue el momento:
    // Pega aquí tu endpoint y descomenta el fetch en saveSubscriber.
    HOOK_URL: null,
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

      const count = await getAllSubscribers().then(s => s.length);
      const spotsEl = document.getElementById('ef-spots-left');
      if (spotsEl) spotsEl.textContent = Math.max(0, 200 - count);

      // Page view (privacidad-respetuosa)
      trackPageView();

      // Helpers en consola
      window.IIAPP_LANDING.stats = getStats;

      console.log(`[IIAPP Landing] Listo. ${count} suscriptores · IIAPP_LANDING.stats() para analytics.`);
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
