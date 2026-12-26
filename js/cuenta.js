// Cuenta opcional: se entra con un código que llega por correo (Supabase Auth)
// y el progreso se sincroniza entre dispositivos. Sin conexión no cambia nada:
// la app escribe siempre en local y esto va por detrás.
import { CONFIG } from './config.js';
import * as db from './db.js';
import { filas, aplica } from './sincro.js';

const LOTE = 150;
const NUEVO = () => ({ seq: 0, epoca: null, enviado: {}, ultima: null });

export const cuentasActivas = () => Boolean(CONFIG.supabaseUrl && CONFIG.supabaseClave);

const guardado = async (k) => (await db.lee('cache', k))?.value ?? null;
const guarda = (key, value) => db.guarda('cache', { key, value });

export const cuenta = () => (cuentasActivas() ? guardado('cuenta') : Promise.resolve(null));
export const ultimaVez = async () => (await guardado('sincro'))?.ultima ?? null;

class Fallo extends Error {
  constructor(code, status) { super(code); this.code = code; this.status = status; }
}

export function mensajeDe(e) {
  if (e.code === 'red') return 'No hay conexión. Tu progreso sigue guardado aquí y se sincronizará después.';
  if (e.code === 'sesion') return 'Tu sesión ha caducado. Vuelve a entrar con tu correo.';
  if (e.status === 429) return 'Has pedido varios códigos seguidos. Espera un minuto.';
  if (['otp_expired', 'invalid_credentials', 'bad_jwt'].includes(e.code) || e.status === 403) return 'El código no es correcto o ha caducado. Pide otro.';
  if (e.code === 'email_address_invalid' || e.code === 'validation_failed') return 'Revisa el correo: no parece válido.';
  return 'El servidor no responde bien ahora mismo. Inténtalo dentro de un rato.';
}

async function pide(ruta, { cuerpo = {}, token } = {}) {
  let r;
  try {
    r = await fetch(`${CONFIG.supabaseUrl}${ruta}`, {
      method: 'POST',
      headers: { apikey: CONFIG.supabaseClave, 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify(cuerpo),
    });
  } catch { throw new Fallo('red', 0); }
  const datos = await r.json().catch(() => null);
  if (!r.ok) throw new Fallo(datos?.error_code || datos?.code || 'servidor', r.status);
  return datos;
}

const deRespuesta = (d) => ({ id: d.user.id, email: d.user.email, acceso: d.access_token, refresco: d.refresh_token, caduca: Date.now() + d.expires_in * 1000 });

// Varias pestañas comparten la sesión y el código de refresco es de un solo uso.
const enFila = (tarea) => (navigator.locks ? navigator.locks.request('iiapp-cuenta', tarea) : tarea());

async function acceso(renueva = false) {
  const c = await cuenta();
  if (!c || c.caducada) throw new Fallo('sesion', 401);
  if (!renueva && c.caduca - Date.now() > 60000) return c.acceso;
  try {
    const nueva = deRespuesta(await pide('/auth/v1/token?grant_type=refresh_token', { cuerpo: { refresh_token: c.refresco } }));
    await guarda('cuenta', nueva);
    return nueva.acceso;
  } catch (e) {
    if (e.status >= 400 && e.status < 500 && e.status !== 429) {
      await guarda('cuenta', { ...c, caducada: true });
      throw new Fallo('sesion', 401);
    }
    throw e;
  }
}

async function rpc(funcion, cuerpo) {
  const llama = async (renueva) => pide(`/rest/v1/rpc/${funcion}`, { cuerpo, token: await acceso(renueva) });
  try {
    return await llama(false);
  } catch (e) {
    // El reloj del dispositivo puede ir mal: el servidor decide si el acceso vale.
    if (e.status !== 401 || e.code === 'sesion') throw e;
    return llama(true);
  }
}

export const pideCodigo = (email) => pide('/auth/v1/otp', { cuerpo: { email, create_user: true } });

// `cambia` pregunta qué hacer si aquí hay progreso de otra cuenta.
export function entra(email, codigo, cambia) {
  return enFila(async () => {
    const nueva = deRespuesta(await pide('/auth/v1/verify', { cuerpo: { type: 'email', email, token: codigo } }));
    const duenyo = await guardado('duenyo');
    if (duenyo && duenyo !== nueva.id) {
      if (!await cambia()) {
        await pide('/auth/v1/logout?scope=local', { token: nueva.acceso }).catch(() => {});
        return false;
      }
      await db.borraTodo();
    }
    if (duenyo !== nueva.id) await guarda('sincro', NUEVO());
    await guarda('cuenta', nueva);
    await guarda('duenyo', nueva.id);
    return true;
  });
}

async function pendientes(estado) {
  const [answers, sessions, profile] = await Promise.all(['answers', 'sessions', 'profile'].map(db.todos));
  return filas({ answers, sessions, profile }).filter((f) => estado.enviado[`${f.tipo}|${f.clave}`] !== f.cambiado);
}

async function vuelta() {
  let cambios = 0;
  for (let i = 0; i < 400; i += 1) {
    const estado = (await guardado('sincro')) || NUEVO();
    const cola = await pendientes(estado);
    const lote = cola.slice(0, LOTE);
    const r = await rpc('sincroniza', { cambios: lote, desde: estado.seq, epoca_local: estado.epoca });
    if (r.reinicia) {
      // El progreso se borró desde otro dispositivo.
      await db.borraTodo();
      await guarda('sincro', { ...NUEVO(), epoca: r.epoca });
      cambios += 1;
      continue;
    }
    cambios += await aplica(r.filas);
    for (const f of [...lote, ...r.filas]) estado.enviado[`${f.tipo}|${f.clave}`] = f.cambiado;
    await guarda('sincro', { ...estado, epoca: r.epoca, seq: r.seq, ultima: Date.now() });
    if (!r.mas && cola.length <= LOTE) break;
  }
  return cambios;
}

export async function sincroniza() {
  const c = await cuenta();
  if (!c || c.caducada) return 0;
  return enFila(vuelta);
}

async function olvida() {
  for (const k of ['cuenta', 'duenyo', 'sincro']) await db.quita('cache', k);
}

// Sale y quita el progreso de este dispositivo: ya está a salvo en la cuenta.
export function sal() {
  return enFila(async () => {
    const c = await cuenta();
    if (c && !c.caducada) await pide('/auth/v1/logout?scope=local', { token: await acceso().catch(() => c.acceso) }).catch(() => {});
    await db.borraTodo();
    await olvida();
  });
}

// Vacía la cuenta y cambia lo local en el mismo turno, para que ninguna
// sincronización intermedia vuelva a subir lo borrado.
export async function sustituye(local) {
  if (!await cuenta()) return local();
  return enFila(async () => {
    const epoca = await rpc('borra_progreso', {});
    await local();
    await guarda('sincro', { ...NUEVO(), epoca });
  });
}

export function borraCuenta() {
  return enFila(async () => {
    await rpc('borra_cuenta', {});
    await olvida();
  });
}
