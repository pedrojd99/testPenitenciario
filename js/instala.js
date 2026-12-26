// Instalación en la pantalla de inicio.
let evento = null;
const instalada = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const esIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export function vigila(alCambiar) {
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); evento = e; alCambiar(); });
  addEventListener('appinstalled', () => { evento = null; alCambiar(); });
}

export const forma = () => (instalada() ? null : evento ? 'boton' : esIOS() ? 'ios' : null);

export async function instala() {
  if (!evento) return false;
  const e = evento;
  evento = null;
  await e.prompt();
  return (await e.userChoice).outcome === 'accepted';
}
