import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { base, como } from './supabase-local.mjs';
import { filas } from '../js/sincro.js';

const ANA = '00000000-0000-4000-8000-000000000001';
const LUIS = '00000000-0000-4000-8000-000000000002';
let db;
before(async () => {
  db = await base();
  await db.query('insert into auth.users values ($1, $2), ($3, $4)', [ANA, 'ana@ejemplo.es', LUIS, 'luis@ejemplo.es']);
});
after(() => db.close());

const sinc = (uid, cambios = [], desde = 0, epoca = null) => como(db, uid, (t) => t.query('select public.sincroniza($1, $2, $3) as r', [JSON.stringify(cambios), desde, epoca])).then((x) => x.rows[0].r);
const fila = (clave, cambiado = 1000, datos = { clave, cambiado }) => ({ tipo: 'sesion', clave, cambiado, datos });

test('dos dispositivos de una cuenta reciben lo del otro', async () => {
  const movil = await sinc(ANA, [fila('a'), fila('b')]);
  assert.deepEqual([movil.epoca, movil.seq, movil.filas.length], [1, 2, 2]);
  const pc = await sinc(ANA, [fila('c')]);
  assert.deepEqual(pc.filas.map((f) => f.clave), ['a', 'b', 'c']);
  assert.deepEqual((await sinc(ANA, [], movil.seq, 1)).filas.map((f) => f.clave), ['c']);
  assert.equal((await sinc(ANA, [], pc.seq, 1)).filas.length, 0);
});

test('gana el cambio más reciente y lo viejo no pisa', async () => {
  const r = await sinc(ANA, [fila('a', 5000, { v: 'nuevo' })], 3, 1);
  assert.deepEqual(r.filas.map((f) => f.datos), [{ v: 'nuevo' }]);
  await sinc(ANA, [fila('a', 2000, { v: 'viejo' })], r.seq, 1);
  assert.deepEqual((await sinc(ANA, [], 0, 1)).filas.find((f) => f.clave === 'a').datos, { v: 'nuevo' });
  // Un reloj adelantado años no puede bloquear el campo para siempre.
  await sinc(ANA, [fila('reloj', 9e15)], 0, 1);
  assert.ok((await sinc(ANA, [], 0, 1)).filas.find((f) => f.clave === 'reloj').cambiado < Date.now() + 2 * 86400000);
});

test('nadie lee ni escribe lo de otra persona', async () => {
  assert.equal((await sinc(LUIS)).filas.length, 0);
  await assert.rejects(como(db, LUIS, (t) => t.query('select * from public.progreso')), { code: '42501' });
  await assert.rejects(como(db, LUIS, (t) => t.query('update public.cuentas set epoca = 9')), { code: '42501' });
  await assert.rejects(sinc(null), { code: '42501' });
  await assert.rejects(como(db, null, (t) => t.query('select public.borra_cuenta()')), { code: '42501' });
});

test('rechaza lotes enormes y filas desmesuradas', async () => {
  await assert.rejects(sinc(LUIS, Array.from({ length: 201 }, (_, i) => fila(`x${i}`))));
  await assert.rejects(sinc(LUIS, [fila('grande', 1, { x: Array.from({ length: 30000 }, () => Math.random()) })]));
  await assert.rejects(sinc(LUIS, [{ tipo: 'otro', clave: 'x', cambiado: 1, datos: {} }]));
});

test('más de 500 filas llegan por partes, sin huecos', async () => {
  for (let i = 0; i < 4; i += 1) await sinc(LUIS, Array.from({ length: 150 }, (_, j) => fila(`n${i}-${j}`)), 0, 1);
  const uno = await sinc(LUIS, [], 0, 1);
  const dos = await sinc(LUIS, [], uno.seq, 1);
  assert.deepEqual([uno.filas.length, uno.mas, dos.filas.length, dos.mas], [500, true, 100, false]);
  assert.equal(new Set([...uno.filas, ...dos.filas].map((f) => f.clave)).size, 600);
});

test('borrar el progreso obliga a los demás dispositivos a empezar de cero', async () => {
  const e = await como(db, ANA, (t) => t.query('select public.borra_progreso() as e')).then((r) => r.rows[0].e);
  assert.equal(e, 2);
  const viejo = await sinc(ANA, [fila('a', 99999)], 4, 1);
  assert.equal(viejo.reinicia, true);
  assert.equal((await sinc(ANA, [], 0, 2)).filas.length, 0, 'no resucita lo borrado');
  assert.equal((await sinc(LUIS, [], 0, 1)).filas.length, 500, 'lo de otros sigue');
});

test('eliminar la cuenta no deja rastro', async () => {
  await como(db, LUIS, (t) => t.query('select public.borra_cuenta()'));
  for (const t of ['public.progreso', 'public.cuentas']) assert.equal((await db.query(`select count(*)::int n from ${t} where user_id = $1`, [LUIS])).rows[0].n, 0);
  assert.equal((await db.query('select count(*)::int n from auth.users')).rows[0].n, 1);
});

test('las filas agrupan por sesión y dejan fuera lo que no debe viajar', () => {
  const r = filas({
    answers: [{ id: 1, sessionId: 's1', questionId: 'q', given: 'A', correct: 'B', isCorrect: false, answeredAt: '2026-10-01T10:00:00Z' }, { id: 2, sessionId: 's1', questionId: 'r', given: 'A', correct: 'A', isCorrect: true, answeredAt: '2026-10-01T11:00:00Z' }],
    sessions: [{ id: 's1', finishedAt: '2026-10-01T11:00:00Z' }],
    profile: [{ key: 'alias', value: 'Ana', cambiado: 5 }, { key: 'examDate', value: '' }, { key: 'otra', value: 1 }],
  });
  assert.deepEqual(r.map((f) => [f.tipo, f.clave]), [['respuestas', 's1'], ['sesion', 's1'], ['perfil', 'alias']]);
  assert.equal(r[0].cambiado, Date.parse('2026-10-01T11:00:00Z'));
});
