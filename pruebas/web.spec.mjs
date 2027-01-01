import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { acciones } from '../comun/html.mjs';

// Se prueba sobre probador/, que tiene todos los diseños y, en activa/, la web tal como se publica
const DISENOS = { carro: '/1/', frase: '/2/', calle: '/3/', manual: '/4/', catalogo: '/5/', indice: '/6/', laminas: '/7/', laboratorio: '/8/', publicada: '/activa/' };
const DE_ESTUDIO = ['catalogo', 'indice', 'laminas', 'laboratorio'];
const axe = async (page) => {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
  return violations.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target} ${n.any[0]?.message ?? ''}`).slice(0, 4).join(' | ')}`);
};

let errores;
test.beforeEach(async ({ page }) => {
  errores = [];
  page.on('pageerror', (e) => errores.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errores.push(m.text()));
});
test.afterEach(() => expect(errores).toEqual([]));

for (const [nombre, opciones] of Object.entries({
  'escritorio claro': { viewport: { width: 1366, height: 800 }, colorScheme: 'light' },
  'escritorio oscuro': { viewport: { width: 1366, height: 800 }, colorScheme: 'dark' },
  'móvil claro': { viewport: { width: 320, height: 700 }, colorScheme: 'light' },
  'móvil oscuro': { viewport: { width: 390, height: 844 }, colorScheme: 'dark' },
}))
  test.describe(nombre, () => {
    test.use({ ...opciones, contextOptions: { reducedMotion: 'reduce' } });
    for (const [diseno, ruta] of Object.entries(DISENOS)) test(`${diseno}: accesible (WCAG 2.2 AA) y sin desplazamiento lateral`, async ({ page }) => {
      await page.goto(ruta);
      await page.evaluate(() => {
        document.querySelectorAll('.cerrado').forEach((c) => c.classList.remove('cerrado'));
        document.querySelectorAll('.indice details').forEach((d) => { d.open = true; });
      });
      expect(await axe(page)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    });
  });

test('carro: buscar deja solo lo que coincide y saca su cajón', async ({ page }) => {
  await page.goto(DISENOS.carro);
  await page.getByLabel('¿Qué necesitas hacer?').fill('quiero sacar el texto de unas fotos');
  await expect(page.locator('.tareas li:visible')).not.toHaveCount(0);
  await expect(page.locator('.cajon.abierto')).toHaveCount(1);
  await expect(page.locator('.cajon.abierto')).toHaveAttribute('data-id', 'zarzaparrilla-ocr');
  await page.getByLabel('¿Qué necesitas hacer?').fill('lavadora');
  await expect(page.getByText('Ningún proyecto hace eso todavía.')).toBeVisible();
  await page.getByLabel('¿Qué necesitas hacer?').fill('');
  await expect(page.locator('.cajon.abierto')).toHaveCount(0);
});

test('carro: un cajón del carro lleva a su proyecto y lo abre', async ({ page }) => {
  await page.goto(DISENOS.carro);
  await page.waitForTimeout(2600);
  // Desde el cajón de abajo, que al estar abierto no debe tapar al de encima
  await page.locator('.cajon[data-id=zarzaparrilla-ocr]').hover();
  await page.locator('.cajon[data-id=pdf-epub]').click({ timeout: 5000 });
  await expect(page.locator('#pdf-epub')).not.toHaveClass(/cerrado/);
  await expect(page.locator('#pdf-epub')).toBeFocused();
});

test('carro: al bajar se abren todos los cajones', async ({ page }) => {
  await page.goto(DISENOS.carro);
  const cajones = page.locator('.herramienta');
  for (let i = 0; i < (await cajones.count()); i++) {
    await cajones.nth(i).evaluate((c) => c.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect(cajones.nth(i)).not.toHaveClass(/cerrado/);
  }
});

test('carro: las demostraciones responden', async ({ page }) => {
  await page.goto(DISENOS.carro);
  const recibo = page.locator('#pdf-editable');
  await recibo.locator('.g').fill('Bicis de Ana');
  await expect(recibo.locator('.archivo')).toContainText('recibo-editable.pdf');
  await page.getByLabel('Tamaño de la letra').fill('200');
  await expect(page.locator('#pdf-epub .archivo')).toContainText('se sale');
  const cartelera = page.locator('#recomendador-series');
  const antes = await cartelera.locator('.posteres').innerText();
  await cartelera.getByRole('button', { name: 'Serie' }).click();
  await expect(cartelera.locator('.posteres')).not.toHaveText(antes);
});

// ----- La frase
test('frase: cada cosa que se tiene lleva a lo que se puede hacer con ella', async ({ page }) => {
  await page.goto(DISENOS.frase);
  await page.locator('[data-tengo].hueco').click();
  await page.locator('#lista-tengo').getByRole('button', { name: 'una foto con texto' }).click();
  await expect(page.locator('.resultado:visible')).toHaveCount(1);
  await expect(page.locator('.resultado:visible')).toHaveId('zarzaparrilla-ocr');
  // Con un PDF se pueden hacer varias cosas: pregunta cuál
  await page.locator('[data-tengo].hueco').click();
  await page.locator('#lista-tengo').getByRole('button', { name: 'un PDF', exact: true }).click();
  await expect(page.locator('#lista-quiero')).toBeVisible();
  expect(await axe(page)).toEqual([]);
  await page.locator('#lista-quiero').getByRole('button', { name: 'leerlo en el móvil' }).click();
  await expect(page.locator('.resultado:visible')).toHaveId('pdf-epub');
});

test('frase: el botón de sorpresa cambia la frase y la lista lleva a cada proyecto', async ({ page }) => {
  await page.goto(DISENOS.frase);
  const antes = await page.locator('.frase').innerText();
  await page.getByRole('button', { name: 'Sorpréndeme' }).click();
  await expect(page.locator('.frase')).not.toHaveText(antes);
  await page.locator('.todo a').last().click();
  await expect(page.locator('.resultado:visible')).toHaveId('recomendador-series');
});

// ----- La calle
test('calle: buscar baja la persiana de las que no lo tienen', async ({ page }) => {
  await page.goto(DISENOS.calle);
  await page.locator('#buscar').fill('subtítulos');
  await expect(page.locator('.tienda:not(.cerrada)')).toHaveCount(1);
  await page.locator('#buscar').fill('lavadora');
  await expect(page.locator('.tienda:not(.cerrada)')).toHaveCount(0);
  await expect(page.locator('#cuantos')).toHaveText('Eso aún no se arregla por aquí.');
});

for (const colorScheme of ['light', 'dark'])
  test(`calle: se entra en cada tienda, se prueba y se sale (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await page.goto(DISENOS.calle);
    await page.locator('.tienda').first().click();
    const dentro = page.locator('.dentro');
    await dentro.locator('.g').fill('Bicis de Ana');
    await expect(dentro.locator('.archivo')).toContainText('recibo-editable.pdf');
    for (let i = 0; i < (await page.locator('.tienda').count()); i++) {
      await expect(dentro.locator('.interior')).toHaveCount(1);
      expect(await axe(page)).toEqual([]);
      await dentro.getByRole('button', { name: 'Tienda siguiente' }).click();
    }
    await expect(dentro.locator('.interior')).toHaveId('pdf-editable');
    await page.keyboard.press('Escape');
    await expect(dentro).toBeHidden();
    await expect(page.locator('.tienda').first()).toBeFocused();
    await expect(page.locator('.interiores .interior')).toHaveCount(await page.locator('.tienda').count());
  });

test('calle: una dirección con el nombre del proyecto abre su tienda', async ({ page }) => {
  await page.goto(`${DISENOS.calle}#zarzaparrilla-ocr`);
  await expect(page.locator('.dentro .interior')).toHaveId('zarzaparrilla-ocr');
});

// ----- El manual
test('manual: los filtros se suman y el teclado cambia de ficha', async ({ page }) => {
  await page.goto(DISENOS.manual);
  await page.getByRole('button', { name: 'Linux', exact: true }).click();
  await page.getByRole('button', { name: 'Sin internet' }).click();
  await expect(page.locator('.indice li:visible')).toHaveCount(2);
  await expect(page.locator('.ficha:visible')).toHaveId('pdf-epub');
  await page.keyboard.press('/');
  await expect(page.locator('#buscar')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('.ficha:visible')).toHaveId('zarzaparrilla-ocr');
  // Un enlace a un programa que el filtro esconde quita el filtro
  await page.locator('tbody a').last().click();
  await expect(page.locator('.ficha:visible')).toHaveId('recomendador-series');
  await expect(page.locator('.indice li:visible')).toHaveCount(5);
});

test('manual: todas las fichas son accesibles y las piezas del robot llevan a ellas', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(DISENOS.manual);
  for (const pieza of await page.locator('.pieza').all()) {
    await pieza.locator('.globo').click();
    await expect(page.locator('.ficha:visible')).toHaveId(await pieza.getAttribute('data-id'));
    expect(await axe(page)).toEqual([]);
  }
  await page.getByRole('button', { name: 'Montar el robot' }).click();
  await expect(page.getByRole('button', { name: 'Desmontar el robot' })).toBeVisible();
});

// ----- La orden de instalación de una ficha. Ningún proyecto la usa ahora: se añade una inventada a la página
test('el botón de copiar copia la orden de instalación', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const orden = 'instalar "mi-app" --global';
  await page.route(`**${DISENOS.catalogo}`, async (ruta) => {
    const respuesta = await ruta.fetch();
    await ruta.fulfill({ response: respuesta, body: (await respuesta.text()).replace('</main>', `${acciones({ instalar: orden, descargas: [] })}</main>`) });
  });
  await page.goto(DISENOS.catalogo);
  await page.getByRole('button', { name: 'Copiar' }).click();
  await expect(page.getByRole('button', { name: 'Copiado' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(orden);
});

// ----- Los diseños de estudio: 5 a 8
for (const diseno of DE_ESTUDIO) {
  test(`${diseno}: la barra se esconde al bajar y vuelve al subir`, async ({ page }) => {
    await page.goto(DISENOS[diseno]);
    const barra = page.locator('.barra');
    await expect(barra).toBeInViewport();
    await page.mouse.move(600, 400);
    await page.mouse.wheel(0, 700);
    await expect(barra).not.toBeInViewport();
    await page.mouse.wheel(0, -150);
    await expect(barra).toBeInViewport();
    await expect.poll(async () => (await barra.boundingBox()).y).toBe(0);
    // Con el teclado también vuelve, para no dejar el foco fuera de la vista
    await page.mouse.wheel(0, 700);
    await expect(barra).not.toBeInViewport();
    await page.locator('.marca').focus();
    await expect(barra).toBeInViewport();
  });

  test(`${diseno}: el robot sigue el puntero, y se queda quieto si se pide menos movimiento`, async ({ page }) => {
    await page.goto(DISENOS[diseno]);
    const mirada = () => page.evaluate(() => [parseFloat(document.querySelector('.robot').style.getPropertyValue('--giro')), parseFloat(document.querySelector('.ojo').style.getPropertyValue('--mx'))]);
    await page.mouse.move(1, 300);
    await expect.poll(async () => (await mirada())[0]).toBeLessThan(-15);
    expect((await mirada())[1]).toBeLessThan(0);
    await page.mouse.move(1270, 300);
    await expect.poll(async () => (await mirada())[0]).toBeGreaterThan(15);
    expect((await mirada())[1]).toBeGreaterThan(0);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const antes = await mirada();
    await page.mouse.move(1, 300);
    await page.waitForTimeout(150);
    expect(await mirada()).toEqual(antes);
  });

  test(`${diseno}: el robot abre la boca con el puntero encima y la cierra al salir`, async ({ page }) => {
    await page.goto(DISENOS[diseno]);
    // La tapa gira 26 grados hacia atrás, como en el carro
    const tapa = () => page.locator('.cabeza').evaluate((c) => Math.round(Math.asin(new DOMMatrix(getComputedStyle(c).transform).m23) * 180 / Math.PI));
    await page.mouse.move(600, 400);
    expect(await tapa()).toBe(0);
    await page.locator('.busto').hover();
    await expect.poll(tapa).toBe(26);
    await page.mouse.move(600, 400);
    await expect.poll(tapa).toBe(0);
  });

  test(`${diseno}: desde el índice se llega a cada proyecto y su demostración responde`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(DISENOS[diseno]);
    const ir = async (id) => {
      await (diseno === 'indice' ? page.locator(`#${id} summary`) : page.locator(`#proyectos a[href="#${id}"]`)).click();
      await expect(page.locator(`#${id} .demo`)).toBeVisible();
      return page.locator(`#${id}`);
    };
    const recibo = await ir('pdf-editable');
    await recibo.locator('.g').fill('Bicis de Ana');
    await expect(recibo.locator('.archivo')).toContainText('recibo-editable.pdf');
    const libro = await ir('pdf-epub');
    await libro.getByLabel('Tamaño de la letra').fill('200');
    await expect(libro.locator('.archivo')).toContainText('se sale');
    const ocr = await ir('zarzaparrilla-ocr');
    await ocr.getByRole('button', { name: '.txt' }).click();
    await expect(ocr.locator('.resultado')).not.toContainText('#');
    const subtitulos = await ir('bajar-subtitulos-esp-app');
    await subtitulos.getByRole('button', { name: 'Latino' }).click();
    await expect(subtitulos.locator('.sub')).toContainText('celular');
    const cartelera = await ir('recomendador-series');
    await cartelera.getByRole('button', { name: 'Serie' }).click();
    await expect(cartelera.locator('.posteres')).toContainText('Dark');
  });
}

test('catalogo: el índice señala el proyecto que se está viendo', async ({ page }) => {
  await page.goto(DISENOS.catalogo);
  await expect(page.locator('.panel [aria-current]')).toHaveAttribute('href', '#pdf-editable');
  await page.locator('#zarzaparrilla-ocr').evaluate((p) => p.scrollIntoView({ behavior: 'instant' }));
  await expect(page.locator('.panel [aria-current]')).toHaveAttribute('href', '#zarzaparrilla-ocr');
});

test('indice: se abre uno cada vez, todos a la vez y desde la tabla', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(DISENOS.indice);
  await page.locator('#pdf-epub summary').click();
  await page.locator('#recomendador-series summary').click();
  await expect(page.locator('.indice details[open]')).toHaveCount(1);
  await expect(page.locator('#recomendador-series summary')).toBeInViewport();
  await page.getByRole('button', { name: 'Abrir todos' }).click();
  await expect(page.locator('.indice details[open]')).toHaveCount(5);
  await page.getByRole('button', { name: 'Cerrar todos' }).click();
  await page.locator('tbody a').nth(2).click();
  await expect(page.locator('.indice details[open]')).toHaveCount(1);
  await expect(page.locator('#zarzaparrilla-ocr summary')).toBeFocused();
});

for (const colorScheme of ['light', 'dark'])
  test(`laboratorio: cada proyecto es accesible en el banco (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await page.goto(DISENOS.laboratorio);
    for (const tecla of await page.locator('.selector a').all()) {
      await tecla.click();
      await expect(page.locator('.proyecto:visible')).toHaveCount(1);
      await expect(page.locator('.proyecto:visible')).toHaveId((await tecla.getAttribute('href')).slice(1));
      expect(await axe(page)).toEqual([]);
    }
  });

test('laboratorio: las flechas, la tabla y el botón de volver cambian de proyecto', async ({ page }) => {
  await page.goto(`${DISENOS.laboratorio}#pdf-epub`);
  const visible = page.locator('.proyecto:visible');
  await expect(visible).toHaveId('pdf-epub');
  await page.locator('.selector a').nth(1).focus();
  await page.keyboard.press('ArrowRight');
  await expect(visible).toHaveId('zarzaparrilla-ocr');
  await page.locator('tbody a').last().click();
  await expect(visible).toHaveId('recomendador-series');
  await page.goBack();
  await expect(visible).toHaveId('zarzaparrilla-ocr');
});

// ----- La web publicada
const { diseno: disenoActivo, modo } = JSON.parse(readFileSync(new URL('../activa.json', import.meta.url), 'utf8'));
for (const colorScheme of ['light', 'dark'])
  test(`publicada: entra en el modo de activa.json, se cambia y lo recuerda (sistema en ${colorScheme})`, async ({ page }) => {
    test.skip(!modo || disenoActivo === 2, 'sin modo de entrada');
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await page.goto(DISENOS.publicada);
    const [entrada, otro] = modo === 'oscuro' ? ['dark', 'light'] : ['light', 'dark'];
    const boton = page.locator('.cambiar-modo');
    await expect(page.locator('html')).toHaveCSS('color-scheme', entrada);
    await expect(boton).toHaveText(entrada === 'dark' ? 'Modo claro' : 'Modo oscuro');
    await boton.click();
    await expect(page.locator('html')).toHaveCSS('color-scheme', otro);
    await expect(boton).toHaveText(otro === 'dark' ? 'Modo claro' : 'Modo oscuro');
    await page.evaluate(() => document.querySelectorAll('.cerrado').forEach((c) => c.classList.remove('cerrado')));
    expect(await axe(page)).toEqual([]);
    await page.reload();
    await expect(page.locator('html')).toHaveCSS('color-scheme', otro);
  });

// ----- El probador
test('probador: combina diseño, textos y modo, y lo recuerda', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.getByLabel('4. El manual').check();
  await page.getByLabel('2. Conversados').check();
  await page.getByLabel('Oscuro').check();
  const marco = page.frameLocator('#vista');
  await expect(marco.locator('h1')).toHaveText('Dime qué tienes y te digo con qué se arregla');
  await expect(marco.locator('.indice')).toBeVisible();
  await expect(marco.locator('body')).toHaveCSS('background-color', 'rgb(20, 48, 184)');
  await page.reload();
  await expect(page.locator('#resumen')).toHaveText('diseño 4 con textos 2');
});

for (const [diseno, ruta] of Object.entries(DISENOS))
  test(`${diseno}: sin JavaScript se lee todo`, async ({ browser }) => {
    const contexto = await browser.newContext({ javaScriptEnabled: false });
    const page = await contexto.newPage();
    await page.goto(`http://127.0.0.1:4180${ruta}`);
    const titulos = page.locator('article [id^="t-"]');
    await expect(titulos).toHaveCount(5);
    for (const t of await titulos.all()) await expect(t).toBeVisible();
    await contexto.close();
  });
