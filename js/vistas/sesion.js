import { banco } from '../banco.js';
import { h, reloj, $ } from '../base.js';
import * as S from '../sesion.js';
import { tutorActivo } from '../tutor.js';
import { hoja, opciones, caso, explicacion } from './piezas.js';

export const titulo = () => S.actual?.titulo || 'Preguntas';

export async function render() {
  const s = S.actual || await S.recupera();
  if (!s) return h`<h1>No hay nada en marcha</h1><p>Empieza una práctica o un examen.</p><p class="fila"><a class="boton lleno" href="#/estudiar">Estudiar</a><a class="boton" href="#/examenes">Exámenes</a></p>`;
  const p = S.pregunta();
  const dada = s.respuestas[p.id];
  const practica = s.tipo === 'practica';
  const corregida = practica && Boolean(dada);
  const ultima = s.i === s.ids.length - 1;
  const hechas = Object.keys(s.respuestas).length;
  const lista = s.ids.map((_, i) => S.pregunta(i));
  const marcada = s.marcadas.includes(p.id);
  const bien = corregida && dada === p.correcta;
  const enRacha = practica ? S.seguidas() : 0;
  return h`<div class="sesion">
    <header class="sesion-cab">
      <a class="salir" href="#/" aria-label="Salir. Se guarda por dónde vas"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></a>
      <div><h1 class="chico">${s.titulo}</h1><p class="suave">${practica ? 'Pregunta ' : h`<span class="solo-ancho">Pregunta </span>`}${s.i + 1} de ${s.ids.length}${practica ? '' : h`<span class="solo-ancho">, ${hechas} contestadas</span>`}</p></div>
      ${enRacha >= 3 ? h`<p class="seguidas">${enRacha} seguidas</p>` : ''}
      ${practica ? '' : h`<p class="reloj" id="reloj" role="timer">${reloj(S.restante())}</p>`}
      <button class="boton ${practica ? '' : 'lleno'}" data-acc="${practica ? 'terminar-practica' : 'entregar'}">${practica ? 'Terminar' : 'Entregar'}</button>
      <span class="avance" aria-hidden="true"><i style="width:${((hechas / s.ids.length) * 100).toFixed(1)}%"></i></span>
    </header>
    <div class="sesion-cuerpo">
      <article class="papel pregunta">
        ${caso(p)}
        <h2 class="enunciado" id="enunciado" tabindex="-1"><span>${s.i + 1}</span>${p.enunciado}</h2>
        ${opciones(p, dada, corregida)}
        ${corregida ? await explicacion(p, dada) : ''}
        <div class="fila entre pie-pregunta ${corregida ? (bien ? 'bien' : 'mal') : ''}">
          ${corregida ? h`<p class="pie-veredicto" aria-hidden="true">${bien ? 'Acierto' : 'Error'}</p>` : ''}
          <button class="boton" id="anterior" data-acc="ir" data-i="${s.i - 1}" ${s.i ? '' : h` disabled`}>Anterior</button>
          ${corregida && tutorActivo() ? h`<button class="enlace" data-acc="tutor-pregunta">Preguntar al tutor</button>` : ''}
          ${practica ? '' : h`<button class="enlace" id="marcar" data-acc="marcar" aria-pressed="${marcada}">${marcada ? 'Quitar marca' : 'Marcar para revisar'}</button>`}
          ${ultima
            ? h`<button class="boton lleno" id="siguiente" data-acc="${practica ? 'terminar-practica' : 'entregar'}">${practica ? 'Ver resultado' : 'Entregar'}</button>`
            : h`<button class="boton ${corregida || !practica ? 'lleno' : ''}" id="siguiente" data-acc="ir" data-i="${s.i + 1}">${practica && !dada ? 'Saltar' : 'Siguiente'}</button>`}
        </div>
      </article>
      <aside class="papel hoja" aria-label="Hoja de respuestas">
        <details id="hoja-detalle"><summary>Hoja de respuestas</summary>
        ${hoja({ preguntas: lista, respuestas: s.respuestas, marcadas: s.marcadas, i: s.i, corregida: false })}</details>
      </aside>
    </div></div>`;
}

let tictac = null;
export function alMostrar(alAgotarse) {
  clearInterval(tictac);
  const det = $('#hoja-detalle');
  if (det && matchMedia('(min-width: 60rem)').matches) det.open = true;
  const actual = $('.hoja-fila.actual');
  const caja = $('.hoja');
  if (actual && det?.open && caja) caja.scrollTop = actual.offsetTop - caja.clientHeight / 2;
  if (!S.actual) return;
  let antes = Date.now();
  tictac = setInterval(async () => {
    if (!S.actual || location.hash !== '#/sesion') return clearInterval(tictac);
    const ahora = Date.now();
    await S.tic((ahora - antes) / 1000);
    antes = ahora;
    if (!S.actual || S.actual.tipo === 'practica') return undefined;
    const r = S.restante();
    const el = $('#reloj');
    if (el) {
      el.textContent = reloj(r);
      el.classList.toggle('apura', r < 300);
    }
    if (r <= 0) { clearInterval(tictac); alAgotarse(); }
    return undefined;
  }, 1000);
}

export { banco };
