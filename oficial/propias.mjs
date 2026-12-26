// Revisa las preguntas de oficial/nuevas/*.json y las integra en data/propias.json.
// Uso: node oficial/propias.mjs [--revisa archivo.json]
import fs from 'node:fs';
import { createHash } from 'node:crypto';

const RAIZ = new URL('../', import.meta.url);
const lee = (f) => JSON.parse(fs.readFileSync(new URL(f, RAIZ), 'utf8'));
const { temas, bloques } = lee('data/temas.json');
const leyes = {};
const ley = (s) => (leyes[s] ??= fs.existsSync(new URL(`data/leyes/${s}.json`, RAIZ)) ? lee(`data/leyes/${s}.json`) : null);
const plano = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9ñ]+/g, ' ').trim();
const bolsa = (s) => new Set(plano(s).split(' ').filter((w) => w.length > 3));
const parecido = (a, b) => { const c = [...a].filter((w) => b.has(w)).length; return c / (a.size + b.size - c || 1); };
const enRango = (n, r) => r === '*' || r.split(',').some((t) => { const [a, b = a] = t.split('-').map(Number); const v = parseInt(n, 10); return v >= a && v <= b; });

const viejas = [
  ...lee('data/propias.json').filter((p) => !p.id.startsWith('p-')),
  ...lee('data/oficial/indice.json').flatMap((e) => { const x = lee(`data/oficial/${e.anio}.json`); return [...x.test, ...x.supuestos.flatMap((s) => s.preguntas)]; }),
].map((p) => ({ id: p.id, art: `${p.ley}/${p.art}`, b: bolsa(`${p.enunciado} ${p.opciones.find((o) => o.letra === p.correcta).texto}`) }));

export function revisa(q) {
  const mal = [];
  const t = temas[q.tema];
  if (!t) return ['tema inexistente'];
  let fuente = '';
  if (q.ley) {
    const a = ley(q.ley)?.arts.find((x) => String(x.n) === String(q.art));
    if (!a) return [`no existe ${q.ley} ${q.art}`];
    if (!t.leyes.some(([s, r]) => s === q.ley && enRango(q.art, r))) mal.push(`${q.ley} ${q.art} no pertenece al tema ${q.tema}`);
    fuente = `${a.t} ${a.x}`;
  } else {
    const f = new URL(`oficial/apuntes/${String(q.tema).padStart(2, '0')}.md`, RAIZ);
    if (!fs.existsSync(f)) return ['falta ley y art'];
    fuente = fs.readFileSync(f, 'utf8');
  }
  if (!q.prueba || q.prueba.length < 20 || q.prueba.length > 400) mal.push('prueba: longitud');
  else if (!plano(fuente).includes(plano(q.prueba))) mal.push('prueba: no es literal');
  if (q.opciones?.length !== 4) return [...mal, 'no hay 4 opciones'];
  if (new Set(q.opciones.map((o) => plano(o.texto))).size !== 4) mal.push('opciones repetidas');
  if (q.opciones.some((o) => /(todas|ninguna) (de )?(las|los) (anteriores|demas|respuestas)|son correctas/i.test(plano(o.texto)))) mal.push('opción comodín');
  if (q.opciones.slice(1).some((o) => !(o.fallo?.length > 25))) mal.push('distractor sin explicar');
  if (!(q.enunciado?.length > 25) || !(q.explicacion?.length > 40)) mal.push('enunciado o explicación cortos');
  if (/\b(opci[oó]n|respuesta|letra) [A-D]\b/.test(`${q.explicacion} ${q.opciones.map((o) => o.fallo).join(' ')}`)) mal.push('cita una letra: las opciones se barajan');
  if (/[—]|\p{Extended_Pictographic}/u.test(JSON.stringify(q))) mal.push('raya larga o emoji');
  const b = bolsa(`${q.enunciado} ${q.opciones[0].texto}`);
  const igual = viejas.find((v) => parecido(b, v.b) > (v.art === `${q.ley}/${q.art}` ? 0.55 : 0.7));
  if (igual) mal.push(`muy parecida a ${igual.id}`);
  viejas.push({ id: q.enunciado.slice(0, 40), art: `${q.ley}/${q.art}`, b });
  return mal;
}

const i = process.argv.indexOf('--revisa');
const carpeta = new URL('oficial/nuevas/', RAIZ);
const archivos = i > 0 ? [process.argv[i + 1]] : fs.readdirSync(carpeta).filter((f) => f.endsWith('.json')).sort().map((f) => new URL(f, carpeta));
const quitar = new Set(fs.existsSync(new URL('descartadas.txt', carpeta)) ? fs.readFileSync(new URL('descartadas.txt', carpeta), 'utf8').split(/\s+/).filter(Boolean) : []);
const hash = (s) => createHash('sha256').update(s).digest();
const buenas = [];
let fallos = 0;
let larga = 0;
const porTema = {};
for (const f of archivos) {
  JSON.parse(fs.readFileSync(f, 'utf8')).forEach((q, k) => {
    const mal = revisa(q);
    if (mal.length) { fallos += 1; console.log(`${k + 1}. ${q.enunciado?.slice(0, 70)}\n   ${mal.join('; ')}`); return; }
    porTema[q.tema] = (porTema[q.tema] || 0) + 1;
    if (q.opciones.slice(1).every((o) => o.texto.length < q.opciones[0].texto.length)) larga += 1;
    // El identificador sale del enunciado: el progreso guardado no se descoloca al añadir preguntas.
    const id = `p-${hash(plano(q.enunciado)).toString('hex').slice(0, 8)}`;
    if (!quitar.has(id)) buenas.push({ id, q });
  });
}
console.log(`${buenas.length} válidas, ${fallos} con fallos. La correcta es la más larga en ${larga} (lo normal es una de cada cuatro).`);
console.log('Por tema:', JSON.stringify(porTema));

if (i < 0) {
  if (fallos) process.exit(1);
  const nuevas = buenas.map(({ id, q }) => {
    const o = q.opciones.map((x, k) => ({ ...x, ok: k === 0, h: hash(id + k).toString('hex') })).sort((a, b) => (a.h < b.h ? -1 : 1));
    const opciones = o.map((x, k) => ({ letra: 'ABCD'[k], texto: x.texto }));
    return {
      id, enunciado: q.enunciado, opciones, correcta: 'ABCD'[o.findIndex((x) => x.ok)], tema: q.tema,
      bloque: bloques.find((b) => b.temas.includes(q.tema)).n, explicacion: q.explicacion,
      fallos: Object.fromEntries(o.flatMap((x, k) => (x.ok ? [] : [['ABCD'[k], x.fallo]]))),
      ...(q.ley ? { ley: q.ley, art: String(q.art), cita: true } : {}),
    };
  });
  const todas = [...lee('data/propias.json').filter((p) => !p.id.startsWith('p-')), ...nuevas];
  fs.writeFileSync(new URL('data/propias.json', RAIZ), `[\n${todas.map((p) => JSON.stringify(p)).join(',\n')}\n]\n`);
  console.log(`data/propias.json: ${todas.length} preguntas`);
}
