// Arranque, rutas y acciones.
import { banco, cargaBanco, examen, vigentes } from './banco.js';
import { h, $, aviso, pregunta as confirma, plural, num } from './base.js';
import * as db from './db.js';
import { selecciona, baraja, falladas, EXAMEN, claveDia, creaReto, leeReto, convocatoria } from './nucleo.js';
import * as S from './sesion.js';
import { tutorActivo, abreTutor, cierraTutor, consulta } from './tutor.js';
import { escucha, calla } from './voz.js';
import { vibra } from './fiesta.js';
import * as instalador from './instala.js';
import * as C from './cuenta.js';
import * as reto from './vistas/reto.js';
import * as inicio from './vistas/inicio.js';
import * as estudiar from './vistas/estudiar.js';
import * as examenes from './vistas/examenes.js';
import * as sesion from './vistas/sesion.js';
import * as resultado from './vistas/resultado.js';
import * as progreso from './vistas/progreso.js';
import * as ajustes from './vistas/ajustes.js';

const RUTAS = {
  '': [inicio, 'inicio'],
  estudiar: [estudiar, 'estudiar'],
  tema: [estudiar.tema, 'estudiar'],
  ley: [estudiar.articuloVista, 'estudiar'],
  examenes: [examenes, 'examenes'],
  sesion: [sesion, null],
  resultado: [resultado, 'progreso'],
  progreso: [progreso, 'progreso'],
  ajustes: [ajustes, 'ajustes'],
  reto: [reto, null],
};

let turno = 0;
async function pinta({ nueva = true } = {}) {
  const mio = ++turno;
  const [nombre, ...args] = location.hash.replace(/^#\/?/, '').split('/');
  const [vista, seccion] = RUTAS[nombre] || RUTAS[''];
  const foco = document.activeElement?.id;
  if (nueva) calla();
  let html;
  try {
    html = await vista.render(...args);
  } catch (e) {
    console.error(e);
    html = h`<h1>No se ha podido abrir</h1><p>Falta un archivo que no está guardado en este dispositivo. Conéctate y vuelve a intentarlo.</p><p class="fila"><button class="boton lleno" data-acc="reintenta">Reintentar</button><a class="boton" href="#/">Inicio</a></p>`;
  }
  if (mio !== turno) return;
  const main = $('#contenido');
  main.innerHTML = html;
  const t = typeof vista.titulo === 'function' ? vista.titulo(...args) : vista.titulo;
  document.title = `${t} · IIAPP`;
  document.body.dataset.vista = nombre || 'inicio';
  document.body.dataset.ruta = location.hash;
  document.querySelectorAll('[data-seccion]').forEach((a) => {
    if (a.dataset.seccion === seccion) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (nueva) {
    scrollTo(0, 0);
    main.focus({ preventScroll: true });
  } else if (foco) document.getElementById(foco)?.focus({ preventScroll: true });
  if (vista === sesion) sesion.alMostrar(entrega);
  if (vista === resultado) resultado.alMostrar();
}

const ir = (hash) => (location.hash === hash ? pinta() : (location.hash = hash));

// ---------- Empezar sesiones ----------

async function vistas() {
  const v = {};
  for (const r of await db.todos('answers')) v[r.questionId] = (v[r.questionId] || 0) + 1;
  return v;
}

async function lanza(conf) {
  if (!conf.preguntas.length) return aviso('No hay preguntas para esa selección.');
  const enCurso = await S.recupera();
  if (enCurso && enCurso.tipo === 'examen' && !await confirma('Tienes un examen a medias', `Si empiezas otra cosa perderás «${enCurso.titulo}».`, 'Empezar de nuevo', 'Conservarlo')) return undefined;
  await S.empieza(conf);
  return ir('#/sesion');
}

const practica = (titulo, preguntas) => lanza({ tipo: 'practica', titulo, preguntas });

async function pocoVistas(lista, n = 20) {
  const v = await vistas();
  return baraja(lista).sort((a, b) => (v[a.id] || 0) - (v[b.id] || 0)).slice(0, n);
}

async function entrega() {
  const s = await S.termina();
  alDia();
  if (s) ir(`#/resultado/${s.id}`);
  else ir('#/estudiar');
}

// Los simulacros solo usan convocatorias recientes: en las antiguas puede haber
// cambiado la norma aunque la pregunta no cite el artículo.
const recientes = () => banco.examenes.filter((e) => Number(e.anio) >= 2023);
const sinReserva = (e) => e.test.filter((p) => !p.reserva);

const ACCIONES = {
  reintenta: () => pinta(),
  mezcla: async (d) => practica('Práctica mezclada', selecciona(vigentes().filter((p) => p.parte !== 'supuestos'), Number(d.n) || 20, await vistas())),
  repaso: async () => {
    const r = await inicio.pendientes();
    if (!r.length) return aviso('Hoy no te toca repasar nada.');
    return practica('Repaso', r.sort((a, b) => a.nextReviewAt - b.nextReviewAt).slice(0, 30).map((x) => banco.indice[x.questionId]));
  },
  fallos: async () => {
    const ids = falladas(await db.todos('answers')).filter((id) => banco.indice[id]);
    if (!ids.length) return aviso('No tienes fallos pendientes.');
    return practica('Mis fallos', baraja(ids).slice(0, 30).map((id) => banco.indice[id]));
  },
  tema: async (d) => practica(`Tema ${d.n}`, await pocoVistas(vigentes().filter((p) => p.tema === Number(d.n)))),
  bloque: async (d) => practica(banco.bloques[d.n - 1].corto, await pocoVistas(vigentes().filter((p) => p.bloque === Number(d.n)))),
  articulo: (d) => practica('Preguntas del artículo', banco.preguntas.filter((p) => p.ley === d.ley && String(p.art) === d.art)),
  parcial: (d) => {
    const e = examen(d.anio);
    return practica(e.nombre, [...sinReserva(e), ...e.supuestos.flatMap((s) => s.preguntas)]);
  },
  examen: (d) => {
    const e = examen(d.anio);
    const parte = d.parte;
    const preguntas = parte === 'test' ? sinReserva(e) : e.supuestos.flatMap((s) => s.preguntas);
    return lanza({ tipo: 'examen', titulo: `${e.nombre}, ${parte === 'test' ? 'primera parte' : 'supuestos'}`, preguntas, minutos: EXAMEN[parte].minutos, anio: e.anio, parte });
  },
  simulacro: async (d) => {
    const n = Number(d.n);
    const base = recientes().flatMap(sinReserva).filter((p) => !p.cambio);
    return lanza({ tipo: 'examen', titulo: `Simulacro de ${n} preguntas`, preguntas: selecciona(base, n, await vistas()), minutos: Math.floor((n * EXAMEN.test.minutos) / 120), parte: 'test' });
  },
  'simulacro-sup': async () => {
    const v = await vistas();
    const usos = (s) => s.preguntas.reduce((t, p) => t + (v[p.id] || 0), 0);
    const casos = baraja(recientes().flatMap((e) => e.supuestos).filter((s) => s.preguntas.length === 5 && !s.preguntas.some((p) => p.cambio)))
      .sort((a, b) => usos(a) - usos(b)).slice(0, EXAMEN.supuestos.casos);
    return lanza({ tipo: 'examen', titulo: 'Simulacro de supuestos', preguntas: casos.flatMap((s) => s.preguntas), minutos: EXAMEN.supuestos.minutos, parte: 'supuestos' });
  },
  'repite-fallos': async (d) => {
    const s = await db.lee('sessions', d.id);
    return practica('Repetir fallos', s.ids.map((id) => banco.indice[id]).filter((p) => p && s.respuestas[p.id] && s.respuestas[p.id] !== p.correcta));
  },

  // En la sesión
  ir: async (d) => {
    if (location.hash.startsWith('#/resultado/')) return ir(`${location.hash.split('/').slice(0, 3).join('/')}/${d.i}`);
    await S.mueve(Number(d.i));
    await pinta({ nueva: false });
    scrollTo(0, 0);
    return $('#enunciado')?.focus({ preventScroll: true });
  },
  responde: async (d) => {
    const practicando = S.actual.tipo === 'practica';
    const yaEstaba = S.actual.respuestas[S.pregunta().id];
    await S.responde(d.letra);
    await pinta({ nueva: false });
    if (practicando && !yaEstaba) {
      vibra(d.letra === S.pregunta().correcta ? 15 : [40, 60, 40]);
      const hoy = (await db.todos('answers')).filter((r) => claveDia(r.answeredAt) === claveDia(new Date())).length;
      if (hoy === inicio.metaDe(await db.perfil())) aviso(`Meta de hoy cumplida: ${hoy} preguntas.`);
    }
    if (S.actual?.tipo === 'practica') $('#siguiente')?.focus({ preventScroll: true });
  },
  marcar: async () => { await S.marca(); await pinta({ nueva: false }); },
  'terminar-practica': () => entrega(),
  entregar: async () => {
    const blancos = S.actual.ids.length - Object.keys(S.actual.respuestas).length;
    const marcadas = S.actual.marcadas.length;
    const texto = [blancos ? `Dejas ${plural(blancos, 'pregunta', 'preguntas')} en blanco.` : 'Has contestado todas.', marcadas ? `Tienes ${plural(marcadas, 'marcada', 'marcadas')} para revisar.` : ''].join(' ');
    if (await confirma('¿Entregar el examen?', texto, 'Entregar', 'Seguir')) await entrega();
  },
  'tutor-pregunta': () => abreTutor(S.pregunta(), S.actual.respuestas[S.pregunta().id]),
  'abre-tutor': () => abreTutor(),
  'cierra-tutor': () => cierraTutor(),
  escucha: (d, el) => { if (!escucha(el, $(d.de))) aviso('Este navegador no puede leer en voz alta.'); },

  'acepta-reto': (d) => {
    const r = leeReto(d.ids, d.aciertos, banco.indice);
    return r && lanza({ tipo: 'practica', titulo: 'Reto', preguntas: r.ids.map((id) => banco.indice[id]), rival: r.aciertos });
  },
  comparte: async (d) => {
    const s = await db.lee('sessions', d.id);
    const c = s.anio && convocatoria(s.anio);
    const corte = c && (s.parte === 'test' ? c.corteTest : c.corteSup);
    const text = s.type === 'examen'
      ? `He sacado ${num(s.directa)} puntos en ${s.titulo} de Ayudantes de Instituciones Penitenciarias.${c ? ` El corte fue ${num(corte)}.` : ''} ¿Cuánto sacas tú?`
      : `He acertado ${s.aciertos} de ${s.total} preguntas de Ayudantes de Instituciones Penitenciarias. ¿Me superas?`;
    const url = s.type === 'examen' ? `${location.origin}/` : `${location.origin}/app${creaReto(s.ids, s.aciertos)}`;
    if (navigator.share) return navigator.share({ text, url }).catch((e) => { if (e.name !== 'AbortError') throw e; });
    await navigator.clipboard.writeText(`${text} ${url}`);
    return aviso('Copiado. Pégalo donde quieras compartirlo.');
  },
  instala: async () => {
    if (instalador.forma() === 'ios') return confirma('Instalar en iPhone o iPad', 'En Safari, toca el botón Compartir y elige «Añadir a pantalla de inicio».', 'Entendido', 'Cerrar');
    if (await instalador.instala()) aviso('Instalada. La tienes en tu pantalla de inicio.');
    return pinta({ nueva: false });
  },

  // Ajustes
  exporta: async () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(await db.exporta(), null, 2)], { type: 'application/json' }));
    Object.assign(document.createElement('a'), { href: url, download: `iiapp-backup-${claveDia(new Date())}.json` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },
  borra: async () => {
    if (!await confirma('¿Borrar todo tu progreso?', `Se eliminarán tus respuestas, resultados y repasos de ${await C.cuenta() ? 'tu cuenta y de todos tus dispositivos' : 'este navegador'}. No se puede deshacer.`, 'Borrar todo')) return;
    if (!await conCuenta(() => C.sustituye(db.borraTodo))) return;
    aplicaTema({});
    aviso('Progreso borrado.');
    ir('#/');
  },
  'sincroniza-ya': async (d, el) => {
    el.disabled = true;
    if (await conCuenta(C.sincroniza)) aviso('Todo al día.');
    await pinta({ nueva: false });
  },
  'otro-correo': () => { ajustes.espera(null); return pinta({ nueva: false }); },
  sal: async () => {
    const c = await C.cuenta();
    let aSalvo = !c.caducada;
    if (aSalvo) await C.sincroniza().catch(() => { aSalvo = false; });
    if (!await confirma('¿Salir de tu cuenta?', aSalvo ? 'Tu progreso está guardado en la cuenta y se quitará de este dispositivo.' : 'No se ha podido sincronizar. Si sales ahora, perderás lo último que hayas hecho en este dispositivo.', aSalvo ? 'Salir' : 'Salir y perderlo')) return;
    await C.sal();
    aplicaTema({});
    ir('#/');
  },
  'borra-cuenta': async () => {
    if (!await confirma('¿Eliminar tu cuenta?', 'Se borrarán tu correo y el progreso guardado en el servidor. Lo que hay en este dispositivo se queda aquí.', 'Eliminar la cuenta')) return;
    if (await conCuenta(C.borraCuenta)) aviso('Cuenta eliminada.');
    await pinta({ nueva: false });
  },
  descarga: async (d, el) => {
    el.disabled = true;
    const siglas = [...new Set(Object.values(banco.temas).flatMap((t) => t.leyes.map(([s]) => s)))];
    let ok = 0;
    for (const s of siglas) {
      const r = await fetch(`/data/leyes/${s}.json`).catch(() => null);
      if (r?.ok) { await r.arrayBuffer(); ok += 1; }
      $('#descarga-estado').textContent = `${ok} de ${siglas.length}`;
    }
    $('#descarga-estado').textContent = ok === siglas.length ? 'Todas las leyes están guardadas.' : `Se han guardado ${ok} de ${siglas.length}. Comprueba la conexión y repite.`;
    el.disabled = false;
  },
};

// ---------- Cuenta ----------

async function conCuenta(tarea) {
  try {
    await tarea();
    return true;
  } catch (e) {
    if (!e.code) console.error(e);
    aviso(C.mensajeDe(e));
    return false;
  }
}

// Sincroniza por detrás. Si llega algo de otro dispositivo, refresca la vista
// salvo que haya una pregunta o un formulario delante.
let ultima = 0;
function alDia() {
  ultima = Date.now();
  return C.sincroniza().then(async (n) => {
    if (!n) return;
    aplicaTema(await db.perfil());
    if (['inicio', 'estudiar', 'progreso'].includes(document.body.dataset.vista)) await pinta({ nueva: false });
  }).catch((e) => { if (!e.code) console.error(e); });
}

// ---------- Eventos ----------

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-acc]');
  if (!el || el.disabled) return;
  Promise.resolve(ACCIONES[el.dataset.acc]?.(el.dataset, el)).catch((err) => {
    console.error(err);
    aviso('Algo ha fallado. Inténtalo de nuevo.');
  });
});

document.addEventListener('toggle', (e) => {
  if (e.target.matches?.('.articulo') && e.target.open) estudiar.despliega(e.target);
}, true);

let espera;
document.addEventListener('input', (e) => {
  if (e.target.id !== 'busca-ley') return;
  clearTimeout(espera);
  espera = setTimeout(() => estudiar.busca(e.target), 200);
});

document.addEventListener('submit', async (e) => {
  if (e.target.id === 'bienvenida') {
    e.preventDefault();
    await db.guardaPerfil({ meta: Number(new FormData(e.target).get('meta')) });
    await practica('Primeras 10', selecciona(vigentes().filter((p) => p.anio && p.parte !== 'supuestos'), 10));
  } else if (e.target.id === 'perfil') {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    await db.guardaPerfil({ alias: d.alias.trim(), examDate: d.examDate, tema: d.tema, meta: Number(d.meta) });
    aplicaTema(d);
    aviso('Guardado.');
  } else if (e.target.id === 'cuenta-correo') {
    e.preventDefault();
    const email = new FormData(e.target).get('email').trim().toLowerCase();
    if (await conCuenta(() => C.pideCodigo(email))) ajustes.espera(email);
    await pinta({ nueva: false });
    $('#codigo')?.focus();
  } else if (e.target.id === 'cuenta-codigo') {
    e.preventDefault();
    const codigo = new FormData(e.target).get('codigo').replace(/\D/g, '');
    const cambia = () => confirma('Aquí hay progreso de otra cuenta', 'Si entras, se quitará de este dispositivo. Seguirá guardado en la otra cuenta hasta su última sincronización.', 'Entrar y quitarlo');
    let dentro = false;
    if (!await conCuenta(async () => { dentro = await C.entra(ajustes.espera(), codigo, cambia); })) return;
    ajustes.espera(null);
    if (dentro && await conCuenta(C.sincroniza)) {
      aplicaTema(await db.perfil());
      aviso('Has entrado. Tu progreso está al día.');
      ir('#/');
    } else await pinta({ nueva: false });
  } else if (e.target.id === 'tutor-forma') {
    e.preventDefault();
    const c = $('#tutor-texto');
    const t = c.value;
    c.value = '';
    consulta(t);
  }
});

document.addEventListener('change', async (e) => {
  if (e.target.id !== 'importa' || !e.target.files[0]) return;
  try {
    const d = JSON.parse(await e.target.files[0].text());
    const mal = db.valida(d);
    if (mal) throw new Error(mal);
    const conectada = await C.cuenta();
    if (await confirma('¿Recuperar esta copia?', `Tiene ${plural(d.answers.length, 'respuesta', 'respuestas')}. Sustituirá el progreso que hay ahora ${conectada ? 'en tu cuenta y en todos tus dispositivos' : 'en este navegador'}.`, 'Recuperar')) {
      if (!await conCuenta(() => C.sustituye(() => db.importa(d)))) { e.target.value = ''; return; }
      aplicaTema(await db.perfil());
      alDia();
      aviso('Copia recuperada.');
      ir('#/progreso');
    }
  } catch (err) {
    aviso(err instanceof SyntaxError ? 'El archivo no se puede leer.' : err.message);
  }
  e.target.value = '';
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('#tutor').hidden) return cierraTutor();
  if (location.hash !== '#/sesion' || !S.actual || e.ctrlKey || e.metaKey || e.altKey || $('#dialogo').open || e.target.matches('input,textarea,select')) return undefined;
  const k = e.key.toLowerCase();
  const i = 'abcd'.indexOf(k) >= 0 ? 'abcd'.indexOf(k) : '1234'.indexOf(k);
  if (k.length === 1 && i >= 0) return document.querySelectorAll('.opcion')[i]?.click();
  if (k === 'arrowright' && S.actual.i < S.actual.ids.length - 1) return ACCIONES.ir({ i: S.actual.i + 1 });
  if (k === 'arrowleft' && S.actual.i) return ACCIONES.ir({ i: S.actual.i - 1 });
  if (k === 'm' && S.actual.tipo === 'examen') return ACCIONES.marcar();
  return undefined;
});

function aplicaTema(p) {
  const t = p.tema || (p.darkMode === true ? 'oscuro' : 'sistema');
  if (t === 'sistema') delete document.documentElement.dataset.tema;
  else document.documentElement.dataset.tema = t;
}

async function arranca() {
  await db.perfil().then(aplicaTema);
  await cargaBanco();
  $('#abre-tutor').hidden = !tutorActivo();
  addEventListener('hashchange', () => pinta());
  instalador.vigila(() => { if (['inicio', 'ajustes'].includes(document.body.dataset.vista)) pinta({ nueva: false }); });
  await pinta();
  alDia();
  addEventListener('online', alDia);
  document.addEventListener('visibilitychange', () => { if (document.hidden || Date.now() - ultima > 300000) alDia(); });
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('/service-worker.js');
}

arranca().catch((e) => {
  console.error(e);
  $('#contenido').innerHTML = h`<h1>No se ha podido cargar la aplicación</h1><p>Comprueba tu conexión y recarga la página. Si navegas en modo privado, el navegador puede impedir guardar datos.</p>`;
});
