# 🧰 Reglas de este proyecto

Web de la organización dmgtools (`https://dmgtools.github.io`). Estática, generada con Node **sin dependencias**; las de
`package.json` son solo para las pruebas. Cómo se usa está en `README.md`.

## Cómo está hecho

- `github.mjs` lee los repositorios públicos → `datos/`; `proyecto.mjs` los une con `proyectos/<repo>/ficha.json`;
  `plantilla.mjs` escribe el HTML; `construir.mjs` lo junta todo en `publico/` (no se sube a git).
- `web/estilos.css` y `web/web.js` son los generales. Los de cada demostración se les añaden al construir.
- **Un proyecto nuevo sale solo.** No escribas nada en la plantilla para un proyecto concreto: va en su ficha.

## Normas

- **CSP estricta:** ni `style=`, ni `<style>`, ni código en el HTML. Los colores de cada proyecto van en clases `.p0`, `.p1`…
- Todo texto que viene de GitHub o de una ficha pasa por `e()`; todo enlace, por `enlaceSeguro()`.
- Lo que diga una ficha tiene que estar en la documentación de ese proyecto. No se inventan cifras ni funciones.
- Las demostraciones usan ejemplos inventados y no guardan ni envían nada.
- La frase «Tus documentos no se suben» vale para los proyectos actuales. Si se publica uno que suba algo, hay que cambiarla.
- Diseño: rojo lacado, grafito y un color por cajón; una sola letra (Archivo). Sin rótulos en mayúsculas ni numeración.
- El enlace de cada cajón del carro no se mueve; se mueve `.movil`, su interior. Si no, un cajón abierto tapa a sus vecinos.
- El movimiento respeta `prefers-reduced-motion`, y sin JavaScript se tiene que leer todo.
- El autor público es `dmgtools`. Ningún nombre personal, correo ni ruta del equipo.

## Antes de dar algo por hecho

`npm test` y `npm run test:web` (con `CANAL=chrome` si faltan los navegadores de Playwright), y mirar capturas en
escritorio y móvil. Si cambia la portada, rehacer `web/portada.png` (1280 × 640).
