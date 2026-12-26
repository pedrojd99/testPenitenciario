// Celebraciones: caen burbujas de la hoja de examen. Respeta «menos movimiento».
export function fiesta() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const capa = document.createElement('div');
  capa.className = 'fiesta';
  capa.setAttribute('aria-hidden', 'true');
  document.body.append(capa);
  const animaciones = Array.from({ length: 46 }, (_, i) => {
    const b = document.createElement('i');
    b.className = `f${i % 4}`;
    b.style.left = `${Math.random() * 100}%`;
    capa.append(b);
    const giro = (Math.random() - 0.5) * 540;
    return b.animate(
      [{ transform: 'translateY(-10vh) rotate(0)' }, { transform: `translate(${(Math.random() - 0.5) * 160}px, 108vh) rotate(${giro}deg)` }],
      { duration: 1500 + Math.random() * 1300, delay: Math.random() * 450, easing: 'cubic-bezier(.3,.2,.7,1)', fill: 'both' },
    ).finished;
  });
  Promise.allSettled(animaciones).then(() => capa.remove());
}

export const vibra = (patron) => { try { navigator.vibrate?.(patron); } catch { /* sin permiso: no pasa nada */ } };
