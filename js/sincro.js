// Qué se sincroniza y cómo se mezcla lo de varios dispositivos.
// - Respuestas: una fila por sesión de estudio. Solo crecen, así que se unen.
// - Sesiones terminadas: no cambian nunca.
// - Perfil: gana el último cambio de cada campo.
// - Repaso: no viaja; se recalcula repitiendo las respuestas en orden.
import * as db from './db.js';
import { siguienteRepaso } from './nucleo.js';

export const CAMPOS_PERFIL = ['alias', 'examDate', 'tema', 'meta'];
const MAX_FILA = 90000;
const ms = (d) => { const t = new Date(d).getTime(); return Number.isFinite(t) ? t : 0; };

export function filas({ answers, sessions, profile }) {
  const grupos = new Map();
  for (const a of answers) {
    const k = String(a.sessionId).slice(0, 80);
    if (!grupos.has(k)) grupos.set(k, []);
    grupos.get(k).push(a);
  }
  return [
    ...[...grupos].map(([clave, lista]) => ({
      tipo: 'respuestas', clave, cambiado: Math.max(...lista.map((a) => ms(a.answeredAt))),
      datos: lista.map((a) => [a.questionId, a.given, a.correct, a.isCorrect ? 1 : 0, a.answeredAt]),
    })),
    ...sessions.map((s) => ({ tipo: 'sesion', clave: String(s.id), cambiado: ms(s.finishedAt), datos: s })),
    ...profile.filter((p) => CAMPOS_PERFIL.includes(p.key) && p.value !== '' && p.value != null)
      .map((p) => ({ tipo: 'perfil', clave: p.key, cambiado: p.cambiado || 1, datos: { v: p.value } })),
  ].filter((f) => f.clave && f.clave.length <= 80 && JSON.stringify(f.datos).length < MAX_FILA);
}

const firma = (questionId, answeredAt) => `${questionId}|${ms(answeredAt)}`;

export async function aplica(recibidas) {
  const [answers, profile] = await Promise.all([db.todos('answers'), db.todos('profile')]);
  const tengo = new Map();
  for (const a of answers) {
    const k = String(a.sessionId);
    if (!tengo.has(k)) tengo.set(k, new Set());
    tengo.get(k).add(firma(a.questionId, a.answeredAt));
  }
  const nuevas = [];
  const sesiones = [];
  const campos = [];
  for (const f of recibidas) {
    if (f.tipo === 'respuestas' && Array.isArray(f.datos)) {
      const mias = tengo.get(f.clave) || new Set();
      for (const d of f.datos) {
        if (!Array.isArray(d) || typeof d[0] !== 'string' || !ms(d[4])) continue;
        const k = firma(d[0], d[4]);
        if (mias.has(k)) continue;
        mias.add(k);
        nuevas.push({ sessionId: f.clave, questionId: d[0], given: d[1], correct: d[2], isCorrect: Boolean(d[3]), answeredAt: d[4] });
      }
      tengo.set(f.clave, mias);
    } else if (f.tipo === 'sesion' && f.datos?.id === f.clave) {
      sesiones.push(f.datos);
    } else if (f.tipo === 'perfil' && CAMPOS_PERFIL.includes(f.clave) && ['string', 'number'].includes(typeof f.datos?.v)) {
      const mio = profile.find((p) => p.key === f.clave);
      if (!mio || (mio.cambiado || 1) < f.cambiado) campos.push({ key: f.clave, value: f.datos.v, cambiado: f.cambiado });
    }
  }
  if (nuevas.length) await db.guarda('answers', ...nuevas);
  if (sesiones.length) await db.guarda('sessions', ...sesiones);
  if (campos.length) await db.guarda('profile', ...campos);
  if (nuevas.length) await rehaceRepaso(new Set(nuevas.map((a) => a.questionId)));
  return nuevas.length + campos.length;
}

async function rehaceRepaso(ids) {
  const porPregunta = {};
  for (const a of await db.todos('answers')) if (ids.has(a.questionId)) (porPregunta[a.questionId] ||= []).push(a);
  const cambios = [];
  for (const [questionId, lista] of Object.entries(porPregunta)) {
    lista.sort((a, b) => ms(a.answeredAt) - ms(b.answeredAt));
    const r = lista.reduce((previo, a) => siguienteRepaso(previo, a.isCorrect, ms(a.answeredAt)), null);
    const mio = await db.lee('srs', questionId);
    if (!mio || lista.length > 1 || (mio.lastReviewedAt || 0) < r.lastReviewedAt) cambios.push({ questionId, ...r });
  }
  if (cambios.length) await db.guarda('srs', ...cambios);
}
