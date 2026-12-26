// Carga del banco de preguntas, el programa y las leyes.

const json = async (ruta) => {
  const r = await fetch(ruta);
  if (!r.ok) throw new Error(`No se pudo cargar ${ruta}`);
  return r.json();
};

export const banco = { examenes: [], preguntas: [], indice: {}, temas: {}, bloques: [], apuntes: {} };

let carga = null;
export function cargaBanco() {
  carga ||= (async () => {
    const [indice, propias, programa, apuntes] = await Promise.all([
      json('/data/oficial/indice.json'), json('/data/propias.json'), json('/data/temas.json'), json('/data/apuntes.json'),
    ]);
    const examenes = await Promise.all(indice.map((e) => json(`/data/oficial/${e.anio}.json`)));
    Object.assign(banco, { temas: programa.temas, bloques: programa.bloques, apuntes });
    for (const b of programa.bloques) for (const n of b.temas) programa.temas[n].bloque = b.n;
    for (const e of examenes) {
      for (const p of e.test) Object.assign(p, { anio: e.anio, parte: 'test' });
      for (const s of e.supuestos) for (const p of s.preguntas) Object.assign(p, { anio: e.anio, parte: 'supuestos', caso: s.caso, casoN: s.n });
    }
    banco.examenes = examenes.reverse();
    banco.preguntas = [
      ...banco.examenes.flatMap((e) => [...e.test, ...e.supuestos.flatMap((s) => s.preguntas)]),
      ...propias,
    ];
    banco.indice = Object.fromEntries(banco.preguntas.map((p) => [p.id, p]));
  })().catch((e) => { carga = null; throw e; });
  return carga;
}

export const esOficial = (p) => Boolean(p.anio);
export const examen = (anio) => banco.examenes.find((e) => e.anio === String(anio));

// Para practicar se dejan fuera las que citan un artículo reformado después
// del examen: su respuesta oficial puede no ser válida hoy.
export const vigentes = () => banco.preguntas.filter((p) => !p.cambio);

export function origen(p) {
  if (!esOficial(p)) return 'Pregunta propia';
  const e = examen(p.anio);
  return p.parte === 'test' ? `${e.nombre}, pregunta ${p.n}` : `${e.nombre}, supuesto ${p.casoN}, pregunta ${p.n}`;
}

// ---------- Leyes ----------

const leyes = {};
export function ley(sigla) {
  leyes[sigla] ||= json(`/data/leyes/${sigla}.json`).catch((e) => { delete leyes[sigla]; throw e; });
  return leyes[sigla];
}

export async function articulo(sigla, n) {
  const l = await ley(sigla);
  const i = l.arts.findIndex((a) => String(a.n) === String(n));
  return i < 0 ? null : { ley: l, art: l.arts[i], previo: l.arts[i - 1], siguiente: l.arts[i + 1] };
}

export function enRango(n, rango) {
  if (rango === '*') return true;
  const v = parseInt(n, 10);
  return rango.split(',').some((t) => {
    const [a, b = a] = t.split('-').map(Number);
    return v >= a && v <= b;
  });
}

const sinTildes = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export const palabras = (s) => new Set((sinTildes(s).match(/[a-z]{4,}|\d+/g) || []).map((w) => w.slice(0, 7)));

// El párrafo del artículo que mejor responde a la pregunta.
export function parrafoClave(art, p) {
  const sol = p.opciones.find((o) => o.letra === p.correcta)?.texto || '';
  const fuerte = palabras(sol);
  const debil = palabras(p.enunciado);
  const trozos = art.x.split('\n').filter((t) => t.trim());
  let mejor = trozos[0] || '';
  let max = -1;
  for (const t of trozos) {
    const w = palabras(t);
    let s = 0;
    for (const x of w) s += fuerte.has(x) ? 2 : debil.has(x) ? 1 : 0;
    s /= Math.sqrt(w.size + 8);
    if (s > max) { max = s; mejor = t; }
  }
  return mejor;
}

// Cuántas preguntas oficiales han caído de cada artículo.
export function frecuencia() {
  const f = {};
  for (const p of banco.preguntas) if (esOficial(p) && p.ley) ((f[p.ley] ||= {})[p.art] ||= []).push(p.id);
  return f;
}
export { sinTildes };
