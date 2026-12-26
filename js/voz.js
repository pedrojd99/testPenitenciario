// Lectura en voz alta con las voces del dispositivo, por frases: algunos
// navegadores cortan los textos largos.
let leyendo = null;

export function escucha(boton, nodo) {
  const voz = window.speechSynthesis;
  if (!voz) return false;
  const mismo = leyendo === boton;
  calla();
  if (mismo) return true;
  const copia = nodo.cloneNode(true);
  copia.querySelectorAll('button').forEach((b) => b.remove());
  const texto = [...copia.querySelectorAll('h1,h2,h3,p,li')].map((e) => e.textContent.trim()).join('. ');
  const frases = texto.match(/[^.;:]+[.;:]?/g) || [];
  leyendo = boton;
  boton.textContent = 'Parar';
  frases.map((f) => f.trim()).filter((f) => /\w/.test(f)).forEach((f, i, a) => {
    const u = new SpeechSynthesisUtterance(f);
    u.lang = 'es-ES';
    if (i === a.length - 1) u.onend = () => leyendo === boton && calla();
    voz.speak(u);
  });
  return true;
}

export function calla() {
  window.speechSynthesis?.cancel();
  if (leyendo) leyendo.textContent = 'Escuchar';
  leyendo = null;
}
