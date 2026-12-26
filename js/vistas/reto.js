import { banco } from '../banco.js';
import { h, plural } from '../base.js';
import { leeReto } from '../nucleo.js';

export const titulo = 'Reto';

export function render(ids, aciertos) {
  const r = leeReto(ids, aciertos, banco.indice);
  if (!r) return h`<h1>Este reto no es válido</h1><p>Puede que el enlace se haya cortado al copiarlo. Pide que te lo envíen otra vez.</p><p class="fila"><a class="boton lleno" href="#/">Ir al inicio</a></p>`;
  return h`<section class="banda reto"><h1>Te han retado</h1>
    <p class="reto-n"><b>${r.aciertos}</b> de ${r.ids.length}</p>
    <p>Es lo que ha sacado quien te envía este enlace. Tú respondes a las mismas ${plural(r.ids.length, 'pregunta', 'preguntas')} de Ayudantes de Instituciones Penitenciarias.</p>
    <button class="boton marcador grande" data-acc="acepta-reto" data-ids="${r.ids.join('.')}" data-aciertos="${r.aciertos}">Aceptar el reto</button>
    <p class="fino">Gratis y sin cuenta.</p></section>`;
}
