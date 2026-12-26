# 🧰 Web de dmgtools

[![Web](https://img.shields.io/badge/web-dmgtools.github.io-bf1529)](https://dmgtools.github.io)
[![Pruebas](https://github.com/dmgtools/dmgtools.github.io/actions/workflows/publicar.yml/badge.svg?branch=main)](https://github.com/dmgtools/dmgtools.github.io/actions/workflows/publicar.yml)
[![Licencia: MIT](https://img.shields.io/badge/licencia-MIT-2fae9b)](LICENSE)

> ⚠️ **Aviso: úsalo bajo tu propia responsabilidad**
>
> Este proyecto se ofrece «tal cual», sin garantías de ningún tipo. Si lo clonas, lo descargas o lo usas, la
> responsabilidad es solo tuya: en la medida en que lo permita la ley, el autor no responde de los daños, las pérdidas
> de datos ni otros problemas que pueda causar.

La web de [dmgtools](https://github.com/dmgtools) es un carro de herramientas en 3D hecho con CSS. Cada proyecto es un
cajón con una demostración que funciona en la propia página, sus descargas y un enlace a su código.

**👉 Visítala en [dmgtools.github.io](https://dmgtools.github.io)**

[![Portada de la web: un robot metálico sobre un carro de herramientas con un cajón abierto](web/portada.png)](https://dmgtools.github.io)

Es una web estática que se genera con [Node](https://github.com/nodejs/node), sin dependencias. Las de `package.json`
([Playwright](https://github.com/microsoft/playwright) y [axe-core](https://github.com/dequelabs/axe-core)) son solo
para las pruebas.

## ✨ Los proyectos nuevos aparecen solos

Basta con que el repositorio sea público y esté en la organización. La web se revisa **cada seis horas**; para no esperar,
**Actions › Probar y publicar › Run workflow**.

| Sin escribir nada más, el cajón muestra | De dónde sale |
|---|---|
| Nombre y descripción | Del repositorio (`mi-app-nueva` pasa a «Mi app nueva») |
| Icono | Del SVG del repositorio que más parece su icono; si no hay, la inicial |
| Descargas para Windows, macOS, Linux y Android | De los archivos de la última versión publicada |
| Botón para abrirlo en el navegador | De la web indicada en el repositorio, si es `https` |

No salen los forks, los repositorios archivados, `.github`, esta web ni los que lleven el tema `no-mostrar`.
En el carro caben nueve cajones: si hay más proyectos, van los nueve más recientes, y el resto sigue en la página.

## 🎨 Darle ficha y demostración propias

Es opcional. Se crea la carpeta `proyectos/<repositorio>/` con un `ficha.json`; [el de PDF Editable](proyectos/pdf-editable/ficha.json)
sirve de ejemplo. Todos los campos se pueden omitir.

| Campo | Para qué sirve |
|---|---|
| `nombre`, `corto` | Nombre completo, y el abreviado para la etiqueta del carro |
| `resumen`, `hechos` | Descripción, y lista de lo que hace |
| `tareas` | Lo que se puede hacer con él; sale en el buscador |
| `icono` | Ruta del SVG dentro del repositorio del proyecto |
| `color` | Color del cajón (`#rrggbb`); se aclara si el texto no se lee bien encima |
| `orden` | Posición: primero los números más bajos. Sin él, va al final |
| `internet` | Respuesta a «¿Usa internet?» en la tabla de sistemas |
| `para` | Dónde funciona, si no basta con lo que indican las descargas |
| `navegador` | `true` si funciona en el navegador y su web no está en `github.io` |
| `instalar` | Orden de instalación, con botón para copiarla |
| `probar` | Indicación que acompaña a la demostración |
| `oculto` | `true` para que no salga en la web |

La demostración va en la misma carpeta: `demo.html` y, si hacen falta, `demo.css` y `demo.js`. Sus normas:

- Todo el CSS cuelga de `.demo-<repositorio>`, la clase del recuadro que la contiene.
- Nada de atributos `style=` ni código dentro del HTML: la política de seguridad los bloquea.
- Si hay animación, `dmg.sinMovimiento()` indica si el visitante prefiere no verla.
- `dmg.alAbrir('<repositorio>', accion)` ejecuta algo la primera vez que se abre el cajón, o al cargar la página si ya
  estaba a la vista.
- Los ejemplos son inventados, y no se guarda ni se envía nada.

## 🛠️ Probar en local

Con [Node](https://github.com/nodejs/node) 24, la versión que usa la publicación:

```bash
npm run construir    # Crea la web en publico/ con los datos guardados, sin conexión
npm run actualizar   # Igual, pero antes pide los datos a GitHub
npm run ver          # La sirve en http://127.0.0.1:4180
```

Después de cambiar el `icono` de una ficha hace falta `npm run actualizar`. Para las pruebas:

```bash
npm ci                          # Instala las dependencias de desarrollo
npx playwright install chromium # Solo la primera vez
npm test                        # Generador: datos, descargas, seguridad
npm run test:web                # Página: accesibilidad, buscador, cajones y demostraciones
```

> 💡 **Consejo**
>
> Con Google Chrome instalado no hacen falta los navegadores de [Playwright](https://github.com/microsoft/playwright):
> `CANAL=chrome npm run test:web`.

## 🚀 Publicar

1. El repositorio tiene que ser público: con el plan gratuito, GitHub no publica webs de repositorios privados.
2. En **Settings › Pages**, elige **GitHub Actions** como origen.
3. En **Settings › Secrets and variables › Actions › Variables**, crea `PUBLICAR` con el valor `si`.

> ℹ️ **Nota**
>
> Sin la variable `PUBLICAR` se pasan las pruebas, pero no se publica nada. Con ella, cada cambio en `main` se publica si
> las pruebas van bien, además de la revisión de cada seis horas. Para dejar de actualizar la web, bórrala.

## 🔒 Seguridad y privacidad

- **Sin rastreo:** ni cookies, ni analítica, ni peticiones a terceros. La letra y los iconos se sirven desde la propia web.
- **Política de seguridad (CSP) estricta:** solo se cargan archivos de la propia web.
- **Datos de GitHub sin confianza ciega:** el texto se escapa, y la web y las descargas solo se enlazan si son `https`.
- **Si GitHub falla**, la generación se detiene y se queda la web que ya estaba publicada.

## 📄 Licencia

El código tiene licencia [MIT](LICENSE). La letra es [Archivo](https://github.com/Omnibus-Type/Archivo), con licencia
[SIL Open Font License 1.1](web/fuentes/OFL.txt).
