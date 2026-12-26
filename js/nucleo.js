// Reglas del examen y del estudio, sin DOM ni almacenamiento: todo lo que hay
// aquí se prueba en pruebas/nucleo.test.mjs.

export const DIA = 86400000;

// Notas de corte en puntuación directa (aciertos − errores/3), tal como las
// publica el tribunal. Fuentes en oficial/README.md.
export const CONVOCATORIAS = [
  { anio: '2026', nombre: 'OEP 2026', fecha: '2026-10-25', plazas: 1050, corteTest: 67, corteSup: 26.6667, puestoTest: 2100, puestoSup: 1060 },
  { anio: '2025', nombre: 'OEP 2025', fecha: '2026-01-18', plazas: 900, corteTest: 63, corteSup: 23.6667, puestoTest: 1800, puestoSup: 905 },
  { anio: '2024', nombre: 'OEP 2024', fecha: '2025-02-02', plazas: 800, corteTest: 68.6667, corteSup: 15, puestoTest: 1600, puestoSup: 805 },
  { anio: '2023', nombre: 'OEP 2023', fecha: '2024-02-04', plazas: 756, corteTest: 70.6667, corteSup: 22, puestoTest: 1500, puestoSup: 760 },
  { anio: '2021', nombre: 'OEP 2021-2022', fecha: '2022-11-27', plazas: 1850, corteTest: 89.3333, corteSup: 34.3333, antiguo: true },
  { anio: '2020', nombre: 'OEP 2020', fecha: '2021-11-14', plazas: 900, corteTest: 95, corteSup: 34.3333, antiguo: true },
  { anio: '2019', nombre: 'OEP 2019', fecha: '2020-02-02', plazas: 900, corteTest: 99.3333, corteSup: 31.3333, antiguo: true },
  { anio: '2018', nombre: 'OEP 2018', fecha: '2019-01-27', plazas: 831, corteTest: 103, corteSup: 39.6667, antiguo: true },
];

export const EXAMEN = {
  test: { preguntas: 120, minutos: 105 },
  supuestos: { casos: 8, preguntas: 40, minutos: 80 },
};

export function convocatoria(anio) {
  return CONVOCATORIAS.find((c) => c.anio === String(anio)) || null;
}

export function directa(aciertos, errores, penaliza = true) {
  return aciertos - (penaliza ? errores / 3 : 0);
}

// El tribunal hace valer 10 a la nota de corte y 20 al máximo posible.
export function transformada(nota, corte, maximo) {
  if (nota <= 0) return 0;
  return nota < corte ? (nota / corte) * 10 : 10 + ((nota - corte) / (maximo - corte)) * 10;
}

// Lleva una nota de cualquier longitud a la escala de 120 preguntas (o de 40),
// que es en la que se expresan los cortes actuales.
export function aEscala(nota, preguntas, escala = EXAMEN.test.preguntas) {
  return preguntas ? (nota / preguntas) * escala : 0;
}

export function corrige(preguntas, respuestas, penaliza = true) {
  let aciertos = 0;
  let errores = 0;
  for (const p of preguntas) {
    const dada = respuestas[p.id];
    if (!dada) continue;
    if (dada === p.correcta) aciertos += 1;
    else errores += 1;
  }
  return {
    aciertos,
    errores,
    blancos: preguntas.length - aciertos - errores,
    directa: Math.max(0, directa(aciertos, errores, penaliza)),
  };
}

export function baraja(lista, azar = Math.random) {
  const a = lista.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Opciones que se refieren a otras por su letra o posición: no se pueden mover.
const POSICIONAL = /\b(?:[A-D]\)?\s+[yo]\s+(?:la\s+)?[A-D]\b|(?:respuestas?|opci(?:ón|ones)|apartados?|letras?)\s+[«"']?[a-dA-D]\b|anteriores|todas (?:las|son)|ninguna (?:de|es))/;

export function barajaOpciones(pregunta, azar = Math.random) {
  if (pregunta.opciones.some((o) => POSICIONAL.test(o.texto))) return pregunta;
  const opciones = baraja(pregunta.opciones, azar);
  return { ...pregunta, opciones };
}

// Reparto medio de los exámenes 2024-2026 por bloques, según el banco clasificado.
export const REPARTO = { 1: 0.34, 2: 0.23, 3: 0.39, 4: 0.04 };

// Elige `n` preguntas con el reparto por bloques del examen y, dentro de cada
// bloque, prefiere las que la persona ha visto menos veces.
export function selecciona(banco, n, vistas = {}, azar = Math.random, reparto = REPARTO) {
  const porBloque = {};
  for (const p of baraja(banco, azar)) (porBloque[p.bloque] ||= []).push(p);
  const elegidas = [];
  for (const [bloque, peso] of Object.entries(reparto)) {
    const cola = (porBloque[bloque] || []).sort((a, b) => (vistas[a.id] || 0) - (vistas[b.id] || 0));
    elegidas.push(...cola.slice(0, Math.round(n * peso)));
  }
  const ya = new Set(elegidas.map((p) => p.id));
  const resto = baraja(banco.filter((p) => !ya.has(p.id)), azar)
    .sort((a, b) => (vistas[a.id] || 0) - (vistas[b.id] || 0));
  while (elegidas.length < n && resto.length) elegidas.push(resto.shift());
  return baraja(elegidas, azar).slice(0, n);
}

// ---------- Repaso espaciado (SM-2) ----------

export function siguienteRepaso(previo, acierto, ahora = Date.now()) {
  let { easeFactor = 2.5, intervalDays = 0, repetitions = 0 } = previo || {};
  if (acierto) {
    repetitions += 1;
    intervalDays = repetitions === 1 ? 1 : repetitions === 2 ? 3 : Math.round(intervalDays * easeFactor);
  } else {
    repetitions = 0;
    intervalDays = 1;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
  }
  return {
    easeFactor: Math.round(easeFactor * 100) / 100,
    intervalDays,
    repetitions,
    nextReviewAt: ahora + intervalDays * DIA,
    lastReviewedAt: ahora,
  };
}

// ---------- Estadística personal ----------

export function claveDia(fecha) {
  const d = new Date(fecha);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function racha(respuestas, hoy = new Date()) {
  const dias = new Set(respuestas.map((r) => claveDia(r.answeredAt)));
  const d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  if (!dias.has(claveDia(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (dias.has(claveDia(d))) {
    n += 1;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

// Preguntas cuya última respuesta fue un error.
export function falladas(respuestas) {
  const ultima = {};
  for (const r of respuestas) {
    const previa = ultima[r.questionId];
    if (!previa || new Date(r.answeredAt) >= new Date(previa.answeredAt)) ultima[r.questionId] = r;
  }
  return Object.values(ultima).filter((r) => !r.isCorrect).map((r) => r.questionId);
}

export function porClave(respuestas, indice, clave) {
  const salida = {};
  for (const r of respuestas) {
    const p = indice[r.questionId];
    if (!p) continue;
    const s = (salida[p[clave]] ||= { aciertos: 0, total: 0 });
    s.total += 1;
    if (r.isCorrect) s.aciertos += 1;
  }
  return salida;
}

// Tema con peor resultado entre los que ya tienen muestra suficiente.
export function temaMasFlojo(porTema, minimo = 5) {
  return Object.entries(porTema)
    .filter(([, s]) => s.total >= minimo && s.aciertos / s.total < 0.7)
    .sort(([, a], [, b]) => a.aciertos / a.total - b.aciertos / b.total)
    .map(([tema, s]) => ({ tema: Number(tema), ...s }))[0] || null;
}

// ---------- Motivación: meta diaria, racha, niveles y logros ----------

export const METAS = [10, 20, 40];

export function mejorRacha(respuestas) {
  const dias = [...new Set(respuestas.map((r) => claveDia(r.answeredAt)))].sort();
  let mejor = 0;
  let n = 0;
  let previo = null;
  for (const d of dias) {
    const [a, m, dd] = d.split('-').map(Number);
    n = previo && claveDia(new Date(a, m - 1, dd - 1)) === previo ? n + 1 : 1;
    previo = d;
    mejor = Math.max(mejor, n);
  }
  return mejor;
}

// De lunes a domingo de la semana en curso.
export function semana(respuestas, hoy = new Date()) {
  const dias = new Set(respuestas.map((r) => claveDia(r.answeredAt)));
  const lunes = (hoy.getDay() + 6) % 7;
  return ['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((letra, i) => {
    const d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - lunes + i);
    return { letra, hecho: dias.has(claveDia(d)), hoy: i === lunes, futuro: i > lunes };
  });
}

// Nivel de 0 a 4 por tema. Cuenta la última respuesta de cada pregunta distinta,
// para que repetir la misma no suba de nivel.
export function niveles(respuestas, preguntas) {
  const ultima = {};
  for (const r of respuestas) {
    const p = ultima[r.questionId];
    if (!p || new Date(r.answeredAt) >= new Date(p.answeredAt)) ultima[r.questionId] = r;
  }
  const temas = {};
  for (const p of preguntas) {
    const t = (temas[p.tema] ||= { hay: 0, vistas: 0, bien: 0 });
    t.hay += 1;
    if (ultima[p.id]) {
      t.vistas += 1;
      if (ultima[p.id].isCorrect) t.bien += 1;
    }
  }
  for (const t of Object.values(temas)) {
    const v = t.vistas;
    const r = v ? t.bien / v : 0;
    t.nivel = !v ? 0
      : v >= Math.min(16, t.hay) && r >= 0.8 ? 4
        : v >= Math.min(12, t.hay) && r >= 0.65 ? 3
          : v >= Math.min(6, t.hay) && r >= 0.5 ? 2 : 1;
  }
  return temas;
}

const superado = (s, parte) => {
  const c = s.type === 'examen' && s.anio && s.parte === parte && convocatoria(s.anio);
  return Boolean(c) && s.directa >= (parte === 'test' ? c.corteTest : c.corteSup);
};

export function logros(respuestas, sesiones, preguntas) {
  const n = respuestas.length;
  const mejor = mejorRacha(respuestas);
  const temas = Object.values(niveles(respuestas, preguntas));
  const tocados = temas.filter((t) => t.vistas).length;
  const dominados = temas.filter((t) => t.nivel === 4).length;
  const enteros = sesiones.filter((s) => s.type === 'examen' && s.anio && s.parte === 'test' && s.aciertos + s.errores >= 60).length;
  const L = (id, nombre, que, v, total) => ({ id, nombre, que, v: Math.min(v, total), total, hecho: v >= total });
  return [
    L('r50', 'Primeras 50', 'Responde 50 preguntas', n, 50),
    L('r500', 'Quinientas', 'Responde 500 preguntas', n, 500),
    L('r2000', 'Dos mil', 'Responde 2.000 preguntas', n, 2000),
    L('d3', 'Tres días', 'Estudia tres días seguidos', mejor, 3),
    L('d7', 'Una semana', 'Estudia siete días seguidos', mejor, 7),
    L('d30', 'Un mes', 'Estudia treinta días seguidos', mejor, 30),
    L('examen', 'Examen real', 'Haz el test de una convocatoria y contesta al menos 60', enteros, 1),
    L('corte', 'Primera parte superada', 'Pasa el corte del test en un examen real', sesiones.filter((s) => superado(s, 'test')).length, 1),
    L('supuestos', 'Segunda parte superada', 'Pasa el corte de los supuestos en un examen real', sesiones.filter((s) => superado(s, 'supuestos')).length, 1),
    L('programa', 'Programa completo', 'Practica los 50 temas', tocados, 50),
    L('dominio5', 'Cinco temas al máximo', 'Lleva cinco temas al nivel 4', dominados, 5),
    L('dominio25', 'Medio programa al máximo', 'Lleva 25 temas al nivel 4', dominados, 25),
  ];
}

// Lo que ha cambiado gracias a una sesión: sirve para celebrar solo lo nuevo.
export function novedades(id, respuestas, sesiones, preguntas, meta, hoy = new Date()) {
  const esHoy = (r) => claveDia(r.answeredAt) === claveDia(hoy);
  const antesR = respuestas.filter((r) => r.sessionId !== id);
  const antes = new Set(logros(antesR, sesiones.filter((s) => s.id !== id), preguntas).filter((l) => l.hecho).map((l) => l.id));
  const nAntes = niveles(antesR, preguntas);
  const nAhora = niveles(respuestas, preguntas);
  return {
    meta: antesR.filter(esHoy).length < meta && respuestas.filter(esHoy).length >= meta,
    logros: logros(respuestas, sesiones, preguntas).filter((l) => l.hecho && !antes.has(l.id)),
    subidas: Object.keys(nAhora).filter((t) => nAhora[t].nivel > nAntes[t].nivel && nAhora[t].nivel > 1).map((t) => ({ tema: Number(t), nivel: nAhora[t].nivel })),
  };
}

// ---------- Retos por enlace ----------
// Solo viajan los identificadores de las preguntas y los aciertos.

export const RETO_MAX = 20;
export const creaReto = (ids, aciertos) => `#/reto/${ids.slice(0, RETO_MAX).join('.')}/${aciertos}`;
export function leeReto(ids, aciertos, indice) {
  const lista = [...new Set(String(ids || '').split('.'))];
  const n = Number(aciertos);
  if (lista.length < 5 || lista.length > RETO_MAX || lista.some((id) => !Object.hasOwn(indice, id))) return null;
  if (!Number.isInteger(n) || n < 0 || n > lista.length) return null;
  return { ids: lista, aciertos: n };
}
