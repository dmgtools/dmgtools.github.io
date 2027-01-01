# 🧰 Reglas de este proyecto

Web de la organización dmgtools (`https://dmgtools.github.io`). Estática, generada con
[Node](https://github.com/nodejs/node) **sin dependencias**; las de `package.json` son solo para las pruebas. Cómo se usa está
en `README.md`.

## 🗂️ Cómo está hecho

- `github.mjs` lee los repositorios públicos → `datos/`; `proyecto.mjs` los une con `proyectos/<repo>/ficha.json` y con los
  textos elegidos; la `plantilla.mjs` de la opción escribe el HTML; `construir.mjs` lo junta todo en `publico/`.
- `activa.json` dice qué se publica: `diseno` y `textos`, por separado, y `modo` (`oscuro` o `claro`), que es opcional. No lo
  cambies si no te lo piden. Con `modo` se añaden `comun/modo.css` y `comun/modo.js`, el botón para cambiarlo, salvo en los diseños
  que exportan `soloClaro` (2).
- `opciones/<número>-<nombre>/`: un diseño completo (`plantilla.mjs`, `estilos.css`, `web.js`, `textos.json`, `portada.png` y
  `fuentes/`). Los dibujos están en `escenas.mjs` (2), `tiendas.mjs` (3) y `dibujos.mjs` (4 y 7). Los
  diseños 5 a 8 no tienen `textos.json`: se enseñan con los textos 4 (`TEXTOS_POR_DEFECTO`).
- `comun/`: `html.mjs` (piezas de HTML y cabecera) y `base.js` van en todas; `base.css`, en las que exportan `usaBase` (2 a
  8). El CSS y el JavaScript de las demostraciones se añaden si exportan `usaDemos` (1, 3 y 5 a 8).
- **Diseños de estudio (5 a 8):** exportan `usaEstudio` y comparten `comun/estudio.mjs`, `.css` y `.js` (barra que se esconde, robot,
  banco de las demostraciones, tabla y pie) y `comun/robot.mjs`. Cada uno pone sus colores en variables. Lo que se cambie ahí se mira
  en los cuatro.
- `npm run probador` crea todas las combinaciones en `probador/`, y en `probador/activa/` la web tal como se publica, y las sirve.
  Sus archivos son los `comun/probador*`.
- `publico/` y `probador/` se generan: no se editan ni se suben a git.
- **Un proyecto nuevo sale solo en todas.** Sus datos y textos van en su ficha y en `fichas`, nunca en la plantilla. Un
  dibujo propio es opcional y va en el archivo de dibujos; sin él, cada opción tiene uno general, que no se puede quitar.

## ✍️ Textos

- **Cualquier diseño tiene que leerse bien con cualquier juego de textos.** Los `textos.json` tienen las mismas claves y el
  mismo número de bloques en `comun`; si añades una clave, va en todos.
- Lo que solo tiene sentido en un diseño (cajones, tiendas, piezas) se escribe en su plantilla, no en `textos.json`.
- La opción 1 usa los textos de `ficha.json` y no tiene `fichas`. En las 2, 3 y 4, `fichas` lleva un texto por cada carpeta de
  `proyectos/`: `npm test` falla si falta o sobra uno.
- Cada juego tiene su tono: 1 Directos, 2 Conversados, 3 De barrio, 4 Precisos. Cambia el tono, no lo que hace el programa.
- Lo que diga una ficha tiene que estar en la documentación de ese proyecto. No se inventan cifras ni funciones.
- Todos los juegos afirman que los documentos no se suben. Vale para los proyectos actuales: si se publica uno que suba algo,
  hay que cambiarlo en los cuatro.

## 🎨 Diseño de cada opción

- **1. El carro:** rojo lacado, grafito y un color por cajón; una sola letra,
  [Archivo](https://github.com/Omnibus-Type/Archivo). Sin rótulos en mayúsculas ni numeración.
- **2. La frase:** un color plano por proyecto que llena la página y tinta morada;
  [Young Serif](https://github.com/noirblancrouge/YoungSerif) y
  [Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk). Solo modo claro.
- **3. La calle:** ilustración plana, de día en modo claro y de noche en oscuro; [Bungee](https://github.com/djrrb/Bungee) en los
  rótulos y [Overpass](https://github.com/RedHatOfficial/Overpass) en lo demás.
- **4. El manual:** dibujo a línea en tinta azul con un acento naranja; en oscuro, plano azul con acento amarillo; solo
  [B612](https://github.com/polarsys/b612).
- **5 a 8, de estudio:** tienen que parecer de un estudio de programación consolidado, nada infantil. Lo pidió el usuario: empiezan por
  el índice de proyectos, sin buscador, titular ni lema; el robot, solo en la barra; y las demostraciones, sin nada torcido.
  - **5. El catálogo:** verde pino y ámbar; [Instrument Sans](https://github.com/Instrument/instrument-sans).
  - **6. El índice:** una sola tinta, granate; [Literata](https://github.com/googlefonts/literata).
  - **7. Las láminas:** ocho tonos hondos de la misma luz, por orden y no por proyecto, y un tablero sin huecos en la
    última fila; [Mona Sans](https://github.com/github/mona-sans).
  - **8. El laboratorio:** gris de aparato, pantalla de grafito y piloto ámbar; [Barlow](https://github.com/jpt/barlow).

En el carro, el enlace de cada cajón no se mueve; se mueve `.movil`, su interior. Si no, un cajón abierto tapa a sus vecinos.

## 📏 Normas

- **CSP estricta:** ni `style=`, ni `<style>`, ni código en el HTML. Los colores de cada proyecto van en clases `.p0`, `.p1`…
- Todo texto que viene de GitHub, de una ficha o de `textos.json` pasa por `e()`; todo enlace, por `enlaceSeguro()`.
- Las demostraciones usan ejemplos inventados y no guardan ni envían nada. Tienen que funcionar en las opciones 1, 3 y 5 a 8.
- Las clases de una demostración (`.mosaico`, `.foto`, `.hoja`…) no se usan en las plantillas ni en `estudio.css` para otra cosa.
- El movimiento respeta `prefers-reduced-motion`, y sin JavaScript se tiene que leer todo.
- El autor público es `dmgtools`. Ningún nombre personal, correo ni ruta del equipo.

## ✅ Antes de dar algo por hecho

1. `npm test`: prueba todas las opciones con todos los textos.
2. `npm run test:web`: prueba todos los diseños en el navegador (con `CANAL=chrome` si faltan los de
   [Playwright](https://github.com/microsoft/playwright)). Cierra antes `npm run ver` y `npm run probador`: comparten el
   puerto 4180 y se probaría lo que tengan abierto.
3. Mira capturas de la opción cambiada en escritorio y móvil, en claro y en oscuro. Si has tocado `comun/`, una ficha o una
   demostración, mira todas las que lo usan.
4. Si cambia la portada de una opción, rehaz su `portada.png` (1280 × 640).

`pruebas/web.spec.mjs` cuenta con los cinco proyectos de `datos/`: si cambian al ejecutar `npm run actualizar`, ajústalo.
Una opción nueva se añade a su lista `DISENOS`.
