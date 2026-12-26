// Muestra artículos: node oficial/nuevas/ver.mjs RP 63 72   (del 63 al 72) · node oficial/nuevas/ver.mjs tema 33 (preguntas que ya existen)
import fs from 'node:fs';
const lee = (f) => JSON.parse(fs.readFileSync(new URL(`../../data/${f}`, import.meta.url), 'utf8'));
const [, , s, a, b = a] = process.argv;
if (s === 'tema') {
  const todas = [...lee('propias.json'), ...lee('oficial/indice.json').flatMap((e) => { const x = lee(`oficial/${e.anio}.json`); return [...x.test, ...x.supuestos.flatMap((c) => c.preguntas)]; })];
  for (const p of todas.filter((x) => x.tema === Number(a))) console.log(`- [${p.ley || ''} ${p.art || ''}] ${p.enunciado.slice(0, 160)} => ${p.opciones.find((o) => o.letra === p.correcta).texto.slice(0, 120)}`);
} else for (const x of lee(`leyes/${s}.json`).arts) { const n = parseInt(x.n, 10); if (n >= Number(a) && n <= Number(b)) console.log(`## ${s} ${x.n}: ${x.t}\n${x.x}\n`); }
