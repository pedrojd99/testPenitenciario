import test from 'node:test';
import assert from 'node:assert/strict';
import { recupera } from '../api/_recupera.js';

const refs = (c, q, n) => recupera(c, q, n).map((d) => `${d.sigla} ${d.n}`);

// Consultas reales con el artículo que las resuelve.
const CASOS = [
  ['¿Quién autoriza el uso de medios coercitivos?', ['RP 72', 'LOGP 45']],
  ['¿Cuánto dura como máximo el aislamiento en celda?', ['LOGP 42', 'LOGP 43', 'RP 254', 'RP 236']],
  ['requisitos para los permisos ordinarios de salida', ['RP 154', 'LOGP 47']],
  ['¿Qué dice el artículo 25.2 de la Constitución?', ['CE 25']],
  ['art. 100 del RP', ['RP 100']],
  ['plazo para interponer el recurso de alzada', ['LPAC 122', 'LPAC 121']],
  ['¿Cuándo se puede conceder la libertad condicional?', ['CP 90', 'RP 192']],
  ['pena de prisión permanente revisable revisión', ['CP 92']],
  ['faltas disciplinarias muy graves de los funcionarios', ['TREBEP 95', 'RDDIS 6']],
  ['habeas corpus quién puede solicitarlo', ['LOHC 3']],
  ['cacheo con desnudo integral', ['RP 68']],
  ['comunicaciones intimas y familiares duración', ['RP 45']],
  ['intervención de las comunicaciones con el abogado', ['LOGP 51', 'RP 48']],
  ['curva en U de Wheeler', ['Tema 49 Prisionización']],
  ['diferencia entre refuerzo negativo y castigo', ['Tema 48 Condicionamiento operante (Skinner)']],
  ['mayoría cualificada en el Consejo de la Unión', ['Tema 5 Consejo (art. 16 TUE)']],
];

test('encuentra el artículo que resuelve cada consulta', () => {
  const mal = CASOS.filter(([c, esperados]) => !refs(c).some((r) => esperados.includes(r))).map(([c]) => `${c} -> ${refs(c).join(', ')}`);
  assert.deepEqual(mal, []);
});

test('la pregunta respondida trae su artículo aunque la consulta sea vaga', () => {
  const q = { enunciado: 'La duración mínima de la pena de prisión es de:', opciones: [{ letra: 'B', texto: '3 meses' }], correcta: 'B', ley: 'CP', art: '36' };
  assert.equal(refs('Explícame por qué mi respuesta no es correcta.', q)[0], 'CP 36');
});

// Servidor que imita la API: comprueba la petición y el streaming sin gastar.
async function conApi(motivo, prueba) {
  let peticion;
  const { default: http } = await import('node:http');
  const srv = http.createServer((req, res) => {
    let b = '';
    req.on('data', (d) => { b += d; }).on('end', () => {
      peticion = { ...JSON.parse(b), beta: req.headers['anthropic-beta'] };
      const ev = (type, d) => res.write(`event: ${type}\ndata: ${JSON.stringify({ type, ...d })}\n\n`);
      res.writeHead(200, { 'Content-Type': 'text/event-stream' });
      ev('message_start', { message: { id: 'm', type: 'message', role: 'assistant', model: 'x', content: [], stop_reason: null, usage: { input_tokens: 1, output_tokens: 0 } } });
      ev('content_block_start', { index: 0, content_block: { type: 'text', text: '' } });
      ev('content_block_delta', { index: 0, delta: { type: 'text_delta', text: 'El Director (RP art. 72.3).' } });
      ev('content_block_stop', { index: 0 });
      ev('message_delta', { delta: { stop_reason: motivo }, usage: { output_tokens: 5 } });
      ev('message_stop', {});
      res.end();
    });
  });
  await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
  Object.assign(process.env, { APP_TOKEN: 't', ANTHROPIC_API_KEY: 'prueba', ANTHROPIC_BASE_URL: `http://127.0.0.1:${srv.address().port}` });
  const { default: handler } = await import('../api/tutor.js');
  const res = { b: '', setHeader() {}, write(x) { this.b += x; }, end(x) { this.b += x || ''; this.writableEnded = true; } };
  await handler({ method: 'POST', headers: { 'x-app-token': 't' }, socket: {}, body: { messages: [{ role: 'user', content: '¿Quién autoriza los medios coercitivos?' }], context: { question: { id: 'o26-t-002', dada: 'A' } } } }, res);
  srv.close();
  prueba(peticion, res);
}

test('el tutor pide con los parámetros vigentes y retransmite la respuesta', () => conApi('end_turn', (p, res) => {
  assert.equal(p.model, 'claude-opus-5-6');
  assert.equal(p.temperature, undefined);
  assert.equal(p.fallbacks, 'default');
  assert.match(p.beta, /server-side-fallback/);
  assert.match(p.system[0].text, /^<role>/);
  assert.match(p.messages.at(-1).content, /ref="RP art\. 72"[\s\S]*<pregunta_respondida[\s\S]*Consulta: ¿Quién/);
  assert.match(res.b, /event: token\ndata: "El Director \(RP art\. 72\.3\)\."\n\nevent: done/);
}));

test('una negativa del modelo llega como error, no como respuesta', () => conApi('refusal', (p, res) => {
  assert.match(res.b, /event: error\ndata: \{"error":"refused"\}/);
}));
