import { banco } from '../banco.js';
import { h, num, fecha, plural } from '../base.js';
import { convocatoria, EXAMEN } from '../nucleo.js';

export const titulo = 'Exámenes';

export async function render() {
  const completos = banco.examenes.filter((e) => e.completo);
  const parciales = banco.examenes.filter((e) => !e.completo);
  return h`<header class="cabecera"><h1>Exámenes</h1>
      <p>Con reloj, sin corrección hasta entregar y con la penalización del tribunal: cada error resta un tercio de acierto.</p></header>
    <section class="bloque"><h2>Simulacros</h2>
      <p class="suave">Preguntas de varias convocatorias, repartidas por bloques como en los tres últimos exámenes. Solo entran las convocatorias desde 2023.</p>
      <ul class="renglones">
        <li><button data-acc="simulacro" data-n="120"><b>Primera parte completa</b><span>120 preguntas, ${EXAMEN.test.minutos} minutos</span></button></li>
        <li><button data-acc="simulacro" data-n="60"><b>Media primera parte</b><span>60 preguntas, 52 minutos</span></button></li>
        <li><button data-acc="simulacro" data-n="30"><b>Primera parte corta</b><span>30 preguntas, 26 minutos</span></button></li>
        <li><button data-acc="simulacro-sup"><b>Supuestos prácticos</b><span>8 casos, 40 preguntas, ${EXAMEN.supuestos.minutos} minutos</span></button></li>
      </ul></section>
    <section class="bloque"><h2>Convocatorias completas</h2>
      <div class="tabla-ancha"><table class="tabla"><thead><tr><th scope="col">Examen</th><th scope="col">Corte test</th><th scope="col">Corte supuestos</th><th scope="col"><span class="oculto">Hacer</span></th></tr></thead><tbody>
      ${completos.map((e) => {
        const c = convocatoria(e.anio);
        return h`<tr><th scope="row">${e.nombre}<small>${fecha(e.fecha)}, ${num(c.plazas, 0)} plazas</small></th><td data-t="Corte test">${num(c.corteTest)}</td><td data-t="Corte supuestos">${num(c.corteSup)}</td>
          <td class="acc"><button class="boton" data-acc="examen" data-anio="${e.anio}" data-parte="test">Test</button> <button class="boton" data-acc="examen" data-anio="${e.anio}" data-parte="supuestos">Supuestos</button></td></tr>`;
      })}</tbody></table></div></section>
    <section class="bloque"><h2>Convocatorias anteriores</h2>
      <p class="suave">Los cuadernillos publicados son escaneos y algunas páginas no se leen bien. Aquí solo están las preguntas legibles, para practicar con corrección inmediata y sin reloj.</p>
      <ul class="renglones">${parciales.map((e) => {
        const n = e.test.length + e.supuestos.reduce((m, s) => m + s.preguntas.length, 0);
        return h`<li><button data-acc="parcial" data-anio="${e.anio}"><b>${e.nombre}</b><span>${fecha(e.fecha)}, ${plural(n, 'pregunta', 'preguntas')}</span></button></li>`;
      })}</ul></section>`;
}
