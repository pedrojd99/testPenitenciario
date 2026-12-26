// Interacción de la web pública: pregunta de muestra y calculadora de nota.
// Usa el mismo cálculo y los mismos cortes que la app.
import { h, num, $ } from '/js/base.js';
import { directa, transformada, EXAMEN } from '/js/nucleo.js';
import { regla, cortesDe, opciones } from '/js/vistas/piezas.js';

const hueco = $('#muestra-opciones');
if (hueco) {
  const p = {
    correcta: 'B',
    opciones: [
      { letra: 'A', texto: 'Autorización del/de la Juez/a de Vigilancia Penitenciaria, si se trata de internos/as penados/as.' },
      { letra: 'B', texto: 'Informe previo de la Junta de Tratamiento si la intervención se fundamenta en el tratamiento.' },
      { letra: 'C', texto: 'Autorización de la Autoridad de la que depende, si se trata de internos/as preventivos/as.' },
      { letra: 'D', texto: 'Autorización del Centro Directivo.' },
    ],
  };
  hueco.innerHTML = opciones(p, null, false);
  hueco.addEventListener('click', (e) => {
    const b = e.target.closest('.opcion');
    if (!b || b.disabled) return;
    const dada = b.dataset.letra;
    hueco.innerHTML = opciones(p, dada, true);
    $('#muestra-res').innerHTML = h`<p class="fallo-o-acierto ${dada === p.correcta ? 'bien' : 'mal'}">${dada === p.correcta ? 'Acierto' : 'Error: 0,33 puntos menos'}</p>
      <div class="cita-ley"><p class="cita-ref">Artículo 43 del Reglamento Penitenciario</p>
      <p>El Director puede acordarla con resolución motivada. Solo necesita informe previo de la Junta de Tratamiento cuando se funda en el tratamiento. Al Juez de Vigilancia, o a la autoridad de la que dependen los preventivos, <strong>se le da cuenta</strong>: no autoriza.</p></div>
      <a class="boton lleno" href="/app#/examenes">Hacer el examen completo</a>`;
    $('#muestra-res').focus();
  });
}

const forma = $('#calculadora');
if (forma) {
  const calcula = () => {
    const d = Object.fromEntries(new FormData(forma));
    const parte = d.parte;
    const maximo = EXAMEN[parte].preguntas;
    const n = (v) => Math.max(0, Math.min(maximo, Math.trunc(Number(v)) || 0));
    const aciertos = n(d.aciertos);
    const errores = n(d.errores);
    const sobran = aciertos + errores - maximo;
    const nota = Math.max(0, directa(aciertos, errores));
    const cortes = cortesDe(parte);
    const pasa = cortes.filter((c) => nota >= c.v).map((c) => c.anio);
    $('#calc-res').innerHTML = sobran > 0
      ? h`<p class="nota-aviso">Aciertos y errores suman ${aciertos + errores}, y esta parte tiene ${maximo} preguntas.</p>`
      : h`<p class="nota-grande">${num(nota)}</p>
        <p>puntos de ${maximo}, con ${maximo - aciertos - errores} en blanco. Los errores restan ${num(errores / 3)}.</p>
        ${regla({ nota, maximo, cortes })}
        <p><strong>${pasa.length ? `Superas el corte de ${pasa.join(', ')}.` : 'No llegas al corte de ninguna de las cuatro últimas convocatorias.'}</strong>
        En la de 2026, tu nota transformada habría sido ${num(transformada(nota, cortes[0].v, maximo))} sobre 20; el mínimo es 10.</p>`;
  };
  forma.addEventListener('input', calcula);
  forma.addEventListener('submit', (e) => e.preventDefault());
  $('#parte').addEventListener('change', () => {
    const sup = $('#parte').value === 'supuestos';
    forma.aciertos.value = sup ? 28 : 75;
    forma.errores.value = sup ? 9 : 27;
    for (const c of [forma.aciertos, forma.errores]) c.max = sup ? 40 : 120;
    calcula();
  });
  calcula();
}
