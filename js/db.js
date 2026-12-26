// Progreso en IndexedDB. Mantiene nombre, versión y almacenes de la primera
// versión de la app para no perder el historial de quien ya la usaba.

const ALMACENES = ['sessions', 'answers', 'srs', 'profile', 'cache'];
const PROGRESO = ALMACENES.slice(0, 4);

// Vacía el progreso y lo que esté a medias, pero no la sesión de la cuenta.
function vacia(t) {
  for (const a of PROGRESO) t.objectStore(a).clear();
  t.objectStore('cache').delete('enCurso');
}
let abierta = null;

function abre() {
  abierta ||= new Promise((ok, mal) => {
    const r = indexedDB.open('iiapp_db', 1);
    r.onerror = () => { abierta = null; mal(r.error); };
    r.onsuccess = () => ok(r.result);
    r.onupgradeneeded = () => {
      const db = r.result;
      const hay = (n) => db.objectStoreNames.contains(n);
      if (!hay('sessions')) db.createObjectStore('sessions', { keyPath: 'id' }).createIndex('finishedAt', 'finishedAt');
      if (!hay('answers')) {
        const s = db.createObjectStore('answers', { keyPath: 'id', autoIncrement: true });
        for (const i of ['sessionId', 'questionId', 'answeredAt']) s.createIndex(i, i);
      }
      if (!hay('srs')) db.createObjectStore('srs', { keyPath: 'questionId' });
      if (!hay('profile')) db.createObjectStore('profile', { keyPath: 'key' });
      if (!hay('cache')) db.createObjectStore('cache', { keyPath: 'key' });
    };
  });
  return abierta;
}

const espera = (r) => new Promise((ok, mal) => { r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error); });
const fin = (t) => new Promise((ok, mal) => { t.oncomplete = ok; t.onerror = t.onabort = () => mal(t.error); });

export async function todos(almacen) {
  return espera((await abre()).transaction(almacen).objectStore(almacen).getAll());
}
export async function lee(almacen, clave) {
  return espera((await abre()).transaction(almacen).objectStore(almacen).get(clave));
}
export async function guarda(almacen, ...filas) {
  const t = (await abre()).transaction(almacen, 'readwrite');
  for (const f of filas) t.objectStore(almacen).put(f);
  return fin(t);
}
export async function quita(almacen, clave) {
  const t = (await abre()).transaction(almacen, 'readwrite');
  t.objectStore(almacen).delete(clave);
  return fin(t);
}

export async function perfil() {
  return Object.fromEntries((await todos('profile')).map((p) => [p.key, p.value]));
}
// Solo se fecha lo que cambia: al sincronizar gana el último cambio de cada campo.
export async function guardaPerfil(campos) {
  const previo = await perfil();
  const filas = Object.entries(campos).filter(([k, v]) => previo[k] !== v).map(([key, value]) => ({ key, value, cambiado: Date.now() }));
  if (filas.length) await guarda('profile', ...filas);
}

export async function exporta() {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    sessions: await todos('sessions'),
    answers: await todos('answers'),
    srs: await todos('srs'),
    profile: await perfil(),
  };
}

export function valida(d) {
  const lista = (x) => Array.isArray(x);
  if (!d || typeof d !== 'object' || !lista(d.sessions) || !lista(d.answers)) return 'El archivo no es una copia de IIAPP.';
  if (d.sessions.some((s) => typeof s?.id !== 'string' || !s.id)) return 'Hay una sesión sin identificador.';
  if (d.answers.some((a) => typeof a?.questionId !== 'string' || a.sessionId == null || Number.isNaN(Date.parse(a.answeredAt)))) return 'Hay una respuesta incompleta.';
  if (d.srs != null && (!lista(d.srs) || d.srs.some((r) => typeof r?.questionId !== 'string'))) return 'El bloque de repasos está dañado.';
  if (d.profile != null && (typeof d.profile !== 'object' || lista(d.profile))) return 'El perfil está dañado.';
  return null;
}

// Una sola transacción: si algo falla, el progreso anterior queda intacto.
export async function importa(d) {
  const error = valida(d);
  if (error) throw new Error(error);
  const t = (await abre()).transaction(ALMACENES, 'readwrite');
  vacia(t);
  for (const s of d.sessions) t.objectStore('sessions').put(s);
  for (const { id, ...a } of d.answers) t.objectStore('answers').add(a);
  for (const r of d.srs || []) t.objectStore('srs').put(r);
  for (const [key, value] of Object.entries(d.profile || {})) t.objectStore('profile').put({ key, value, cambiado: Date.now() });
  return fin(t);
}

export async function borraTodo() {
  const t = (await abre()).transaction(ALMACENES, 'readwrite');
  vacia(t);
  return fin(t);
}
