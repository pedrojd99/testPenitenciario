// Plantillas con escape automático y utilidades de presentación.

class Marcado {
  constructor(s) { this.s = s; }
  toString() { return this.s; }
}

const CAMBIOS = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escapa = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => CAMBIOS[c]);

function valor(v) {
  if (v == null || v === false || v === true) return '';
  if (Array.isArray(v)) return v.map(valor).join('');
  return v instanceof Marcado ? v.s : escapa(v);
}

export function h(partes, ...valores) {
  return new Marcado(partes.reduce((s, p, i) => s + valor(valores[i - 1]) + p));
}

export const crudo = (s) => new Marcado(s);

// Negritas y saltos de los textos propios (ya escapados).
export const rico = (s) => crudo(escapa(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'));

export const num = (n, dec = 2) => new Intl.NumberFormat('es-ES', { maximumFractionDigits: dec }).format(n);
export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

const F_LARGA = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
const F_CORTA = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short' });
export function fecha(d, corta = false) {
  const f = typeof d === 'string' && /^\d{8}$/.test(d) ? `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6)}` : d;
  const v = new Date(f);
  return Number.isNaN(v.getTime()) ? '' : (corta ? F_CORTA : F_LARGA).format(v);
}

export function reloj(seg) {
  const s = Math.max(0, Math.round(seg));
  const hh = Math.floor(s / 3600);
  const mm = String(Math.floor((s % 3600) / 60)).padStart(hh ? 2 : 1, '0');
  return `${hh ? `${hh}:` : ''}${mm}:${String(s % 60).padStart(2, '0')}`;
}

export const plural = (n, uno, varios) => `${num(n, 0)} ${n === 1 ? uno : varios}`;

export const $ = (s, r = document) => r.querySelector(s);

export function aviso(texto) {
  const zona = $('#avisos');
  zona.textContent = texto;
  zona.classList.add('visible');
  clearTimeout(aviso.t);
  aviso.t = setTimeout(() => zona.classList.remove('visible'), 3500);
}

// Confirmación con <dialog>; resuelve true/false.
export function pregunta(titulo, texto, si, no = 'Cancelar') {
  const d = $('#dialogo');
  d.innerHTML = h`<form method="dialog" class="dialogo-caja">
    <h2>${titulo}</h2><p>${texto}</p>
    <div class="fila fin"><button class="boton" value="no">${no}</button><button class="boton lleno" value="si">${si}</button></div>
  </form>`;
  d.returnValue = 'no';
  d.showModal();
  return new Promise((ok) => d.addEventListener('close', () => ok(d.returnValue === 'si'), { once: true }));
}
