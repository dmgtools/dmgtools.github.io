import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';

// Se prueba sobre probador/, que tiene los cuatro diseños y, en activa/, la web tal como se publica
const DISENOS = { carro: '/1/', frase: '/2/', calle: '/3/', manual: '/4/', publicada: '/activa/' };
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
      await page.evaluate(() => document.querySelectorAll('.cerrado').forEach((c) => c.classList.remove('cerrado')));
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
  await expect(page.locator('.tienda:not(.cerrada)')).toHaveCount(2);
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
  await expect(page.locator('.indice li:visible')).toHaveCount(6);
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
    await expect(titulos).toHaveCount(6);
    for (const t of await titulos.all()) await expect(t).toBeVisible();
    await contexto.close();
  });
