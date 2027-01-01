# 🧰 Web de dmgtools

[![Web](https://img.shields.io/badge/web-dmgtools.github.io-bf1529)](https://dmgtools.github.io)
[![Pruebas](https://github.com/dmgtools/dmgtools.github.io/actions/workflows/publicar.yml/badge.svg?branch=main)](https://github.com/dmgtools/dmgtools.github.io/actions/workflows/publicar.yml)
[![Licencia: MIT](https://img.shields.io/badge/licencia-MIT-2fae9b)](LICENSE)

> ⚠️ **Aviso: úsalo bajo tu propia responsabilidad**
>
> Este proyecto se ofrece «tal cual», sin garantías de ningún tipo. Si lo clonas, lo descargas o lo usas, la
> responsabilidad es solo tuya: en la medida en que lo permita la ley, el autor no responde de los daños, las pérdidas
> de datos ni otros problemas que pueda causar.

La web de [dmgtools](https://github.com/dmgtools) presenta sus programas: qué hace cada uno, una demostración para probarlo, dónde
funciona, sus descargas y un enlace a su código. Tiene **ocho diseños** ya hechos y se publica uno: ahora, **7. Las láminas**, con los
textos 4 y en modo oscuro.

[![La web de dmgtools: un tablero oscuro con cinco recuadros de color, uno por proyecto](opciones/7-laminas/portada.png)](https://dmgtools.github.io)

**👉 Visítala en [dmgtools.github.io](https://dmgtools.github.io)**

## 🎨 Las ocho opciones

| | |
|---|---|
| [![Un robot metálico sobre un carro de herramientas rojo con un cajón abierto](opciones/1-carro/portada.png)](opciones/1-carro)<br>**1. El carro.** Un carro de herramientas en 3D. Al bajar se abren los cajones, cada uno con su demostración. | [![La frase «Tengo un PDF y quiero cambiarle el texto» sobre fondo rosa](opciones/2-frase/portada.png)](opciones/2-frase)<br>**2. La frase.** Se completa «Tengo … y quiero …». La página toma un color por proyecto y compara el antes y el después. |
| [![Una calle ilustrada con una tienda por proyecto y un robot que pasea](opciones/3-calle/portada.png)](opciones/3-calle)<br>**3. La calle.** Cada proyecto es una tienda. Se entra a probarlo, de día o de noche según el modo del sistema. | [![Un robot despiezado, con una pieza numerada por proyecto](opciones/4-manual/portada.png)](opciones/4-manual)<br>**4. El manual.** Un robot despiezado, un índice con filtros y buscador, fichas con pasos dibujados y tabla de compatibilidad. |

### Diseños de estudio

Más sobrios. Empiezan directamente por el índice de proyectos, sin buscador ni textos de entrada, y todos llevan las demostraciones.
La cabeza del robot va en la barra de arriba, sigue el puntero y abre la boca al ponerlo encima; la barra se esconde al bajar y vuelve al subir.

| | |
|---|---|
| [![Un índice de proyectos sobre verde pino y, al lado, el recibo editable de PDF Editable](opciones/5-catalogo/portada.png)](opciones/5-catalogo)<br>**5. El catálogo.** El índice se queda fijo a la izquierda y señala el proyecto que se está viendo. | [![Los nombres de los cinco proyectos en letra muy grande sobre granate](opciones/6-indice/portada.png)](opciones/6-indice)<br>**6. El índice.** Los nombres llenan la pantalla y cada uno se despliega en su sitio. |
| [![Cinco recuadros de color, cada uno con el dibujo de lo que hace un proyecto](opciones/7-laminas/portada.png)](opciones/7-laminas)<br>**7. Las láminas.** Un tablero de dibujos y, debajo, una lámina a todo el ancho por proyecto, del mismo tono. | [![Un panel gris con un selector de cinco proyectos y una pantalla en el centro](opciones/8-laboratorio/portada.png)](opciones/8-laboratorio)<br>**8. El laboratorio.** Un selector cambia el proyecto del banco de pruebas: descripción, demostración y descargas a la vez. |

### Textos

Los cuatro primeros traen sus textos: **1** Directos, **2** Conversados, **3** De barrio y **4** Precisos. Los de estudio no tienen
propios; en el probador salen con los 4. Cualquier diseño funciona con cualquier juego de textos, así que hay 32 combinaciones.

## 🔀 Cambiar la opción activa

La decide [`activa.json`](activa.json). `diseno` va del 1 al 8 y `textos`, del 1 al 4, sin comillas:

```json
{ "diseno": 7, "textos": 4, "modo": "oscuro" }
```

`modo` es opcional. Con `"oscuro"` o `"claro"`, la web entra siempre en ese modo y lleva un botón para cambiarlo. Sin él, sigue el
modo del sistema. La opción 2 no lo usa, porque solo tiene modo claro.

**Desde la web de GitHub:**

1. Abre [`activa.json`](activa.json) y pulsa el lápiz.
2. Cambia el número de `diseno`, el de `textos` o los dos.
3. Pulsa **Commit changes** y confírmalo en la rama `main`.

La web se publica sola si las pruebas van bien y [la publicación está activada](#-publicar).

**En local:** cambia el archivo, ejecuta `npm run construir` y `npm run ver` para comprobarlo, y sube el cambio a `main`.

Al compartir la web sale la `portada.png` del diseño activo. Es una imagen fija: si cambias los textos, hay que rehacerla. La de la
opción 1 lleva los textos 4; las 2, 3 y 4, los suyos; las de estudio, los 4 en modo oscuro.

### Compararlas antes de decidir

```bash
npm run probador   # Crea todas las combinaciones en probador/ y las sirve en http://127.0.0.1:4180
```

En la barra de arriba se elige el diseño, los textos, la pantalla (ordenador o móvil) y el modo (claro u oscuro). La opción 2 se ve igual en
los dos modos. El probador no cambia `activa.json` ni se publica.

## ✨ Los proyectos nuevos aparecen solos

Basta con que el repositorio sea público y esté en la organización. La web se revisa **cada seis horas**; para no esperar,
**Actions › Probar y publicar › Run workflow**.

| Sin escribir nada más, la web muestra | De dónde sale |
|---|---|
| Nombre y descripción | Del repositorio (`mi-app-nueva` pasa a «Mi app nueva») |
| Icono | Del SVG del repositorio que más parece su icono; si no hay, la inicial |
| Descargas para Windows, macOS, Linux y Android | De los archivos de la última versión publicada |
| Botón para abrirlo en el navegador | De la web indicada en el repositorio, si es `https` |

No salen los forks, los repositorios archivados, `.github`, esta web ni los que lleven el tema `no-mostrar`.
Los nuevos llevan su icono o un dibujo general, según la opción. En el carro de la opción 1 caben nueve cajones: si hay más
proyectos, van los nueve más recientes, y el resto sigue en la página.

## 🗂️ Darle ficha y demostración propias

Es opcional. Se crea la carpeta `proyectos/<repositorio>/` con un `ficha.json`; [el de PDF Editable](proyectos/pdf-editable/ficha.json)
sirve de ejemplo. Todos los campos se pueden omitir.

| Campo | Para qué sirve |
|---|---|
| `nombre`, `corto` | Nombre completo, y el abreviado para rótulos e índices |
| `resumen`, `hechos` | Descripción, y lista de lo que hace |
| `tareas` | Lo que se puede hacer con él; lo usan los buscadores |
| `icono` | Ruta del SVG dentro del repositorio del proyecto |
| `color` | Color del cajón en la opción 1 (`#rrggbb`); se aclara si el texto no se lee bien encima |
| `orden` | Posición: primero los números más bajos. Sin él, va al final |
| `internet` | Para qué usa internet; sale junto a los sistemas |
| `sinInternet` | `true` si hace su trabajo sin conexión; lo usa el filtro «Sin internet» de la opción 4 |
| `para` | Dónde funciona, si no basta con lo que indican las descargas |
| `notas` | Aclaración para un sistema en la tabla, como `{ "Android": "PWA" }`; sale en los diseños 5 a 8 |
| `navegador` | `true` si funciona en el navegador y su web no está en `github.io` |
| `instalar` | Orden de instalación, con botón para copiarla |
| `probar` | Indicación que acompaña a la demostración |
| `oculto` | `true` para que no salga en la web |

### Textos para cada opción

Los de `ficha.json` son los de la opción 1. Las demás llevan los suyos (`resumen`, `tareas` y `hechos`) en `fichas`, dentro de
su `textos.json`. Si a un proyecto le faltan, se usan los de su ficha y, si no tiene, los datos de GitHub.

> ❗ **Importante**
>
> Al crear la carpeta de un proyecto, añádelo también a `fichas` en los `textos.json` de las opciones 2, 3 y 4. La web se
> genera sin ellos, pero `npm test` los exige.

### Demostración

La usan las opciones 1, 3 y las de estudio (5 a 8). Va en la misma carpeta: `demo.html` y, si hacen falta, `demo.css` y `demo.js`. Sus normas:

- Todo el CSS cuelga de `.demo-<repositorio>`, la clase del recuadro que la contiene.
- Nada de atributos `style=` ni código dentro del HTML: la política de seguridad los bloquea.
- Si hay animación, `dmg.sinMovimiento()` indica si el visitante prefiere no verla.
- `dmg.alAbrir('<repositorio>', accion)` ejecuta algo al abrir el cajón (opción 1, una sola vez) o al entrar en la tienda
  (opción 3, cada vez). En las de estudio, la primera vez que se ve.
- Los ejemplos son inventados, y no se guarda ni se envía nada.

## ➕ Añadir otra opción

Crea `opciones/9-<nombre>/`. El número de la carpeta es el que se pone en `activa.json`.

| Archivo | Qué lleva |
|---|---|
| `plantilla.mjs` | Exporta `nombre`, `pagina(proyectos, textos)` y `estilosDeProyectos(proyectos)` |
| `estilos.css`, `web.js` | El aspecto y el comportamiento |
| `textos.json` | Opcional. Sus textos, con las mismas claves que los demás, y `fichas` con un texto por proyecto. Sin él se usan los 4 |
| `portada.png` | Imagen de 1280 × 640, que también sale al compartir la web |
| `fuentes/` | Las letras en `.woff2`, con su licencia |

- `plantilla.mjs` también puede exportar `usaBase = true`, para partir de `comun/base.css`, y `usaDemos = true`, para incluir
  las demostraciones. Con `usaEstudio = true` se añaden `comun/estudio.css` y `comun/estudio.js`: la barra con el robot y el banco de
  las demostraciones.
- Las frases propias de un diseño, como las que hablan de cajones o tiendas, van en su plantilla, no en `textos.json`. Así
  cualquier combinación se lee bien.
- El probador y `npm test` la incluyen solos. Para `npm run test:web`, añádela a `DISENOS` en
  [`pruebas/web.spec.mjs`](pruebas/web.spec.mjs).

## 🛠️ Probar en local

Es una web estática que se genera con [Node](https://github.com/nodejs/node), sin dependencias. Las de `package.json`
([Playwright](https://github.com/microsoft/playwright) y [axe-core](https://github.com/dequelabs/axe-core)) son solo
para las pruebas.

Con [Node](https://github.com/nodejs/node) 24, la versión que usa la publicación:

```bash
npm run construir    # Crea la opción activa en publico/ con los datos guardados, sin conexión
npm run actualizar   # Igual, pero antes pide los datos a GitHub
npm run ver          # La sirve en http://127.0.0.1:4180
```

Después de cambiar el `icono` de una ficha hace falta `npm run actualizar`. Para las pruebas:

```bash
npm ci                          # Instala las dependencias de desarrollo
npx playwright install chromium # Solo la primera vez
npm test                        # Generador: datos, descargas, seguridad y las 32 combinaciones
npm run test:web                # Los ocho diseños: accesibilidad, buscadores y demostraciones
```

> 💡 **Consejo**
>
> Con Google Chrome instalado no hacen falta los navegadores de [Playwright](https://github.com/microsoft/playwright):
> `CANAL=chrome npm run test:web`.
>
> Cierra antes `npm run ver` y `npm run probador`: usan la misma dirección, y las pruebas se harían sobre lo que tengan abierto.

## 🚀 Publicar

1. El repositorio tiene que ser público: con el plan gratuito, GitHub no publica webs de repositorios privados.
2. En **Settings › Pages**, elige **GitHub Actions** como origen.
3. En **Settings › Secrets and variables › Actions › Variables**, crea `PUBLICAR` con el valor `si`.

> ℹ️ **Nota**
>
> Sin la variable `PUBLICAR` se pasan las pruebas, pero no se publica nada. Con ella, cada cambio en `main` se publica si
> las pruebas van bien, además de la revisión de cada seis horas, que también las pasa. Si fallan, se queda la web que ya
> estaba publicada. Para dejar de actualizarla, borra la variable.

## 🔒 Seguridad y privacidad

- **Sin rastreo:** ni cookies, ni analítica, ni peticiones a terceros. Las letras y los iconos se sirven desde la propia web. Lo único
  que se guarda, y solo en el navegador, es el modo claro u oscuro si se cambia con el botón.
- **Política de seguridad (CSP) estricta:** solo se cargan archivos de la propia web.
- **Datos de GitHub sin confianza ciega:** el texto se escapa, y la web y las descargas solo se enlazan si son `https`.
- **Si GitHub falla**, la generación se detiene y se queda la web que ya estaba publicada.

## 📄 Licencia

El código tiene licencia [MIT](LICENSE). Las letras, SIL Open Font License 1.1:

| Opción | Letra | Licencia |
|---|---|---|
| 1. El carro | [Archivo](https://github.com/Omnibus-Type/Archivo) | [OFL.txt](opciones/1-carro/fuentes/OFL.txt) |
| 2. La frase | [Young Serif](https://github.com/noirblancrouge/YoungSerif) | [OFL-young-serif.txt](opciones/2-frase/fuentes/OFL-young-serif.txt) |
| 2. La frase | [Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk) | [OFL-schibsted.txt](opciones/2-frase/fuentes/OFL-schibsted.txt) |
| 3. La calle | [Bungee](https://github.com/djrrb/Bungee) | [OFL-bungee.txt](opciones/3-calle/fuentes/OFL-bungee.txt) |
| 3. La calle | [Overpass](https://github.com/RedHatOfficial/Overpass) | [OFL-overpass.txt](opciones/3-calle/fuentes/OFL-overpass.txt) |
| 4. El manual | [B612](https://github.com/polarsys/b612) | [OFL-b612.txt](opciones/4-manual/fuentes/OFL-b612.txt) |
| 5. El catálogo | [Instrument Sans](https://github.com/Instrument/instrument-sans) | [OFL.txt](opciones/5-catalogo/fuentes/OFL.txt) |
| 6. El índice | [Literata](https://github.com/googlefonts/literata) | [OFL.txt](opciones/6-indice/fuentes/OFL.txt) |
| 7. Las láminas | [Mona Sans](https://github.com/github/mona-sans) | [OFL.txt](opciones/7-laminas/fuentes/OFL.txt) |
| 8. El laboratorio | [Barlow](https://github.com/jpt/barlow) | [OFL.txt](opciones/8-laboratorio/fuentes/OFL.txt) |
