import { banco, vigentes } from '../banco.js';
import { h, num, reloj, plural, fecha, pct } from '../base.js';
import * as db from '../db.js';
import { aEscala, porClave, convocatoria, EXAMEN, transformada, novedades, RETO_MAX } from '../nucleo.js';
import { regla, cortesDe, hoja, opciones, explicacion, caso, burbujasNivel } from './piezas.js';
import { metaDe } from './inicio.js';
import { fiesta } from '../fiesta.js';

export const titulo = 'Resultado';

const plural2 = (n) => `${num(n)} ${n === 1 ? 'punto' : 'puntos'}`;
const conOrden = (s, p) => (s.orden?.[p.id] ? { ...p, opciones: s.orden[p.id].map((l) => p.opciones.find((o) => o.letra === l)) } : p);

let celebra = false;
export function alMostrar() {
  if (celebra) fiesta();
  celebra = false;
}

export async function render(id, i) {
  celebra = false;
  const s = await db.lee('sessions', id);
  if (!s?.ids) return h`<h1>Ese resultado ya no está</h1><p><a href="#/progreso">Ver tu progreso</a></p>`;
  const preguntas = s.ids.map((x) => banco.indice[x]).filter(Boolean).map((p) => conOrden(s, p));
  if (i !== undefined) return revisa(s, preguntas, Number(i));

  const examen = s.type === 'examen';
  const maximo = s.parte === 'supuestos' ? EXAMEN.supuestos.preguntas : EXAMEN.test.preguntas;
  const nota = aEscala(s.directa, s.total, maximo);
  const cortes = examen ? cortesDe(s.parte, s.anio) : [];
  const pasa = examen && nota >= cortes[0]?.v;
  const respuestas = preguntas.filter((p) => s.respuestas[p.id]).map((p) => ({ questionId: p.id, isCorrect: s.respuestas[p.id] === p.correcta }));
  const temas = Object.entries(porClave(respuestas, banco.indice, 'tema')).sort(([, a], [, b]) => a.aciertos / a.total - b.aciertos / b.total);
  const repasar = temas.filter(([, t]) => t.aciertos < t.total).slice(0, 5);
  const enOtras = examen && !s.anio ? cortes.map((c) => ({ ...c, pasa: nota >= c.v })) : [];
  const c = s.anio && convocatoria(s.anio);

  const reciente = Date.now() - new Date(s.finishedAt) < 60000;
  const nuevo = reciente
    ? novedades(s.id, (await db.todos('answers')).filter((r) => banco.indice[r.questionId]), await db.todos('sessions'), vigentes(), metaDe(await db.perfil()))
    : { meta: false, logros: [], subidas: [] };
  const rival = s.rival;
  const gana = rival != null && s.aciertos > rival;
  celebra = reciente && (pasa || nuevo.meta || nuevo.logros.length > 0 || gana);
  const novedad = nuevo.meta || nuevo.logros.length || nuevo.subidas.length;
  const compartible = examen || (s.total >= 5 && s.total <= RETO_MAX);

  return h`<header class="cabecera"><h1>${rival != null ? (gana ? 'Has ganado el reto' : s.aciertos === rival ? 'Empate' : 'Esta vez no') : examen ? (pasa ? 'Pasas el corte' : 'Todavía por debajo del corte') : `${pct(s.aciertos, s.total)} % de aciertos`}</h1>
      <p>${rival != null ? `${s.aciertos} aciertos tú, ${rival} quien te retó. ` : ''}${s.titulo}, ${fecha(s.finishedAt)}</p></header>
    ${novedad ? h`<section class="novedades" aria-label="Lo que has conseguido"><ul>
      ${nuevo.meta ? h`<li><b>Meta de hoy cumplida</b></li>` : ''}
      ${nuevo.logros.map((l) => h`<li><b>Logro: ${l.nombre}</b><span>${l.que}</span></li>`)}
      ${nuevo.subidas.slice(0, 4).map((t) => h`<li><b>Tema ${t.tema}, nivel ${t.nivel}</b>${burbujasNivel(t.nivel)}</li>`)}</ul></section>` : ''}
    ${examen ? h`<section class="bloque">${regla({ nota, maximo, cortes })}
      <p>${s.total === maximo ? '' : `Resultado llevado a la escala de ${maximo} preguntas. `}${c
        ? `Con ${plural2(s.directa)} en ${c.nombre}, la nota sobre 20 habría sido ${num(transformada(s.directa, cortes[0].v, maximo))}. Hacían falta 10.`
        : `Habrías pasado en ${enOtras.filter((x) => x.pasa).map((x) => x.anio).join(', ') || 'ninguna'} de las últimas ${enOtras.length} convocatorias. Son exámenes distintos, así que tómalo como orientación.`}</p></section>` : ''}
    <dl class="cifras">
      <div><dt>Aciertos</dt><dd>${s.aciertos}</dd></div><div><dt>Errores</dt><dd>${s.errores}</dd></div>
      ${examen ? h`<div><dt>En blanco</dt><dd>${s.blancos}</dd></div><div><dt>Puntos</dt><dd>${num(s.directa)}</dd></div>` : ''}
      <div><dt>Tiempo</dt><dd>${reloj(s.segundos)}</dd></div>
    </dl>
    ${examen && s.errores ? h`<p class="suave">Los errores te han restado ${plural2(s.errores / 3)}. ${s.blancos > s.errores ? 'Has dejado muchas en blanco: si descartas una opción, contestar ya compensa.' : ''}</p>` : ''}
    <div class="fila acciones">
      ${s.errores ? h`<button class="boton lleno" data-acc="repite-fallos" data-id="${s.id}">Repetir ${plural(s.errores, 'fallo', 'fallos')}</button>` : ''}
      ${compartible ? h`<button class="boton" data-acc="comparte" data-id="${s.id}">${examen ? 'Compartir mi nota' : 'Retar a alguien'}</button>` : ''}
      <a class="boton" href="${examen ? '#/examenes' : '#/estudiar'}">${examen ? 'Otro examen' : 'Seguir estudiando'}</a>
    </div>
    ${repasar.length ? h`<section class="bloque"><h2>Qué repasar</h2><ul class="renglones">${repasar.map(([n, t]) => h`<li><a href="#/tema/${n}"><b>Tema ${n}</b><span>${banco.temas[n].corto}, ${t.aciertos} de ${t.total}</span></a></li>`)}</ul></section>` : ''}
    <section class="bloque"><h2>Tu hoja corregida</h2><p class="suave">Toca una fila para ver la pregunta y su explicación.</p>
      <div class="papel hoja corregida">${hoja({ preguntas, respuestas: s.respuestas, corregida: true })}</div></section>`;
}

async function revisa(s, preguntas, i) {
  const p = preguntas[i];
  if (!p) return h`<p><a href="#/resultado/${s.id}">Volver al resultado</a></p>`;
  const dada = s.respuestas[p.id];
  return h`<nav class="migas"><a href="#/resultado/${s.id}">Volver al resultado</a></nav>
    <article class="papel pregunta">${caso(p)}
      <h1 class="enunciado"><span>${i + 1}</span>${p.enunciado}</h1>
      ${opciones(p, dada, true)}
      ${dada ? '' : h`<p class="suave">La dejaste en blanco.</p>`}
      ${await explicacion(p, dada)}
      <div class="fila entre pie-pregunta">
        ${i ? h`<a class="boton" href="#/resultado/${s.id}/${i - 1}">Anterior</a>` : h`<span></span>`}
        ${i < preguntas.length - 1 ? h`<a class="boton lleno" href="#/resultado/${s.id}/${i + 1}">Siguiente</a>` : ''}
      </div></article>`;
}
