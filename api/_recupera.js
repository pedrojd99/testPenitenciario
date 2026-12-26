// Busca en las leyes del programa los artículos que responden a una consulta.
import fs from 'node:fs';
import path from 'node:path';

const DATOS = path.join(process.cwd(), 'data');
const lee = (f) => JSON.parse(fs.readFileSync(path.join(DATOS, f), 'utf8'));

const VACIAS = new Set('para como cual cuales donde cuando quien quienes esta este esto estos estas sobre entre desde hasta segun conforme articulo articulos ley leyes reglamento pregunta respuesta correcta incorrecta explicame puede pueden debe deben sera sido sus los las del por que con una uno unos unas mas'.split(' '));
// Nombres con los que se cita cada norma en una consulta.
const ALIAS = {
  LOGP: /\blogp\b|general penitenciaria/, RP: /\brp\b|reglamento penitenciario/, CP: /\bcp\b|codigo penal/, CE: /\bce\b|constitucion/,
  LECRIM: /\blecrim\b|enjuiciamiento criminal/, TREBEP: /\btrebep\b|\bebep\b|empleado publico/, LPAC: /\blpac(?:ap)?\b|39\/2015|procedimiento administrativo comun/,
  LRJSP: /\blrjsp\b|40\/2015|regimen juridico del sector/, LCSP: /\blcsp\b|9\/2017|contratos del sector/, LOPJ: /\blopj\b|poder judicial/,
};

export const simple = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const raices = (s) => (simple(s).match(/[a-z]{4,}|\d+/g) || []).filter((w) => !VACIAS.has(w)).map((w) => w.slice(0, 7));

let indice = null;

function construye() {
  const docs = [];
  const df = new Map();
  const mete = (d, texto) => {
    const tf = new Map();
    const t = raices(texto);
    for (const w of t) tf.set(w, (tf.get(w) || 0) + 1);
    for (const w of tf.keys()) df.set(w, (df.get(w) || 0) + 1);
    docs.push({ ...d, tf, largo: t.length });
  };
  const leyes = {};
  for (const f of fs.readdirSync(path.join(DATOS, 'leyes'))) {
    const l = lee(`leyes/${f}`);
    leyes[l.sigla] = l;
    // El título pesa más: suele nombrar la materia del artículo.
    for (const a of l.arts) mete({ sigla: l.sigla, n: String(a.n), titulo: a.t, texto: a.x }, `${a.t} ${a.t} ${a.h || ''} ${a.x}`);
  }
  const apuntes = lee('apuntes.json');
  for (const [tema, partes] of Object.entries(apuntes)) {
    for (const p of partes) mete({ apunte: true, sigla: `Tema ${tema}`, n: p.t, titulo: p.t, texto: p.x }, `${p.t} ${p.t} ${p.x}`);
  }
  const preguntas = {};
  for (const p of lee('propias.json')) preguntas[p.id] = p;
  for (const { anio } of lee('oficial/indice.json')) {
    const e = lee(`oficial/${anio}.json`);
    for (const p of e.test) preguntas[p.id] = { ...p, origen: e.nombre };
    for (const s of e.supuestos) for (const p of s.preguntas) preguntas[p.id] = { ...p, caso: s.caso, origen: e.nombre };
  }
  // Lo que más ha preguntado el tribunal es también lo que más se consulta.
  const caidas = {};
  for (const p of Object.values(preguntas)) if (p.ley) caidas[`${p.ley} ${p.art}`] = (caidas[`${p.ley} ${p.art}`] || 0) + 1;
  for (const d of docs) d.previo = 1 + 0.2 * Math.log(1 + (caidas[`${d.sigla} ${d.n}`] || 0));
  const medio = docs.reduce((s, d) => s + d.largo, 0) / docs.length;
  return { docs, df, medio, preguntas, leyes };
}

const carga = () => (indice ||= construye());
export const pregunta = (id) => carga().preguntas[id] || null;
export const nombreLey = (sigla) => carga().leyes[sigla]?.corto || 'Apuntes de IIAPP';

// Artículos nombrados en la consulta: «art. 72 del RP», «artículo 25.2 CE».
function citados(texto) {
  const t = simple(texto);
  const siglas = Object.keys(ALIAS).filter((s) => ALIAS[s].test(t));
  const numeros = [...t.matchAll(/\bart(?:iculo|s|\.)?\s*(\d+)(?:\.\d+)?(\s(?:bis|ter|quater))?/g)].map((m) => `${m[1]}${m[2] || ''}`.trim());
  return { siglas, numeros };
}

export function recupera(consulta, q = null, n = 8) {
  const { docs, df, medio } = carga();
  const { siglas, numeros } = citados(consulta);
  const palabras = new Map();
  for (const w of raices(consulta)) palabras.set(w, 1);
  if (q) for (const w of raices(`${q.enunciado} ${q.opciones.find((o) => o.letra === q.correcta)?.texto || ''}`)) if (!palabras.has(w)) palabras.set(w, 0.5);

  const puntos = docs.map((d) => {
    let s = 0;
    for (const [w, peso] of palabras) {
      const f = d.tf.get(w);
      if (f) s += peso * Math.log(1 + (docs.length - df.get(w) + 0.5) / (df.get(w) + 0.5)) * ((f * 2.2) / (f + 1.2 * (0.35 + 0.65 * (d.largo / medio))));
    }
    s *= d.previo;
    if (s && siglas.includes(d.sigla)) s *= 1.6;
    if (s && !siglas.length && (d.sigla === 'RP' || d.sigla === 'LOGP')) s *= 1.15;
    if (numeros.includes(d.n) && (siglas.length ? siglas.includes(d.sigla) : d.sigla === 'RP' || d.sigla === 'LOGP')) s += 1000;
    if (q?.ley === d.sigla && String(q.art) === d.n) s += 500;
    return { d, s };
  });
  return puntos.filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, n).map((x) => x.d);
}
