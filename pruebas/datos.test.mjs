import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { CONVOCATORIAS } from '../js/nucleo.js';

const lee = (f) => JSON.parse(fs.readFileSync(new URL(`../data/${f}`, import.meta.url), 'utf8'));
const { temas, bloques } = lee('temas.json');
const claves = JSON.parse(fs.readFileSync(new URL('../oficial/claves.json', import.meta.url), 'utf8'));
const examenes = lee('oficial/indice.json').map((e) => lee(`oficial/${e.anio}.json`));
const preguntas = [...lee('propias.json'), ...examenes.flatMap((e) => [...e.test, ...e.supuestos.flatMap((s) => s.preguntas)])];
const leyes = Object.fromEntries(fs.readdirSync(new URL('../data/leyes', import.meta.url)).map((f) => [f.slice(0, -5), lee(`leyes/${f}`)]));
const articulos = Object.fromEntries(Object.entries(leyes).map(([s, l]) => [s, new Set(l.arts.map((a) => String(a.n)))]));

test('todas las preguntas están bien formadas', () => {
  assert.equal(new Set(preguntas.map((p) => p.id)).size, preguntas.length, 'identificadores repetidos');
  for (const p of preguntas) {
    assert.ok(p.enunciado.length > 10, p.id);
    assert.equal(p.opciones.length, 4, `${p.id}: opciones`);
    assert.ok(p.opciones.every((o) => o.texto.trim()), `${p.id}: opción vacía`);
    assert.ok(p.opciones.some((o) => o.letra === p.correcta), `${p.id}: correcta`);
    assert.ok(temas[p.tema], `${p.id}: tema`);
    assert.ok(bloques[p.bloque - 1].temas.includes(p.tema), `${p.id}: bloque`);
    if (p.ley) assert.ok(articulos[p.ley]?.has(String(p.art)), `${p.id}: ${p.ley} ${p.art} no existe`);
  }
});

test('las preguntas propias nuevas explican cada opción y no delatan la respuesta', () => {
  const nuevas = preguntas.filter((p) => p.id.startsWith('p-'));
  assert.ok(nuevas.length > 300);
  for (const p of nuevas) {
    const otras = p.opciones.filter((o) => o.letra !== p.correcta);
    assert.deepEqual(Object.keys(p.fallos).sort(), otras.map((o) => o.letra), p.id);
    assert.ok(p.explicacion.length > 40, p.id);
  }
  for (const l of 'ABCD') assert.ok(nuevas.filter((p) => p.correcta === l).length / nuevas.length > 0.18, `pocas ${l}`);
  assert.ok(nuevas.filter((p) => p.opciones.every((o) => o.letra === p.correcta || o.texto.length < p.opciones.find((x) => x.letra === p.correcta).texto.length)).length / nuevas.length < 0.3);
});

test('los rangos del programa apuntan a artículos que existen', () => {
  for (const t of Object.values(temas)) {
    for (const [s, r] of t.leyes.filter((l) => l[1] !== '*')) {
      for (const extremo of r.split(/[,-]/)) assert.ok(articulos[s].has(extremo), `tema ${t.n}: ${s} ${extremo}`);
    }
  }
});

test('la respuesta coincide con la plantilla oficial', () => {
  for (const e of examenes) {
    for (const p of e.test) assert.equal(p.correcta, claves[e.anio].t[p.n], p.id);
    for (const s of e.supuestos) for (const p of s.preguntas) assert.equal(p.correcta, claves[e.anio].s[s.n][p.n - 1], p.id);
  }
});

test('las convocatorias completas tienen 120 preguntas y 8 supuestos de 5', () => {
  for (const e of examenes.filter((x) => x.completo)) {
    assert.equal(e.test.filter((p) => !p.reserva).length, 120, e.anio);
    assert.deepEqual(e.supuestos.map((s) => s.preguntas.length), Array(8).fill(5), e.anio);
    assert.ok(CONVOCATORIAS.some((c) => c.anio === e.anio && !c.antiguo));
  }
});

test('los 50 temas tienen ley o apuntes', () => {
  const apuntes = lee('apuntes.json');
  assert.equal(Object.keys(temas).length, 50);
  for (const t of Object.values(temas)) {
    assert.ok(t.leyes.length || apuntes[t.n], `tema ${t.n}`);
    for (const [s] of t.leyes) assert.ok(leyes[s], `tema ${t.n}: falta ${s}`);
  }
});

test('ninguna ley tiene artículos vacíos o repetidos', () => {
  for (const [s, l] of Object.entries(leyes)) {
    assert.match(l.id, /^BOE-A-\d{4}-\d+$/);
    assert.equal(articulos[s].size, l.arts.length, `${s}: artículos repetidos`);
    for (const a of l.arts) assert.ok(a.x.trim(), `${s} ${a.n} vacío`);
  }
});
