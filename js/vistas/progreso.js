import { banco, vigentes } from '../banco.js';
import { h, num, pct, plural, fecha } from '../base.js';
import * as db from '../db.js';
import { aEscala, porClave, racha, claveDia, DIA, logros } from '../nucleo.js';
import { barra, cortesDe } from './piezas.js';

export const titulo = 'Progreso';

export async function render() {
  const [respuestas, sesiones] = await Promise.all([db.todos('answers'), db.todos('sessions')]);
  if (!respuestas.length) {
    return h`<header class="cabecera"><h1>Progreso</h1></header><section class="papel siguiente"><div><h2>Aún no hay datos</h2><p>Responde unas cuantas preguntas y aquí verás tus temas fuertes, los flojos y tu nota frente al corte.</p></div><button class="boton lleno" data-acc="mezcla">Practicar 20</button></section>`;
  }
  const mias = respuestas.filter((r) => banco.indice[r.questionId]);
  const temas = porClave(mias, banco.indice, 'tema');
  const bloques = porClave(mias, banco.indice, 'bloque');
  const vistas = new Set(mias.map((r) => r.questionId)).size;
  const aciertos = mias.filter((r) => r.isCorrect).length;
  const hechas = sesiones.filter((s) => s.ids).sort((a, b) => new Date(b.finishedAt) - new Date(a.finishedAt));
  const examenes = hechas.filter((s) => s.type === 'examen' && s.parte === 'test' && s.total >= 30).slice(0, 12).reverse();

  return h`<header class="cabecera"><h1>Progreso</h1></header>
    <dl class="cifras">
      <div><dt>Respuestas</dt><dd>${num(mias.length, 0)}</dd></div>
      <div><dt>Aciertos</dt><dd>${pct(aciertos, mias.length)} %</dd></div>
      <div><dt>Banco visto</dt><dd>${pct(vistas, banco.preguntas.length)} %</dd></div>
      <div><dt>Días seguidos</dt><dd>${racha(mias)}</dd></div>
    </dl>
    ${examenes.length ? h`<section class="bloque"><h2>Simulacros frente al corte de 2026</h2>${grafica(examenes)}</section>` : ''}
    <section class="bloque"><h2>Logros</h2><ul class="logros">${logros(mias, hechas, vigentes()).map((l) => h`<li class="${l.hecho ? 'hecho' : ''}"><span class="burbuja" aria-hidden="true"></span><div><b>${l.nombre}</b><span>${l.que}</span>${l.hecho ? h`<span class="oculto">Conseguido</span>` : h`<small>${num(l.v, 0)} de ${num(l.total, 0)}</small>`}</div></li>`)}</ul></section>
    <section class="bloque"><h2>Últimas cuatro semanas</h2>${semanas(mias)}</section>
    <section class="bloque"><h2>Por bloque</h2><ul class="medidas">${banco.bloques.map((b) => fila(b.nombre, bloques[b.n]))}</ul></section>
    <section class="bloque"><h2>Por tema, de peor a mejor</h2>
      <ul class="medidas">${Object.entries(temas).sort(([, a], [, b]) => a.aciertos / a.total - b.aciertos / b.total)
        .map(([n, s]) => fila(h`<a href="#/tema/${n}">${n}. ${banco.temas[n].corto}</a>`, s))}</ul>
      <p class="suave">Con menos de cinco respuestas el porcentaje dice poco.</p></section>
    ${hechas.length ? h`<section class="bloque"><h2>Sesiones</h2><ul class="renglones">${hechas.slice(0, 15).map((s) => h`<li><a href="#/resultado/${s.id}"><b>${s.titulo}</b>
      <span>${fecha(s.finishedAt, true)}, ${s.type === 'examen' ? `${num(s.directa)} puntos` : `${s.aciertos} de ${s.total}`}</span></a></li>`)}</ul></section>` : ''}`;
}

const fila = (nombre, s) => h`<li><span>${nombre}</span>${barra(s?.aciertos, s?.total)}<small>${s ? `${pct(s.aciertos, s.total)} % de ${s.total}` : 'sin datos'}</small></li>`;

function semanas(respuestas) {
  const n = {};
  for (const r of respuestas) n[claveDia(r.answeredAt)] = (n[claveDia(r.answeredAt)] || 0) + 1;
  const dias = Array.from({ length: 28 }, (_, i) => new Date(Date.now() - (27 - i) * DIA));
  const max = Math.max(20, ...Object.values(n));
  return h`<ol class="dias">${dias.map((d) => {
    const v = n[claveDia(d)] || 0;
    return h`<li title="${fecha(d, true)}: ${v}"><i style="height:${v ? Math.max(8, (v / max) * 100).toFixed(0) : 0}%"></i><span class="oculto">${fecha(d, true)}: ${plural(v, 'respuesta', 'respuestas')}</span></li>`;
  })}</ol>
  <div class="fila entre suave dias-pie"><span>${fecha(dias[0], true)}</span><span>Hoy</span></div>`;
}

function grafica(examenes) {
  const corte = cortesDe('test')[0].v;
  const y = (v) => 100 - (v / 120) * 100;
  const x = (i) => (examenes.length === 1 ? 42 : 4 + (i / (examenes.length - 1)) * 76);
  const notas = examenes.map((e) => aEscala(e.directa, e.total));
  return h`<figure class="grafica" role="img" aria-label="Notas de tus simulacros: ${notas.map((n) => num(n, 1)).join(', ')}. Corte: ${corte}.">
    <div class="grafica-campo">
      <span class="grafica-corte" style="top:${y(corte)}%"><i>Corte ${corte}</i></span>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${notas.map((n, i) => `${x(i)},${y(n)}`).join(' ')}"/></svg>
      ${notas.map((n, i) => h`<b class="${n >= corte ? 'llena' : ''}" style="left:${x(i)}%;top:${y(n)}%" title="${fecha(examenes[i].finishedAt, true)}">${num(n, 0)}</b>`)}
    </div></figure>`;
}
