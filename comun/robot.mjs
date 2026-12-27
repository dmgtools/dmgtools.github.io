// La cabeza del robot de dmgtools, con su asa: la misma del carro (opción 1), para la barra de los diseños 5 a 8.
// Tiene grosor de verdad: capas en 3D que giran con comun/estudio.js. Sus estilos están en comun/estudio.css.
export const dibujos = `
<svg class="defs" width="0" height="0" aria-hidden="true"><defs>
  <linearGradient id="acero" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".12" stop-color="#e3e9f0"/><stop offset=".55" stop-color="#b9c3d0"/><stop offset="1" stop-color="#97a3b3"/></linearGradient>
  <linearGradient id="acero2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3ccd8"/><stop offset=".5" stop-color="#97a3b3"/><stop offset="1" stop-color="#5c6879"/></linearGradient>
  <linearGradient id="rojo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8b97"/><stop offset=".4" stop-color="#e0293f"/><stop offset="1" stop-color="#8d1023"/></linearGradient>
  <linearGradient id="visor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05080d"/><stop offset="1" stop-color="#1d2736"/></linearGradient>
  <radialGradient id="iris" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#ffd34d"/><stop offset="1" stop-color="#e88a00"/></radialGradient>
  <radialGradient id="luz"><stop offset=".55" stop-color="#ffc21a" stop-opacity=".55"/><stop offset="1" stop-color="#ffc21a" stop-opacity="0"/></radialGradient>
  <g id="robot-cara"><path d="M66 332 V188 a58 58 0 0 1 58 -58 H388 a58 58 0 0 1 58 58 V332 Z" fill="url(#acero)" stroke="#141a24" stroke-width="8"/>
    <path d="M82 188 a46 46 0 0 1 46 -42 H384 a46 46 0 0 1 46 42" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="6" stroke-linecap="round"/>
    <rect x="106" y="176" width="300" height="120" rx="60" fill="url(#visor)" stroke="#141a24" stroke-width="8"/>
    <rect x="112" y="304" width="46" height="28" rx="8" fill="url(#rojo)" stroke="#141a24" stroke-width="7"/><rect x="354" y="304" width="46" height="28" rx="8" fill="url(#rojo)" stroke="#141a24" stroke-width="7"/></g>
  <g id="robot-caja"><path d="M66 332 H446 V402 a56 56 0 0 1 -56 56 H122 a56 56 0 0 1 -56 -56 Z" fill="url(#acero2)" stroke="#141a24" stroke-width="8"/>
    <path d="M72 342 H440" stroke="#fff" stroke-opacity=".6" stroke-width="5"/>
    <rect x="112" y="334" width="46" height="34" rx="8" fill="url(#rojo)" stroke="#141a24" stroke-width="7"/><rect x="354" y="334" width="46" height="34" rx="8" fill="url(#rojo)" stroke="#141a24" stroke-width="7"/>
    <rect x="184" y="370" width="144" height="54" rx="16" fill="#141a24"/>${[198, 224, 250, 276, 302].map((x) => `<rect x="${x}" y="381" width="13" height="32" rx="5" fill="url(#acero)"/>`).join('')}
    <circle cx="98" cy="418" r="7" fill="#141a24" fill-opacity=".5"/><circle cx="414" cy="418" r="7" fill="#141a24" fill-opacity=".5"/></g>
</defs></svg>`;

export const robot = `<span class="busto" aria-hidden="true"><span class="robot">
  <span class="caja">${'<i></i>'.repeat(9)}<b></b>
    <svg viewBox="62 326 388 138"><use href="#robot-caja"/></svg>
  </span>
  <span class="cabeza">
    <span class="asa"><i></i><i></i><i></i><i></i><i></i><svg viewBox="0 0 86 42"><path d="M10 44V24A14 14 0 0 1 24 10H62A14 14 0 0 1 76 24V44" fill="none" stroke="#141a24" stroke-width="20"/><path d="M10 44V24A14 14 0 0 1 24 10H62A14 14 0 0 1 76 24V44" fill="none" stroke="#ee4358" stroke-width="12"/><path d="M8 40V24A16 16 0 0 1 24 7.500H62" fill="none" stroke="#ffb3bb" stroke-width="2.500" stroke-linecap="round"/></svg></span>
    <span class="craneo">${'<i></i>'.repeat(9)}</span>
    <span class="oreja izq">${'<i></i>'.repeat(5)}</span><span class="oreja der">${'<i></i>'.repeat(5)}</span>
    <svg viewBox="20 120 472 216"><use href="#robot-cara"/>
      <g class="ojo"><circle cx="186" cy="236" r="47" fill="url(#luz)"/><circle cx="186" cy="236" r="31" fill="url(#iris)"/><circle cx="176" cy="225" r="9" fill="#fff"/></g>
      <g class="ojo"><circle cx="326" cy="236" r="47" fill="url(#luz)"/><circle cx="326" cy="236" r="31" fill="url(#iris)"/><circle cx="316" cy="225" r="9" fill="#fff"/></g>
      <g class="parpados"><rect x="140" y="186" width="92" height="100" rx="46"/><rect x="280" y="186" width="92" height="100" rx="46"/></g>
    </svg>
  </span>
</span></span>`;
