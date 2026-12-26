import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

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
    test('accesible (WCAG 2.2 AA) y sin desplazamiento lateral', async ({ page }) => {
      await page.goto('/');
      await page.evaluate(() => document.querySelectorAll('.cerrado').forEach((c) => c.classList.remove('cerrado')));
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).slice(0, 4).join(' | ')}`)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    });
  });

test('buscar deja solo lo que coincide y saca su cajón', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('¿Qué necesitas hacer?').fill('quiero sacar el texto de unas fotos');
  await expect(page.locator('.tareas li:visible')).not.toHaveCount(0);
  await expect(page.locator('.cajon.abierto')).toHaveCount(1);
  await expect(page.locator('.cajon.abierto')).toHaveAttribute('data-id', 'zarzaparrilla-ocr');
  await page.getByLabel('¿Qué necesitas hacer?').fill('lavadora');
  await expect(page.getByText('Ningún proyecto hace eso todavía.')).toBeVisible();
  await page.getByLabel('¿Qué necesitas hacer?').fill('');
  await expect(page.locator('.cajon.abierto')).toHaveCount(0);
});

test('un cajón del carro lleva a su proyecto y lo abre', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(2600);
  // Desde el cajón de abajo, que al estar abierto no debe tapar al de encima
  await page.locator('.cajon[data-id=zarzaparrilla-ocr]').hover();
  await page.locator('.cajon[data-id=pdf-epub]').click({ timeout: 5000 });
  await expect(page.locator('#pdf-epub')).not.toHaveClass(/cerrado/);
  await expect(page.locator('#pdf-epub')).toBeFocused();
});

test('al bajar se abren todos los cajones', async ({ page }) => {
  await page.goto('/');
  const cajones = page.locator('.herramienta');
  for (let i = 0; i < (await cajones.count()); i++) {
    await cajones.nth(i).evaluate((c) => c.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect(cajones.nth(i)).not.toHaveClass(/cerrado/);
  }
});

test('las demostraciones responden', async ({ page }) => {
  await page.goto('/');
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

test('sin JavaScript se lee todo', async ({ browser }) => {
  const contexto = await browser.newContext({ javaScriptEnabled: false });
  const page = await contexto.newPage();
  await page.goto('http://127.0.0.1:4180/');
  for (const c of await page.locator('.herramienta h3').all()) await expect(c).toBeVisible();
  await contexto.close();
});
