import test from 'node:test';
import assert from 'node:assert/strict';
import * as N from '../js/nucleo.js';

const P = (id, correcta = 'A', bloque = 1) => ({ id, correcta, bloque, opciones: ['A', 'B', 'C', 'D'].map((letra) => ({ letra, texto: `opción ${letra}` })) });

test('cada error resta un tercio y los blancos no restan', () => {
  const ps = [P('1'), P('2'), P('3'), P('4'), P('5')];
  assert.deepEqual(N.corrige(ps, { 1: 'A', 2: 'A', 3: 'B', 4: 'C' }), { aciertos: 2, errores: 2, blancos: 1, directa: 2 - 2 / 3 });
  assert.equal(N.corrige(ps, { 1: 'B', 2: 'B', 3: 'B' }).directa, 0);
});

test('la nota de corte vale 10 y el máximo 20', () => {
  assert.equal(N.transformada(67, 67, 120), 10);
  assert.equal(N.transformada(120, 67, 120), 20);
  assert.equal(N.transformada(33.5, 67, 120), 5);
  assert.equal(N.transformada(-3, 67, 120), 0);
  assert.equal(N.aEscala(15, 30), 60);
});

test('el simulacro respeta el reparto por bloques y no repite', () => {
  const banco = [1, 2, 3, 4].flatMap((b) => Array.from({ length: 80 }, (_, i) => P(`${b}-${i}`, 'A', b)));
  const s = N.selecciona(banco, 120);
  assert.equal(s.length, 120);
  assert.equal(new Set(s.map((p) => p.id)).size, 120);
  for (const [b, r] of Object.entries(N.REPARTO)) assert.ok(Math.abs(s.filter((p) => p.bloque === Number(b)).length - r * 120) <= 2, `bloque ${b}`);
  assert.ok(Math.abs(Object.values(N.REPARTO).reduce((a, b) => a + b) - 1) < 1e-9);
});

test('el simulacro prefiere lo no visto y se completa con bancos pequeños', () => {
  const banco = Array.from({ length: 40 }, (_, i) => P(`p${i}`));
  const vistas = Object.fromEntries(banco.slice(0, 20).map((p) => [p.id, 3]));
  assert.ok(N.selecciona(banco, 20, vistas, Math.random, { 1: 1 }).every((p) => !vistas[p.id]));
  assert.equal(N.selecciona(banco, 30).length, 30);
});

test('barajar no toca opciones que se citan entre sí', () => {
  const p = P('1');
  p.opciones[3].texto = 'Las respuestas A y B son correctas';
  assert.equal(N.barajaOpciones(p, () => 0), p);
  assert.deepEqual(N.barajaOpciones(P('2')).opciones.map((o) => o.letra).sort(), ['A', 'B', 'C', 'D']);
});

test('repaso espaciado: 1, 3 y creciendo; un fallo vuelve a empezar', () => {
  let r = N.siguienteRepaso(null, true, 0);
  assert.equal(r.intervalDays, 1);
  r = N.siguienteRepaso(r, true, 0);
  assert.equal(r.intervalDays, 3);
  r = N.siguienteRepaso(r, true, 0);
  assert.equal(r.intervalDays, 8);
  r = N.siguienteRepaso(r, false, 0);
  assert.deepEqual([r.intervalDays, r.repetitions, r.easeFactor, r.nextReviewAt], [1, 0, 2.3, N.DIA]);
});

test('racha y fallos', () => {
  const hoy = new Date(2026, 11, 26, 12);
  const el = (d) => new Date(2026, 11, d, 23).toISOString();
  assert.equal(N.racha([{ answeredAt: el(25) }, { answeredAt: el(24) }, { answeredAt: el(22) }], hoy), 2);
  assert.equal(N.racha([{ answeredAt: el(23) }], hoy), 0);
  assert.deepEqual(N.falladas([
    { questionId: 'a', isCorrect: false, answeredAt: el(20) }, { questionId: 'a', isCorrect: true, answeredAt: el(21) },
    { questionId: 'b', isCorrect: true, answeredAt: el(20) }, { questionId: 'b', isCorrect: false, answeredAt: el(21) },
  ]), ['b']);
});

const R = (questionId, dia, isCorrect = true, sessionId = 's') => ({ questionId, isCorrect, sessionId, answeredAt: new Date(2026, 9, dia, 12).toISOString() });

test('mejor racha y semana, también al cambiar la hora', () => {
  // El 25 de octubre de 2026 el día tiene 25 horas.
  assert.equal(N.mejorRacha([24, 25, 26, 28].map((d) => R('a', d))), 3);
  assert.equal(N.mejorRacha([]), 0);
  const s = N.semana([R('a', 26), R('a', 28)], new Date(2026, 9, 28));
  assert.deepEqual(s.map((d) => d.hecho), [true, false, true, false, false, false, false]);
  assert.deepEqual([s[2].hoy, s[3].futuro], [true, true]);
});

test('el nivel exige preguntas distintas y vale la última respuesta', () => {
  const ps = Array.from({ length: 30 }, (_, i) => ({ id: `p${i}`, tema: 1 })).concat({ id: 'x', tema: 2 });
  const n = (rs) => N.niveles(rs, ps)[1].nivel;
  assert.equal(n([]), 0);
  assert.equal(n(Array.from({ length: 40 }, () => R('p0', 1))), 1);
  assert.equal(n(ps.slice(0, 16).map((p) => R(p.id, 1))), 4);
  assert.equal(n([...ps.slice(0, 16).map((p) => R(p.id, 1)), ...ps.slice(0, 5).map((p) => R(p.id, 2, false))]), 3);
  assert.equal(N.niveles([R('x', 1)], ps)[2].nivel, 4);
});

test('solo se celebra lo nuevo', () => {
  const ps = [{ id: 'a', tema: 1 }];
  const rs = Array.from({ length: 50 }, (_, i) => R('a', 5, true, i < 45 ? 'vieja' : 'nueva'));
  const v = N.novedades('nueva', rs, [], ps, 50, new Date(2026, 9, 5));
  assert.equal(v.meta, true);
  assert.deepEqual(v.logros.map((l) => l.id), ['r50']);
  assert.equal(N.novedades('otra', rs, [], ps, 50, new Date(2026, 9, 5)).logros.length, 0);
});

test('el corte solo cuenta en exámenes reales', () => {
  const s = { type: 'examen', parte: 'test', anio: '2026', directa: 67, aciertos: 70, errores: 9 };
  const hecho = (x) => N.logros([], [x], []).find((l) => l.id === 'corte').hecho;
  assert.equal(hecho(s), true);
  assert.equal(hecho({ ...s, directa: 66.9 }), false);
  assert.equal(hecho({ ...s, anio: null }), false);
});

test('un reto viaja en el enlace y rechaza lo manipulado', () => {
  const ids = ['a', 'b', 'c', 'd', 'e'];
  const indice = Object.fromEntries(ids.map((i) => [i, {}]));
  const [, , lista, n] = N.creaReto(ids, 3).split('/');
  assert.deepEqual(N.leeReto(lista, n, indice), { ids, aciertos: 3 });
  for (const [l, k] of [['a.b.c.d.zz', 3], [lista, 9], [lista, 'x'], ['a.b', 1], ['a.b.c.d.constructor', 1], [undefined, undefined]]) assert.equal(N.leeReto(l, k, indice), null);
});
