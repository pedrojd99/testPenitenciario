// Tutor: panel de conversación contra /api/tutor. Solo aparece si el
// despliegue tiene token configurado (js/config.js).
import { CONFIG } from './config.js';
import { banco } from './banco.js';
import { h, rico, $ } from './base.js';
import * as db from './db.js';
import { claveDia, porClave } from './nucleo.js';

const CUOTA = 'iiapp_tutor_quota';
const mensajes = [];
let pregunta = null;
let ocupado = false;

export const tutorActivo = () => Boolean(CONFIG.appToken);

function quedan() {
  let q = null;
  try { q = JSON.parse(localStorage.getItem(CUOTA)); } catch { /* dato ilegible: se reinicia */ }
  const usadas = q?.day === claveDia(new Date()) ? q.used : 0;
  return Math.max(0, CONFIG.tutorDailyLimit - usadas);
}
const gasta = () => localStorage.setItem(CUOTA, JSON.stringify({ day: claveDia(new Date()), used: CONFIG.tutorDailyLimit - quedan() + 1 }));

const ERRORES = {
  rate_limited: 'Has hecho muchas consultas seguidas. Espera unos minutos.',
  refused: 'El tutor no puede responder a eso. Prueba a plantearlo de otra forma.',
  sin_cuota: 'Has usado las consultas de hoy. Mañana tendrás más.',
};

function pinta(parcial) {
  const lista = parcial === undefined ? mensajes : [...mensajes, { role: 'assistant', content: parcial || 'Buscando en la ley…' }];
  $('#tutor-charla').innerHTML = h`${lista.length ? '' : h`<p class="suave">Pregunta por un artículo, un plazo o una duda del programa. El tutor responde con los textos del BOE y cita de dónde lo saca. Puede equivocarse: comprueba la cita.</p>`}
    ${lista.map((m) => (m.error ? h`<p class="nota-aviso">${m.error}</p>` : h`<div class="mensaje ${m.role === 'user' ? 'mio' : ''}">${rico(m.content)}</div>`))}`;
  $('#tutor-cuota').textContent = `Quedan ${quedan()} consultas hoy`;
  $('#tutor-charla').scrollTop = 1e6;
}

export function abreTutor(p, dada) {
  pregunta = p ? { id: p.id, dada } : null;
  $('#tutor').hidden = false;
  pinta();
  const c = $('#tutor-texto');
  if (p) c.value = dada === p.correcta ? 'Explícame por qué es correcta.' : 'Explícame por qué mi respuesta no es correcta.';
  c.focus();
}

export function cierraTutor() {
  $('#tutor').hidden = true;
  $('#abre-tutor').focus();
}

export async function consulta(texto) {
  if (ocupado || !texto.trim()) return;
  if (!quedan()) { mensajes.push({ error: ERRORES.sin_cuota }); pinta(); return; }
  ocupado = true;
  mensajes.push({ role: 'user', content: texto.trim() });
  let acumulado = '';
  pinta('');
  try {
    const temas = porClave(await db.todos('answers'), banco.indice, 'tema');
    await sse('/api/tutor', {
      messages: mensajes.filter((m) => m.role).slice(-9).map(({ role, content }) => ({ role, content })),
      context: {
        question: pregunta,
        weakTopics: Object.entries(temas).filter(([, s]) => s.total >= 5 && s.aciertos / s.total < 0.6).map(([n]) => Number(n)).slice(0, 5),
      },
    }, {
      token: (t) => { acumulado += t; pinta(acumulado); },
      error: (e) => { throw new Error(e.error); },
    });
    if (!acumulado) throw new Error('vacio');
    mensajes.push({ role: 'assistant', content: acumulado });
    gasta();
  } catch (e) {
    mensajes.pop();
    mensajes.push({ error: ERRORES[e.message] || 'No hemos podido conectar con el tutor. Inténtalo de nuevo en un momento.' });
    $('#tutor-texto').value = texto;
  }
  ocupado = false;
  pinta();
}

async function sse(ruta, cuerpo, maneja) {
  const r = await fetch(CONFIG.apiBase + ruta, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-App-Token': CONFIG.appToken },
    body: JSON.stringify(cuerpo),
  });
  if (!r.ok || !r.body) throw new Error((await r.json().catch(() => ({}))).error || 'red');
  const lector = r.body.pipeThrough(new TextDecoderStream()).getReader();
  let resto = '';
  for (;;) {
    const { done, value } = await lector.read();
    if (done) return;
    const trozos = (resto + value).split('\n\n');
    resto = trozos.pop();
    for (const t of trozos) {
      const evento = /^event: (.+)$/m.exec(t)?.[1];
      const datos = /^data: (.+)$/m.exec(t)?.[1];
      if (evento && datos) maneja[evento]?.(JSON.parse(datos));
    }
  }
}
