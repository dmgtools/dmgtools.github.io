// La página para comparar: cualquier diseño con cualquier juego de textos. No forma parte de la web publicada.
import { e } from './html.mjs';

const grupo = (titulo, clave, lista) => `<fieldset><legend>${titulo}</legend>${lista.map(([valor, texto]) => `<label><input type="radio" name="${clave}" value="${e(valor)}"><span>${e(texto)}</span></label>`).join('')}</fieldset>`;

export const pagina = (opciones, activa) => `<!DOCTYPE html>
<html lang="es" data-diseno="${activa.diseno}" data-textos="${activa.textos}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Probador de la web de dmgtools</title>
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; frame-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="robots" content="noindex">
<link rel="icon" href="icono.svg" type="image/svg+xml">
<link rel="stylesheet" href="probador.css">
<script src="probador.js" defer></script>
</head>
<body>
<header><h1>Probador</h1>
${grupo('Diseño', 'diseno', opciones.map((o) => [o.numero, `${o.numero}. ${o.diseno}`]))}
${grupo('Textos', 'textos', opciones.filter((o) => o.textos).map((o) => [o.numero, `${o.numero}. ${o.textos.nombre}`]))}
${grupo('Pantalla', 'pantalla', [['ancha', 'Ordenador'], ['movil', 'Móvil']])}
${grupo('Modo', 'modo', [['light', 'Claro'], ['dark', 'Oscuro']])}
<p>Estás viendo <strong id="resumen" role="status"></strong></p></header>
<main><iframe id="vista" title="Vista de la web"></iframe></main>
</body>
</html>
`;
