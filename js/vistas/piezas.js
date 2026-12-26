// Piezas compartidas: la regla de puntuación, la hoja de respuestas y la ficha de pregunta.
import { banco, articulo, esOficial, origen, parrafoClave } from '../banco.js';
import { h, num, fecha, rico, crudo, escapa } from '../base.js';
import { CONVOCATORIAS } from '../nucleo.js';

export const LETRAS = ['A', 'B', 'C', 'D', 'E'];

// Regla de 0 al máximo con los cortes reales y, si hay, la nota propia.
export function regla({ nota = null, maximo = 120, cortes, etiqueta = 'Tu nota' }) {
  const x = (v) => `${Math.max(0, Math.min(100, (v / maximo) * 100)).toFixed(2)}%`;
  const paso = maximo / 12;
  const principal = cortes[0];
  const leyenda = `Escala de 0 a ${maximo} puntos. ${cortes.map((c) => `Corte ${c.nombre}: ${num(c.v)}`).join('. ')}.${nota == null ? '' : ` ${etiqueta}: ${num(nota)}.`}`;
  return h`<figure class="regla" role="img" aria-label="${leyenda}">
    <div class="regla-pista">
      <span class="regla-zona" style="left:${x(principal.v)}"></span>
      ${Array.from({ length: 13 }, (_, i) => h`<span class="regla-marca" style="left:${x(i * paso)}">${i % 3 === 0 ? h`<b>${num(i * paso, 0)}</b>` : ''}</span>`)}
      ${cortes.map((c, i) => h`<span class="regla-corte ${i ? 'menor' : ''}" style="left:${x(c.v)}">${i ? '' : h`<i>Corte ${c.nombre} <b>${num(c.v)}</b></i>`}</span>`)}
      ${nota == null ? '' : h`<span class="regla-nota ${nota > maximo * 0.75 ? 'final' : nota < maximo * 0.2 ? 'principio' : ''}" style="left:${x(nota)}"><i>${etiqueta} <b>${num(nota)}</b></i></span>`}
    </div>
  </figure>`;
}

export const cortesDe = (parte, anio) => {
  const clave = parte === 'supuestos' ? 'corteSup' : 'corteTest';
  const lista = CONVOCATORIAS.filter((c) => !c.antiguo).map((c) => ({ anio: c.anio, nombre: c.anio, v: c[clave] }));
  return anio ? lista.filter((c) => c.anio === String(anio)) : lista;
};

// Hoja óptica: una fila por pregunta con sus burbujas. Sirve de navegador.
export function hoja({ preguntas, respuestas, marcadas = [], i = -1, corregida = false }) {
  let caso = null;
  return h`<ol class="hoja-respuestas">${preguntas.map((p, k) => {
    const dada = respuestas[p.id];
    const nuevo = p.casoN && p.casoN + p.anio !== caso;
    if (p.casoN) caso = p.casoN + p.anio;
    const estado = dada ? `respondida ${LETRAS[p.opciones.findIndex((o) => o.letra === dada)]}` : 'en blanco';
    const orden = preguntas.slice(0, k + 1).filter((q, j) => q.casoN && (j === 0 || preguntas[j - 1].casoN + preguntas[j - 1].anio !== q.casoN + q.anio)).length;
    return h`${nuevo ? h`<li class="hoja-caso">Supuesto ${orden}</li>` : ''}
      <li><button type="button" class="hoja-fila ${k === i ? 'actual' : ''} ${marcadas.includes(p.id) ? 'marcada' : ''}" data-acc="ir" data-i="${k}" ${k === i ? crudo('aria-current="true"') : ''}
        aria-label="Pregunta ${k + 1}, ${estado}${marcadas.includes(p.id) ? ', marcada para revisar' : ''}">
        <span class="hoja-n">${k + 1}</span>
        ${p.opciones.map((o, j) => h`<span class="burbuja ${o.letra === dada ? 'llena' : ''} ${corregida && o.letra === p.correcta ? 'bien' : ''} ${corregida && o.letra === dada && dada !== p.correcta ? 'mal' : ''}" aria-hidden="true">${LETRAS[j]}</span>`)}
      </button></li>`;
  })}</ol>`;
}

export function opciones(p, dada, corregida) {
  return h`<div class="opciones" role="group" aria-label="Opciones">${p.opciones.map((o, j) => {
    const bien = corregida && o.letra === p.correcta;
    const mal = corregida && o.letra === dada && !bien;
    return h`<button type="button" id="op-${o.letra}" class="opcion ${o.letra === dada ? 'elegida' : ''} ${bien ? 'bien' : ''} ${mal ? 'mal' : ''}" data-acc="responde" data-letra="${o.letra}"
      ${corregida ? crudo('disabled') : crudo(`aria-pressed="${o.letra === dada}"`)}>
      <span class="burbuja grande ${o.letra === dada ? 'llena' : ''}">${LETRAS[j]}</span>
      <span class="opcion-texto">${o.texto}</span>
      ${bien ? h`<span class="veredicto">Correcta</span>` : mal ? h`<span class="veredicto">Tu respuesta</span>` : ''}
    </button>`;
  })}</div>`;
}

export function caso(p) {
  return p.caso ? h`<details class="caso" open><summary>Supuesto práctico</summary><p class="ley-texto">${p.caso}</p></details>` : '';
}

export async function explicacion(p, dada) {
  const enlace = p.ley ? await articulo(p.ley, p.art).catch(() => null) : null;
  let texto = '';
  if (enlace) {
    const clave = parrafoClave(enlace.art, p);
    texto = h`<div class="cita-ley">
      <h3>${p.cita ? 'Lo que dice la ley' : 'Artículo relacionado'}</h3>
      <p class="cita-ref">${enlace.art.t}<br><span>${enlace.ley.corto}</span></p>
      <blockquote class="ley-texto">${clave}</blockquote>
      <a href="#/ley/${p.ley}/${p.art}">Leer el artículo completo</a>
    </div>`;
  }
  return h`<section class="explicacion" aria-live="polite">
    ${dada ? h`<p class="fallo-o-acierto ${dada === p.correcta ? 'bien' : 'mal'}">${dada === p.correcta ? 'Acierto' : 'Error'}</p>` : ''}
    ${p.explicacion ? h`<p>${rico(p.explicacion)}</p>` : ''}
    ${dada && dada !== p.correcta && p.fallos?.[dada] ? h`<p>${rico(p.fallos[dada])}</p>` : ''}
    ${p.cambio ? h`<p class="nota-aviso">Este artículo se modificó el ${fecha(p.cambio)}, después de aquel examen. Comprueba si la respuesta sigue siendo válida con el texto actual.</p>` : ''}
    ${texto}
    ${!enlace && !p.explicacion ? h`<p class="suave">Respuesta según la plantilla oficial del tribunal. No tenemos un artículo enlazado con seguridad para esta pregunta.</p>` : ''}
    <p class="origen">${origen(p)}. <a href="#/tema/${p.tema}">Tema ${p.tema}: ${banco.temas[p.tema].corto}</a></p>
  </section>`;
}

export function parrafos(x) {
  const bloques = [];
  let lista = null;
  for (const l of x.split('\n')) {
    if (l.startsWith('- ')) {
      if (!lista) bloques.push(lista = []);
      lista.push(l.slice(2));
    } else {
      lista = null;
      if (l.trim()) bloques.push(l);
    }
  }
  return bloques.map((b) => (Array.isArray(b) ? h`<ul>${b.map((l) => h`<li>${rico(l)}</li>`)}</ul>` : h`<p>${rico(b)}</p>`));
}

export const textoLey = (x) => crudo(x.split('\n').filter((l) => l.trim()).map((l) => `<p>${escapa(l)}</p>`).join(''));

export function barra(aciertos, total) {
  const v = total ? (aciertos / total) * 100 : 0;
  return h`<span class="barra ${total ? '' : 'vacia'}" aria-hidden="true"><i style="width:${v.toFixed(0)}%"></i></span>`;
}

// La meta del día es una fila de la hoja: cada respuesta rellena una burbuja.
export function burbujasMeta(hoy, meta) {
  return h`<div class="meta-burbujas m${meta}" aria-hidden="true">${Array.from({ length: meta }, (_, i) => h`<i class="${i < hoy ? 'llena' : ''}" style="--i:${i}"></i>`)}</div>`;
}

export function burbujasNivel(nivel = 0) {
  return h`<span class="nivel" role="img" aria-label="Nivel ${nivel} de 4">${[1, 2, 3, 4].map((i) => h`<i class="${i <= nivel ? 'llena' : ''}"></i>`)}</span>`;
}

export { esOficial };
