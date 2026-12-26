import { banco } from '../banco.js';
import { h, num, fecha } from '../base.js';
import { cuentasActivas, cuenta, ultimaVez } from '../cuenta.js';
import * as db from '../db.js';
import { METAS } from '../nucleo.js';
import { metaDe } from './inicio.js';
import { forma } from '../instala.js';

export const titulo = 'Ajustes';

let correo = null;
export const espera = (v) => (v === undefined ? correo : (correo = v));

async function seccionCuenta() {
  if (!cuentasActivas()) return '';
  const c = await cuenta();
  if (c && !c.caducada) {
    const u = await ultimaVez();
    return h`<section class="bloque" id="cuenta"><h2>Tu cuenta</h2>
      <p><b>${c.email}</b><br><span class="suave">${u ? `Sincronizado el ${fecha(u, true)} a las ${new Date(u).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}` : 'Pendiente de sincronizar'}</span></p>
      <div class="fila"><button class="boton" data-acc="sincroniza-ya">Sincronizar ahora</button><button class="boton" data-acc="sal">Salir</button><button class="boton peligro" data-acc="borra-cuenta">Eliminar la cuenta</button></div></section>`;
  }
  return h`<section class="bloque" id="cuenta"><h2>${c ? 'Vuelve a entrar' : 'Tu progreso en todos tus dispositivos'}</h2>
    ${correo ? h`<form class="formulario" id="cuenta-codigo"><p>Hemos enviado un código a <b>${correo}</b>. Mira también en correo no deseado.</p>
        <label><span>Código</span><input id="codigo" name="codigo" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9 ]{6,12}" maxlength="12" required></label>
        <div class="fila"><button class="boton lleno">Entrar</button><button type="button" class="enlace" data-acc="otro-correo">Usar otro correo</button></div></form>`
      : h`<form class="formulario" id="cuenta-correo"><p>${c ? 'Tu sesión ha caducado. Lo que has hecho mientras tanto se subirá al entrar.' : 'Entra con tu correo y sigue donde lo dejaste en el móvil o en el ordenador. Sin contraseña.'}</p>
        <label><span>Correo</span><input name="email" type="email" autocomplete="email" required value="${c?.email || ''}"></label>
        <button class="boton lleno">Enviarme un código</button>
        <small>Guardaremos tu correo y tu progreso para sincronizarlos. Más en <a href="/privacidad.html">privacidad</a>.</small></form>`}</section>`;
}

export async function render() {
  const p = await db.perfil();
  const tema = p.tema || (p.darkMode === true ? 'oscuro' : 'sistema');
  const fechaOk = /^\d{4}-\d{2}-\d{2}/.test(p.examDate || '') ? p.examDate.slice(0, 10) : '';
  const c = await cuenta();
  const dentro = c && !c.caducada;
  return h`<header class="cabecera"><h1>Ajustes</h1></header>
    ${dentro ? '' : await seccionCuenta()}
    <form class="bloque formulario" id="perfil">
      <h2>Tú</h2>
      <label><span>Cómo te llamamos</span><input name="alias" maxlength="40" autocomplete="nickname" value="${p.alias || ''}"></label>
      <label><span>Meta diaria</span><select name="meta">${METAS.map((n) => h`<option value="${n}" ${n === metaDe(p) ? h` selected` : ''}>${n} preguntas</option>`)}</select></label>
      <label><span>Fecha de tu examen</span><input name="examDate" type="date" value="${fechaOk}"><small>El último fue el 25 de octubre de 2026. El siguiente aún no tiene fecha publicada: pon la que uses para planificarte.</small></label>
      <label><span>Aspecto</span><select name="tema">${[['sistema', 'Como el dispositivo'], ['claro', 'Claro'], ['oscuro', 'Oscuro']].map(([v, t]) => h`<option value="${v}" ${v === tema ? h` selected` : ''}>${t}</option>`)}</select></label>
      <button class="boton lleno">Guardar</button>
    </form>
    ${dentro ? await seccionCuenta() : ''}
    ${forma() ? h`<section class="bloque"><h2>Instalar en el dispositivo</h2><p>Se abre desde la pantalla de inicio, a pantalla completa.</p><button class="boton lleno" data-acc="instala">Instalar</button></section>` : ''}
    <section class="bloque"><h2>Usar sin conexión</h2>
      <p>Las preguntas ya funcionan sin conexión. Las leyes se guardan al abrirlas; también puedes descargarlas todas (unos 8 MB).</p>
      <button class="boton" data-acc="descarga">Descargar las leyes</button> <span id="descarga-estado" class="suave" role="status"></span></section>
    <section class="bloque"><h2>Tus datos</h2>
      <p>${dentro ? 'Tu progreso está en este dispositivo y en tu cuenta. También puedes descargarlo en un archivo.' : 'Tu progreso vive solo en este navegador. Si lo borras o cambias de dispositivo, se pierde: guarda una copia de vez en cuando.'}</p>
      <div class="fila acciones"><button class="boton" data-acc="exporta">Guardar copia</button>
        <label class="boton archivo">Recuperar copia<input type="file" id="importa" accept="application/json,.json"></label>
        <button class="boton peligro" data-acc="borra">Borrar todo</button></div></section>
    <section class="bloque"><h2>De dónde sale el contenido</h2>
      <p>Las ${num(banco.preguntas.filter((x) => x.anio).length, 0)} preguntas de examen proceden de los cuadernillos y plantillas oficiales. Las convocatorias antiguas se han transcrito con lectura automática y revisión, y pueden conservar alguna errata. Otras ${num(banco.preguntas.filter((x) => !x.anio).length, 0)} preguntas son propias y se distinguen siempre.</p>
      <p>Las leyes son los textos consolidados del BOE. IIAPP no tiene relación con la Secretaría General de Instituciones Penitenciarias.</p>
      <p><a href="/terminos.html">Términos</a> · <a href="/privacidad.html">Privacidad</a></p></section>`;
}
