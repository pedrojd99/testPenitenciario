// POST /api/tutor: respuesta en streaming (SSE) basada en los artículos que
// recupera api/_recupera.js. Eventos: token, done, error.
import Anthropic from '@anthropic-ai/sdk';
import fs from 'node:fs';
import path from 'node:path';
import { recupera, pregunta, nombreLey } from './_recupera.js';

const MAX_ARTICULO = 3500;
const VENTANA_MS = 10 * 60 * 1000;
const MAX_VENTANA = 20;
const golpes = new Map();

let sistema = null;
function prompt() {
  sistema ||= fs.readFileSync(path.join(process.cwd(), 'prompts', 'tutor-system-v2.md'), 'utf8').match(/```\r?\n([\s\S]*?)```/)[1].trim();
  return sistema;
}

// Freno por instancia: en serverless no es un límite estricto. Para uno real,
// Vercel Firewall.
function excede(req) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();
  const ahora = Date.now();
  for (const [k, v] of golpes) if (ahora - v[v.length - 1] > VENTANA_MS) golpes.delete(k);
  const v = (golpes.get(ip) || []).filter((t) => ahora - t < VENTANA_MS);
  golpes.set(ip, [...v, ahora]);
  return v.length >= MAX_VENTANA;
}

export function limpiaMensajes(lista) {
  const m = (Array.isArray(lista) ? lista : [])
    .filter((x) => (x?.role === 'user' || x?.role === 'assistant') && typeof x.content === 'string' && x.content.trim())
    .slice(-9)
    .map((x) => ({ role: x.role, content: x.content.slice(0, x.role === 'user' ? 600 : 3000) }));
  while (m[0]?.role === 'assistant') m.shift();
  return m.at(-1)?.role === 'user' ? m : null;
}

export function material(mensajes, contexto) {
  const consulta = mensajes.filter((m) => m.role === 'user').slice(-2).map((m) => m.content).join(' ');
  // Del navegador solo se aceptan el identificador y la letra: el texto de la
  // pregunta sale siempre de nuestro banco.
  const q = pregunta(String(contexto?.question?.id || ''));
  const dada = q?.opciones.find((o) => o.letra === contexto.question.dada);
  const partes = recupera(consulta, q).map((d) => `<${d.apunte ? 'apunte' : 'articulo'} ref="${d.apunte ? d.sigla : `${d.sigla} art. ${d.n}`}" norma="${nombreLey(d.sigla)}">\n${d.titulo}\n${d.texto.slice(0, MAX_ARTICULO)}${d.texto.length > MAX_ARTICULO ? '\n[continúa]' : ''}\n</${d.apunte ? 'apunte' : 'articulo'}>`);
  if (q && dada) {
    partes.push(`<pregunta_respondida origen="${q.origen || 'propia'}">
${q.caso ? `${q.caso}\n` : ''}${q.enunciado}
${q.opciones.map((o) => `${o.letra}) ${o.texto}`).join('\n')}
Solución oficial: ${q.opciones.find((o) => o.letra === q.correcta).texto}
Respuesta de la persona: ${dada.texto}
${q.cambio ? 'El artículo relacionado se modificó después de aquel examen.' : ''}
</pregunta_respondida>`);
  }
  const flojos = (Array.isArray(contexto?.weakTopics) ? contexto.weakTopics : []).filter((n) => Number.isInteger(n) && n > 0 && n <= 50).slice(0, 5);
  if (flojos.length) partes.push(`<temas_flojos>${flojos.join(', ')}</temas_flojos>`);
  return partes.join('\n\n');
}

function falla(res, estado, error) {
  res.statusCode = estado;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ error }));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return falla(res, 405, 'method_not_allowed');
  if (!process.env.APP_TOKEN || !process.env.ANTHROPIC_API_KEY) return falla(res, 503, 'service_disabled');
  if (req.headers['x-app-token'] !== process.env.APP_TOKEN) return falla(res, 401, 'unauthorized');
  if (excede(req)) return falla(res, 429, 'rate_limited');

  let cuerpo = req.body;
  if (typeof cuerpo === 'string') {
    try { cuerpo = JSON.parse(cuerpo); } catch { return falla(res, 400, 'bad_json'); }
  }
  const mensajes = limpiaMensajes(cuerpo?.messages);
  if (!mensajes) return falla(res, 400, 'missing_messages');

  const ultimo = mensajes.at(-1);
  ultimo.content = `<material>\n${material(mensajes, cuerpo.context)}\n</material>\n\nConsulta: ${ultimo.content}`;

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();
  const envia = (evento, datos) => res.write(`event: ${evento}\ndata: ${JSON.stringify(datos)}\n\n`);

  const cliente = new Anthropic({ maxRetries: 1, timeout: 55_000 });
  const stream = cliente.beta.messages.stream({
    model: process.env.TUTOR_MODEL || 'claude-opus-5-6',
    max_tokens: 6000,
    output_config: { effort: 'low' },
    // Si el modelo declina una consulta legítima (el Código Penal describe
    // delitos), la API la reintenta con otro modelo en la misma llamada.
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    system: [{ type: 'text', text: prompt(), cache_control: { type: 'ephemeral' } }],
    messages: mensajes,
  });
  res.on?.('close', () => { if (!res.writableEnded) stream.abort(); });

  try {
    for await (const e of stream) {
      if (e.type === 'content_block_delta' && e.delta.type === 'text_delta') envia('token', e.delta.text);
    }
    const final = await stream.finalMessage();
    if (final.stop_reason === 'refusal') envia('error', { error: 'refused' });
    else envia('done', { stop: final.stop_reason });
  } catch (e) {
    if (e instanceof Anthropic.APIUserAbortError) return undefined;
    console.error('[tutor]', e instanceof Anthropic.APIError ? `${e.status} ${e.name}` : e);
    envia('error', { error: e instanceof Anthropic.RateLimitError ? 'rate_limited' : 'internal_error' });
  }
  return res.end();
}
