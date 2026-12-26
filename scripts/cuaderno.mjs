// Genera landing/recursos/cuaderno-iipp-2026.html con los datos de la app.
// Uso: node scripts/cuaderno.mjs
import fs from 'node:fs';
import { CONVOCATORIAS } from '../js/nucleo.js';
import { h, num, fecha } from '../js/base.js';

const lee = (f) => JSON.parse(fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'));
const { temas, bloques } = lee('data/temas.json');
const claves = lee('oficial/claves.json');
const actuales = CONVOCATORIAS.filter((c) => !c.antiguo);

const plantilla = (c) => {
  const { t, s } = claves[c.anio];
  return h`<h3>${c.nombre}, examen del ${fecha(c.fecha)}</h3>
    ${c.anio === '2025' ? h`<p>Plantilla publicada el 19 de enero de 2026. No hemos localizado una versión definitiva posterior.</p>` : ''}
    <ol class="clave">${Array.from({ length: 120 }, (_, i) => h`<li><span>${i + 1}</span><b>${t[i + 1] === '-' ? 'anulada' : t[i + 1]}</b></li>`)}</ol>
    <p>Reserva: ${[121, 122, 123].map((n) => `${n} ${t[n]}`).join(', ')}.</p>
    <p>Supuestos: ${Object.entries(s).map(([n, r]) => `${n}. ${[...r].join(' ')}`).join('; ')}.</p>`;
};

const pagina = h`<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cuaderno de Ayudantes de Instituciones Penitenciarias · IIAPP</title><meta name="robots" content="noindex">
<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="stylesheet" href="/css/app.css">
<style>
main { max-width: 50rem; } .cabecera { margin-top: 1.5rem; } section { margin-top: 3rem; } h3 { margin: 1.75rem 0 .75rem; } section > p { margin: .75rem 0; max-width: 65ch; }
.programa li { display: grid; grid-template-columns: 2.25rem 1fr; padding: .5rem 0; border-bottom: 1px solid var(--rayado-2); break-inside: avoid; }
.programa span, .clave span { color: var(--salmon); }
.clave { display: grid; grid-template-columns: repeat(auto-fill, minmax(4rem, 1fr)); gap: 0 .75rem; } .clave li { display: flex; justify-content: space-between; border-bottom: 1px solid var(--rayado-2); padding: .1875rem 0; }
.reglas { display: grid; gap: .75rem; padding-left: 1.25rem; list-style: decimal; max-width: 65ch; }
@media print { .no-imprime { display: none !important; } main { max-width: none; padding: 0; } h2, h3 { break-after: avoid; } .clave { grid-template-columns: repeat(12, 1fr); font-size: 9pt; } body { font-size: 10pt; } }
</style></head><body><main>
<p class="fila entre no-imprime"><a href="/">IIAPP</a><button class="boton lleno" onclick="print()">Imprimir o guardar en PDF</button></p>
<header class="cabecera"><h1>Cuaderno de Ayudantes de Instituciones Penitenciarias</h1><p>Programa, notas de corte y plantillas de las tres últimas convocatorias. Bases de 2026: BOE-A-2026-13226.</p></header>
<section><h2>Notas de corte</h2><p>En puntuación directa: aciertos menos un tercio de los errores, sobre 120 en el test y sobre 40 en los supuestos. Antes de 2023 el examen tenía otra estructura y sus cortes no son comparables.</p>
<table class="tabla"><thead><tr><th>Convocatoria</th><th>Plazas</th><th>Test</th><th>Supuestos</th></tr></thead><tbody>${actuales.map((c) => h`<tr><th scope="row">${c.nombre}<small>${fecha(c.fecha)}</small></th><td data-t="Plazas">${num(c.plazas)}</td><td data-t="Test">${num(c.corteTest)}</td><td data-t="Supuestos">${num(c.corteSup)}</td></tr>`)}</tbody></table></section>
<section><h2>Programa oficial</h2>${bloques.map((b) => h`<h3>${b.nombre}</h3><ol class="programa">${b.temas.map((n) => h`<li><span>${n}</span>${temas[n].epigrafe}</li>`)}</ol>`)}</section>
<section><h2>Plan de seis meses</h2><p>Una propuesta para unas diez horas semanales. Reparte el tiempo según lo que pesa cada bloque en los exámenes de 2024 a 2026.</p>
<table class="tabla"><thead><tr><th>Mes</th><th>Estudio</th><th>Práctica</th></tr></thead><tbody>
${[['1 y 2', 'Derecho Penitenciario, 20 temas (39 % del test)', 'Preguntas de cada tema al terminarlo'], ['3 y 4', 'Estado, Administración y Personal, 17 temas (34 %)', 'Repaso diario de fallos'], ['5', 'Derecho Penal, 10 temas (23 %), y Conducta humana, 3 temas (4 %)', 'Un simulacro corto por semana y un bloque de supuestos'], ['6', 'Repaso de los temas más flojos', 'Exámenes completos de 2024, 2025 y 2026, con reloj']].map(([a, b, c]) => h`<tr><th scope="row">${a}</th><td data-t="">${b}</td><td data-t="">${c}</td></tr>`)}</tbody></table>
<h3>Para el día del examen</h3><ol class="reglas"><li>Los blancos no restan. Si descartas al menos una opción, contestar compensa de media.</li><li>Tienes unos 52 segundos por pregunta de test y 10 minutos por supuesto.</li><li>Las dos partes son el mismo día y hay que superar cada una por separado.</li><li>Lee dos veces los enunciados con NO o INCORRECTA.</li></ol></section>
<section><h2>Plantillas oficiales</h2>${actuales.slice(0, 3).map(plantilla)}</section>
</main></body></html>
`;
fs.writeFileSync(new URL('../landing/recursos/cuaderno-iipp-2026.html', import.meta.url), String(pagina));
