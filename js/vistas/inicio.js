import { banco, vigentes } from '../banco.js';
import { h, num, plural, fecha, pct, crudo } from '../base.js';
import * as db from '../db.js';
import { falladas, racha, porClave, temaMasFlojo, aEscala, claveDia, semana, niveles, METAS } from '../nucleo.js';
import { regla, cortesDe, burbujasMeta, burbujasNivel } from './piezas.js';
import { recupera } from '../sesion.js';
import { forma } from '../instala.js';
import { cuentasActivas, cuenta } from '../cuenta.js';

export const titulo = 'Inicio';

export async function pendientes() {
  const ahora = Date.now();
  return (await db.todos('srs')).filter((r) => r.nextReviewAt <= ahora && banco.indice[r.questionId]);
}

export const metaDe = (perfil) => (METAS.includes(Number(perfil.meta)) ? Number(perfil.meta) : 20);

// Qué estudiar ahora: el tema flojo o, si no hay, el que más cae y no se ha tocado.
function recomendado(respuestas) {
  const flojo = temaMasFlojo(porClave(respuestas, banco.indice, 'tema'));
  if (flojo) return { n: flojo.tema, porque: `${pct(flojo.aciertos, flojo.total)} % de aciertos, tu tema más flojo` };
  const niv = niveles(respuestas, vigentes());
  const cae = {};
  for (const p of banco.preguntas) if (Number(p.anio) >= 2024) cae[p.tema] = (cae[p.tema] || 0) + 1;
  const n = Object.keys(cae).filter((t) => !niv[t]?.vistas).sort((a, b) => cae[b] - cae[a])[0];
  return n ? { n: Number(n), porque: `Ha caído ${plural(cae[n], 'vez', 'veces')} en los tres últimos exámenes` } : null;
}

function bienvenida() {
  return h`<form class="banda bienvenida" id="bienvenida">
      <h1>Prepara Ayudantes con preguntas de examen</h1>
      <p>Elige tu ritmo. Lo puedes cambiar cuando quieras.</p>
      <fieldset class="ritmos"><legend class="oculto">Preguntas al día</legend>
        ${[[10, 'Suave', 8], [20, 'Constante', 17], [40, 'Intenso', 35]].map(([n, t, m]) => h`<label><input type="radio" name="meta" value="${n}" ${n === 20 ? crudo('checked') : ''}><span><b>${t}</b>${n} preguntas al día<small>Unos ${m} minutos</small></span></label>`)}
      </fieldset>
      <button class="boton marcador grande">Empezar con 10 preguntas</button>
      <p class="fino">${cuentasActivas() ? 'Gratis y sin registro. Si quieres, luego creas una cuenta para no perder el progreso.' : 'Gratis y sin cuenta. Tu progreso se guarda en este dispositivo.'}</p>
    </form>
    <p class="centro"><a href="#/ajustes">${cuentasActivas() ? 'Ya tengo cuenta: entrar' : 'Ya la usaba: recuperar mi copia'}</a></p>`;
}

export async function render() {
  const [perfil, respuestas, sesiones, porRepasar, enCurso, micuenta] = await Promise.all([
    db.perfil(), db.todos('answers'), db.todos('sessions'), pendientes(), recupera(), cuenta(),
  ]);
  if (!respuestas.length && !enCurso && !perfil.meta) return bienvenida();

  const meta = metaDe(perfil);
  const examenes = sesiones.filter((s) => s.type === 'examen' && s.parte === 'test' && s.total >= 30)
    .sort((a, b) => new Date(b.finishedAt) - new Date(a.finishedAt)).slice(0, 3);
  const media = examenes.length ? examenes.reduce((s, e) => s + aEscala(e.directa, e.total), 0) / examenes.length : null;
  const cortes = cortesDe('test');
  const fallos = falladas(respuestas).filter((id) => banco.indice[id]).length;
  const dias = racha(respuestas);
  const hoy = respuestas.filter((r) => claveDia(r.answeredAt) === claveDia(new Date())).length;
  const falta = perfil.examDate ? Math.ceil((new Date(perfil.examDate) - Date.now()) / 86400000) : null;
  const hecha = hoy >= meta;
  const reco = recomendado(respuestas);
  const nivelReco = reco && niveles(respuestas, vigentes())[reco.n]?.nivel;
  const tanda = hecha ? 10 : Math.max(10, Math.min(20, meta - hoy));

  const siguiente = enCurso
    ? { p: `${enCurso.titulo}: vas por la pregunta ${enCurso.i + 1} de ${enCurso.ids.length}.`, b: 'Continuar', href: '#/sesion' }
    : porRepasar.length
      ? { p: `${plural(porRepasar.length, 'pregunta te toca hoy', 'preguntas te tocan hoy')}, justo antes de que se te olviden.`, b: 'Repasar', acc: 'repaso' }
      : { p: hecha ? 'Lo de hoy está hecho. Lo que venga ahora es ventaja.' : 'Preguntas nuevas, repartidas como en el examen.', b: hecha ? 'Hacer 10 más' : `Practicar ${tanda}`, acc: 'mezcla' };

  return h`<section class="banda">
      <div class="banda-cab"><h1>${perfil.alias ? `Hola, ${perfil.alias}` : 'Hoy'}</h1>
        ${falta > 0 ? h`<p><b>${num(falta, 0)}</b> días para el ${fecha(perfil.examDate)}</p>` : ''}</div>
      <div class="banda-meta">
        <p class="meta-n"><b>${hoy}</b> de ${meta} preguntas hoy</p>
        ${burbujasMeta(hoy, meta)}
      </div>
      <div class="banda-accion"><p>${siguiente.p}</p>
        ${siguiente.href ? h`<a class="boton marcador grande" href="${siguiente.href}">${siguiente.b}</a>` : h`<button class="boton marcador grande" data-acc="${siguiente.acc}" data-n="${tanda}">${siguiente.b}</button>`}</div>
    </section>
    <section class="semana" aria-label="Esta semana">
      <p><b>${dias}</b> ${dias === 1 ? 'día seguido' : 'días seguidos'}</p>
      <ol>${semana(respuestas).map((d) => h`<li class="${d.hecho ? 'hecho' : ''} ${d.hoy ? 'hoy' : ''} ${d.futuro ? 'futuro' : ''}"><span aria-hidden="true">${d.letra}</span><span class="oculto">${d.letra}: ${d.hecho ? 'estudiado' : d.futuro ? 'por llegar' : 'sin estudiar'}</span></li>`)}</ol>
    </section>
    <section class="bloque">
      <h2>Elige qué hacer</h2>
      <div class="fichas">
        ${reco ? h`<a class="ficha ancha b${banco.temas[reco.n].bloque}" href="#/tema/${reco.n}"><span class="ficha-cab"><b>Tema ${reco.n}</b>${burbujasNivel(nivelReco)}</span><span>${banco.temas[reco.n].corto}</span><small>${reco.porque}</small></a>` : ''}
        <button class="ficha" data-acc="mezcla" data-n="10"><b>Ronda rápida</b><span>10 preguntas, unos 8 minutos</span></button>
        <button class="ficha" data-acc="fallos" ${fallos ? '' : h` disabled`}><b>Mis fallos</b><span>${fallos ? plural(fallos, 'pendiente', 'pendientes') : 'Ninguno todavía'}</span></button>
        <a class="ficha" href="#/examenes"><b>Examen real</b><span>2024, 2025 y 2026, con reloj</span></a>
        <a class="ficha" href="#/estudiar"><b>Los 50 temas</b><span>Con la ley al día</span></a>
      </div>
    </section>
    <section class="bloque">
      <h2>Dónde estás frente al corte</h2>
      ${regla({ nota: media, cortes, etiqueta: 'Tu media' })}
      <p class="suave">${media == null
        ? h`La primera parte se aprobó en 2026 con ${num(cortes[0].v)} puntos de 120: aciertos menos un tercio de los errores. <a href="#/examenes">Haz un simulacro</a> para verte en la regla.`
        : h`Media de ${examenes.length === 1 ? 'tu último simulacro' : `tus últimos ${examenes.length} simulacros`}. ${media >= cortes[0].v ? `Estás ${num(media - cortes[0].v, 1)} puntos por encima` : `Te faltan ${num(cortes[0].v - media, 1)} puntos para llegar`} ${media >= cortes[0].v ? 'del corte de 2026.' : 'al corte de 2026.'}`}</p>
    </section>
    ${cuentasActivas() && sesiones.length && (!micuenta || micuenta.caducada) ? h`<section class="papel siguiente"><div><h2>${micuenta ? 'Vuelve a entrar en tu cuenta' : 'No pierdas tu progreso'}</h2><p>${micuenta ? 'La sesión ha caducado y no se está sincronizando.' : 'Crea una cuenta con tu correo y sigue en cualquier dispositivo.'}</p></div><a class="boton" href="#/ajustes">Entrar</a></section>`
      : forma() && sesiones.length ? h`<section class="papel siguiente"><div><h2>Llévala en el móvil</h2><p>Se abre como una app y funciona sin conexión.</p></div><button class="boton" data-acc="instala">Instalar</button></section>` : ''}`;
}
