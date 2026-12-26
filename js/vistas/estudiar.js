import { banco, ley, enRango, frecuencia, sinTildes, esOficial, vigentes } from '../banco.js';
import { h, plural, fecha, $ } from '../base.js';
import * as db from '../db.js';
import { niveles } from '../nucleo.js';
import { burbujasNivel, parrafos, textoLey } from './piezas.js';

export const titulo = 'Estudiar';

export async function render() {
  const niv = niveles(await db.todos('answers'), vigentes());
  const cuenta = {};
  for (const p of vigentes()) cuenta[p.tema] = (cuenta[p.tema] || 0) + 1;
  return h`<header class="cabecera"><h1>Estudiar</h1><p>Los 50 temas del programa. Sube cada uno hasta el nivel 4: 16 preguntas distintas con un 80 % de aciertos.</p></header>
    <div class="fila acciones">
      <button class="boton lleno" data-acc="mezcla">20 mezcladas</button>
      <button class="boton" data-acc="repaso">Repaso pendiente</button>
      <button class="boton" data-acc="fallos">Mis fallos</button>
    </div>
    ${banco.bloques.map((b) => h`<section class="bloque materia b${b.n}">
      <div class="fila entre"><div><h2>${b.nombre}</h2><p class="suave">${b.temas.filter((n) => niv[n]?.nivel === 4).length} de ${b.temas.length} al máximo</p></div><button class="enlace" data-acc="bloque" data-n="${b.n}">Practicar el bloque</button></div>
      <ol class="temas">${b.temas.map((n) => {
        const s = niv[n];
        return h`<li><a href="#/tema/${n}"><span class="tema-n">${n}</span><span class="tema-t">${banco.temas[n].corto}</span>
          <span class="tema-d">${burbujasNivel(s?.nivel)}<small>${s?.vistas ? `${s.vistas} de ${s.hay}` : plural(cuenta[n] || 0, 'pregunta', 'preguntas')}</small></span></a></li>`;
      })}</ol></section>`)}`;
}

export const tema = {
  titulo: (n) => `Tema ${n}`,
  async render(n) {
    const t = banco.temas[n];
    if (!t) return h`<h1>Ese tema no existe</h1><p><a href="#/estudiar">Volver al programa</a></p>`;
    const nn = Number(n);
    const preguntas = vigentes().filter((p) => p.tema === nn);
    const oficiales = preguntas.filter(esOficial).length;
    const frec = frecuencia();
    const leyes = await Promise.all(t.leyes.map(async ([s, r]) => {
      const l = await ley(s);
      return { s, l, arts: l.arts.filter((a) => enRango(a.n, r)) };
    }));
    // Una norma puede aparecer dos veces; los artículos sueltos con más preguntas van arriba.
    const top = leyes.flatMap(({ s, l, arts }) => arts.map((a) => ({ s, l, a, v: frec[s]?.[a.n]?.length || 0 })))
      .filter((x) => x.v > 1).sort((a, b) => b.v - a.v).slice(0, 6);
    const notas = banco.apuntes[n];
    return h`<nav class="migas"><a href="#/estudiar">Estudiar</a></nav>
      <header class="cabecera titulo-tema materia b${t.bloque}"><span class="tema-n grande" aria-hidden="true">${n}</span><h1>${t.corto}</h1></header>
      <details class="epigrafe"><summary>Epígrafe oficial</summary><p class="ley-texto">${t.epigrafe}</p></details>
      <div class="fila acciones">
        <button class="boton lleno" data-acc="tema" data-n="${n}" ${preguntas.length ? '' : h` disabled`}>Practicar ${plural(Math.min(20, preguntas.length), 'pregunta', 'preguntas')}</button>
        <span class="suave">${plural(preguntas.length, 'pregunta', 'preguntas')} de este tema, ${oficiales} de examen</span>
      </div>
      ${top.length ? h`<section class="bloque"><h2>Lo que más ha caído</h2><ul class="renglones">
        ${top.map((x) => h`<li><a href="#/ley/${x.s}/${x.a.n}"><b>${x.a.t}</b><span>${x.l.corto}, ${plural(x.v, 'pregunta', 'preguntas')}</span></a></li>`)}</ul></section>` : ''}
      ${notas ? h`<section class="bloque apuntes" id="apuntes"><div class="fila entre"><h2>Apuntes</h2><button class="enlace" data-acc="escucha" data-de="#apuntes">Escuchar</button></div>
        ${notas.map((s) => h`<h3>${s.t}</h3>${parrafos(s.x)}`)}
        <p class="suave">Resumen de elaboración propia. ${leyes.length ? '' : 'Este tema no se apoya en una norma concreta, así que conviene completarlo con un manual.'}</p></section>` : ''}
      ${leyes.length ? h`<section class="bloque"><h2>La ley</h2>
        <label class="buscador"><span>Buscar en estos artículos</span><input type="search" id="busca-ley" data-tema="${n}" placeholder="aislamiento, plazo, recurso…" autocomplete="off"></label>
        <p id="busca-res" class="suave" role="status"></p>
        ${leyes.map(({ s, l, arts }, i) => h`<details class="norma" ${leyes.length === 1 || i === 0 ? h` open` : ''}>
          <summary><b>${l.corto}</b><span>${plural(arts.length, 'artículo', 'artículos')}, texto del ${fecha(l.actualizado)}</span></summary>
          <div class="articulos">${lista(s, arts, frec)}</div></details>`)}
      </section>` : ''}`;
  },
};

function lista(s, arts, frec) {
  let cab = null;
  return arts.map((a) => {
    const c = a.h !== cab && a.h ? h`<p class="titulo-ley">${a.h}</p>` : '';
    cab = a.h;
    const v = frec[s]?.[a.n]?.length;
    return h`${c}<details class="articulo" data-ley="${s}" data-art="${a.n}"><summary><span>${a.t}</span>${v ? h`<small>${plural(v, 'pregunta', 'preguntas')}</small>` : ''}</summary></details>`;
  });
}

// El texto se inserta al desplegar: hay temas con cientos de artículos.
export async function despliega(d) {
  if (d.dataset.listo) return;
  d.dataset.listo = '1';
  const l = await ley(d.dataset.ley);
  const a = l.arts.find((x) => String(x.n) === d.dataset.art);
  d.insertAdjacentHTML('beforeend', h`<div class="ley-texto">${textoLey(a.x)}</div><p class="fila"><a href="#/ley/${d.dataset.ley}/${a.n}">Abrir solo este artículo</a></p>`);
}

export async function busca(campo) {
  const q = sinTildes(campo.value.trim());
  const arts = document.querySelectorAll('.articulo');
  const res = $('#busca-res');
  document.querySelectorAll('.titulo-ley').forEach((e) => { e.hidden = q.length >= 3; });
  if (q.length < 3) {
    arts.forEach((d) => { d.hidden = false; });
    res.textContent = '';
    return;
  }
  const palabras = q.split(/\s+/);
  let n = 0;
  for (const [s] of banco.temas[campo.dataset.tema].leyes) {
    const l = await ley(s);
    l.busca ||= Object.fromEntries(l.arts.map((a) => [a.n, sinTildes(`${a.t} ${a.x}`)]));
  }
  for (const d of arts) {
    const l = await ley(d.dataset.ley);
    const ok = palabras.every((w) => l.busca[d.dataset.art].includes(w));
    d.hidden = !ok;
    if (ok) {
      n += 1;
      d.closest('.norma').open = true;
    }
  }
  res.textContent = n ? `${plural(n, 'artículo contiene', 'artículos contienen')} esas palabras.` : 'Ningún artículo de este tema contiene todas esas palabras.';
}

export const articuloVista = {
  titulo: (s, n) => `Artículo ${n}`,
  async render(s, n) {
    const l = await ley(s);
    const i = l.arts.findIndex((a) => String(a.n) === decodeURIComponent(n));
    if (i < 0) return h`<h1>No encontramos ese artículo</h1><p><a href="#/estudiar">Volver al programa</a></p>`;
    const a = l.arts[i];
    const suyas = banco.preguntas.filter((p) => p.ley === s && String(p.art) === String(a.n));
    const temas = Object.values(banco.temas).filter((t) => t.leyes.some(([x, r]) => x === s && enRango(a.n, r)));
    const nav = (b, r) => (b ? h`<a class="boton" href="#/ley/${s}/${b.n}">${r} ${b.n}</a>` : h`<span></span>`);
    return h`<nav class="migas">${temas.slice(0, 3).map((t) => h`<a href="#/tema/${t.n}">Tema ${t.n}</a>`)}</nav>
      <article class="papel lectura" id="articulo">
        <p class="cita-ref">${l.corto}${a.h ? h`<br><span>${a.h}</span>` : ''}</p>
        <h1>${a.t}</h1>
        <div class="ley-texto">${textoLey(a.x)}</div>
      </article>
      <div class="fila entre">
        <button class="enlace" data-acc="escucha" data-de="#articulo">Escuchar</button>
        <a href="https://www.boe.es/buscar/act.php?id=${l.id}" target="_blank" rel="noopener">Ver en el BOE</a>
        ${a.f ? h`<span class="suave">Redacción de ${fecha(a.f)}</span>` : ''}
      </div>
      ${suyas.length ? h`<section class="papel siguiente"><div><h2>${plural(suyas.length, 'pregunta sale', 'preguntas salen')} de aquí</h2></div>
        <button class="boton lleno" data-acc="articulo" data-ley="${s}" data-art="${a.n}">Practicar</button></section>` : ''}
      <nav class="fila entre" aria-label="Artículos contiguos">${nav(l.arts[i - 1], 'Art.')}${nav(l.arts[i + 1], 'Art.')}</nav>`;
  },
};
