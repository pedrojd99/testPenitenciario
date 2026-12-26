// Sesión de preguntas en curso: práctica con corrección inmediata o examen
// cronometrado. Se guarda tras cada cambio para poder retomarla.
import { banco } from './banco.js';
import * as db from './db.js';
import { barajaOpciones, corrige, siguienteRepaso } from './nucleo.js';

export let actual = null;

export async function recupera() {
  const g = (await db.lee('cache', 'enCurso'))?.value;
  actual = g && g.ids?.length && g.ids.every((id) => banco.indice[id]) ? g : null;
  return actual;
}

const guarda = () => db.guarda('cache', { key: 'enCurso', value: actual });

export async function empieza({ tipo, titulo, preguntas, minutos = 0, anio = null, parte = null, rival = null }) {
  actual = {
    id: `s-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    tipo, titulo, minutos, anio, parte, rival,
    ids: preguntas.map((p) => p.id),
    orden: {},
    respuestas: {},
    marcadas: [],
    i: 0,
    segundos: 0,
    empezada: new Date().toISOString(),
  };
  if (tipo === 'practica') {
    for (const p of preguntas) if (p.anio) actual.orden[p.id] = barajaOpciones(p).opciones.map((o) => o.letra);
  }
  await guarda();
}

export function pregunta(i = actual.i) {
  const p = banco.indice[actual.ids[i]];
  const orden = actual.orden[p.id];
  return orden ? { ...p, opciones: orden.map((l) => p.opciones.find((o) => o.letra === l)) } : p;
}

export const respondida = (id) => actual.respuestas[id];

export async function responde(letra) {
  const p = pregunta();
  if (actual.tipo === 'practica') {
    if (actual.respuestas[p.id]) return;
    actual.respuestas[p.id] = letra;
    await anota(p, letra);
  } else if (actual.respuestas[p.id] === letra) {
    delete actual.respuestas[p.id];
  } else {
    actual.respuestas[p.id] = letra;
  }
  await guarda();
}

async function anota(p, letra) {
  const isCorrect = letra === p.correcta;
  const ahora = Date.now();
  await db.guarda('answers', {
    sessionId: actual.id, questionId: p.id, given: letra, correct: p.correcta, isCorrect, answeredAt: new Date(ahora).toISOString(),
  });
  const previo = await db.lee('srs', p.id);
  await db.guarda('srs', { questionId: p.id, ...siguienteRepaso(previo, isCorrect, ahora) });
}

export async function mueve(i) {
  actual.i = Math.max(0, Math.min(actual.ids.length - 1, i));
  await guarda();
}

export async function marca() {
  const id = actual.ids[actual.i];
  actual.marcadas = actual.marcadas.includes(id) ? actual.marcadas.filter((x) => x !== id) : [...actual.marcadas, id];
  await guarda();
}

export async function tic(seg) {
  actual.segundos += seg;
  if (Math.round(actual.segundos) % 10 === 0) await guarda();
}

// Aciertos seguidos hasta la última pregunta contestada (solo en práctica).
export function seguidas() {
  let n = 0;
  for (let i = actual.ids.length - 1; i >= 0; i -= 1) {
    const id = actual.ids[i];
    const dada = actual.respuestas[id];
    if (!dada) continue;
    if (dada !== banco.indice[id].correcta) break;
    n += 1;
  }
  return n;
}

export const restante = () => actual.minutos * 60 - actual.segundos;

export async function abandona() {
  actual = null;
  await db.quita('cache', 'enCurso');
}

export async function termina() {
  const s = actual;
  // En práctica cuentan solo las respondidas; en examen, todas.
  const ids = s.tipo === 'practica' ? s.ids.filter((id) => s.respuestas[id]) : s.ids;
  const preguntas = ids.map((id) => banco.indice[id]);
  if (s.tipo === 'examen') for (const p of preguntas) if (s.respuestas[p.id]) await anota(p, s.respuestas[p.id]);
  const nota = corrige(preguntas, s.respuestas);
  const sesion = {
    id: s.id, type: s.tipo, titulo: s.titulo, anio: s.anio, parte: s.parte, rival: s.rival ?? null, ids, respuestas: s.respuestas, orden: s.orden,
    startedAt: s.empezada, finishedAt: new Date().toISOString(), segundos: Math.round(s.segundos), minutos: s.minutos,
    total: ids.length, ...nota,
  };
  if (ids.length) await db.guarda('sessions', sesion);
  await abandona();
  return ids.length ? sesion : null;
}
