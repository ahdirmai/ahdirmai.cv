import { strict as assert } from 'node:assert';
import { chromium } from 'playwright';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const baseURL = process.env.PORTFOLIO_URL || 'http://127.0.0.1:3000';
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
const errors = [];
async function tab(opts = {}) {
  const p = await browser.newPage({ baseURL, viewport: { width: 1366, height: 900 }, ...opts });
  p.setDefaultTimeout(12000);
  p.on('pageerror', (e) => errors.push(e.message.slice(0, 350)));
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 350));
  });
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());
  });
  return p;
}
async function audit(p) {
  await p.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
  const issues = await p.evaluate(async () =>
    (
      await window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
      })
    ).violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
  );
  if (issues.length) errors.push([p.url(), issues]);
}
async function checkBounds(p) {
  assert.ok(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    'Horizontal overflow on ' + p.url(),
  );
}
async function capture(canvas) {
  const image = await canvas.screenshot();
  const stats = await sharp(image).stats();
  assert.ok(stats.channels[0].stdev > 10, '3D preview should not be a blank frame');
  return image;
}
async function settle(p) {
  await p.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
      ),
  );
}
try {
  const p = await tab();
  await p.goto('/');
  await p.locator('.object[data-ready] canvas').waitFor();
  await audit(p);
  const links = await p.locator('.work-link').evaluateAll((list) => list.map((e) => e.pathname));
  assert.equal(new Set(links).size, 7);
  const canvas = p.locator('.object canvas:visible');
  const resting = await capture(canvas);
  for (const tag of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
    assert.equal(await p.locator(tag).getAttribute('content'), 'https://ahdirmai.cv/brand/banner.png');
  }
  assert.equal(
    await p.locator('link[rel="canonical"]').evaluate((link) => link.href),
    'https://ahdirmai.cv/',
  );
  await p.locator('footer .banner').evaluate(async (img) => {
    img.loading = 'eager';
    await img.decode();
  });
  const screen = p.getByRole('button', { name: 'Switch screen', exact: true });
  await screen.click();
  await settle(p);
  assert.equal(await screen.getAttribute('aria-pressed'), 'true');
  assert.ok(!resting.equals(await capture(canvas)), 'Brand screen must differ from the idle screen');
  await screen.click();
  await settle(p);
  assert.ok(resting.equals(await capture(canvas)), 'Screen switch must be reversible');
  await canvas.click();
  assert.equal(
    await screen.getAttribute('aria-pressed'),
    'true',
    'Direct click should activate the model',
  );
  await canvas.press('Enter');
  assert.equal(await screen.getAttribute('aria-pressed'), 'false');
  await settle(p);
  const rect = await canvas.boundingBox();
  await p.mouse.move(rect.x + 120, rect.y + 160);
  await p.mouse.down();
  await p.mouse.move(rect.x + 260, rect.y + 160, { steps: 4 });
  await p.mouse.up();
  await settle(p);
  assert.equal(await screen.getAttribute('aria-pressed'), 'false', 'Drag must not toggle the screen');
  assert.ok(!resting.equals(await canvas.screenshot()), 'Drag should rotate the computer');
  await p.getByRole('button', { name: 'Reset rotation' }).click();
  await settle(p);
  assert.ok(resting.equals(await canvas.screenshot()), 'Reset should restore the computer');
  await canvas.press('ArrowRight');
  await settle(p);
  assert.ok(!resting.equals(await canvas.screenshot()), 'Keyboard should turn the computer');
  await canvas.press('Home');
  await p.getByRole('link', { name: 'View my work' }).click();
  await p.waitForURL('**/#work');
  await p.waitForFunction(
    () => Math.abs(document.querySelector('#work').getBoundingClientRect().top) < 50,
  );
  const card = p.locator('.miniature[data-live] canvas').first();
  await card.waitFor();
  await p.mouse.move(8, 8);
  await p.waitForTimeout(400);
  const cardStart = await capture(card);
  await p.evaluate(() => window.scrollBy({ top: 90, behavior: 'instant' }));
  await settle(p);
  const cardScroll = await capture(card);
  assert.ok(!cardStart.equals(cardScroll), 'Card model should follow scroll');
  await p.locator('.work-link').first().hover();
  await p.waitForTimeout(550);
  assert.ok(!cardScroll.equals(await capture(card)), 'Hover should move the model');
  await p.mouse.move(8, 8);
  await p.getByRole('button', { name: 'Screenshot view' }).click();
  await p.locator('.miniature canvas').first().waitFor({ state: 'detached' });
  const covers = p.locator('.screens .work-link img');
  assert.equal(await covers.count(), 7);
  await covers.evaluateAll((images) =>
    Promise.all(
      images.map((img) => {
        img.loading = 'eager';
        return img.decode();
      }),
    ),
  );
  assert.ok(
    await covers.evaluateAll((images) =>
      images.every((img) => new URL(img.src).pathname.startsWith('/work/')),
    ),
  );
  await audit(p);
  await p.getByRole('button', { name: 'List view' }).click();
  assert.equal(await p.locator('.list .work-link').count(), 7);
  await p.getByRole('button', { name: 'Grid view' }).click();
  await p.locator('.work-link').first().click();
  await p.waitForURL('**' + links[0]);
  await p.locator('.case-intro canvas').waitFor();
  await audit(p);
  await p.locator('.back').click();
  await p.waitForURL('**/#work');
  await p.waitForFunction(
    () => Math.abs(document.querySelector('#work').getBoundingClientRect().top) < 50,
  );
  console.log('Home, drag, keyboard, reset, view switch and return link OK');
  for (const [i, url] of links.entries()) {
    if (!i) await p.goto(url);
    else {
      await p.locator('.next:visible').click();
      await p.waitForURL('**' + url);
    }
    await p.locator('.case-intro:visible .object[data-ready] canvas').waitFor();
    await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await settle(p);
    const initial = await capture(canvas);
    await p.locator('.case:visible .object-action').click();
    await p.waitForTimeout(640);
    assert.ok(!initial.equals(await capture(canvas)), 'Play action should move the model on ' + url);
    await p.locator('.case:visible .reset').click();
    await settle(p);
    assert.ok(initial.equals(await capture(canvas)), 'Reset should stop and restore on ' + url);
    await p.evaluate(() => window.scrollTo({ top: 323, behavior: 'instant' }));
    await settle(p);
    assert.ok(!initial.equals(await capture(canvas)), 'Scroll frame must change on ' + url);
    assert.equal(await p.locator('.chapter:visible').count(), 3);
    await audit(p);
    const shots = await p
      .locator('figure>button:visible img')
      .evaluateAll((list) => list.map((i) => i.src));
    for (const src of shots) assert.ok((await p.request.get(src)).ok(), src);
    await p.locator('figure>button:visible').first().click();
    await p.locator('dialog[open] img').first().waitFor();
    await p.keyboard.press('Escape');
    assert.equal(await p.locator('dialog[open]').count(), 0);
    await checkBounds(p);
    console.log(url, '3D scroll, images, lightbox OK');
  }
  await p.close();

  const mobile = await tab({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await mobile.goto('/');
  await mobile.locator('.object[data-ready] canvas').waitFor();
  await mobile.locator('.switch-screen').tap();
  assert.equal(await mobile.locator('.switch-screen').getAttribute('aria-pressed'), 'true');
  await mobile.locator('.switch-screen').tap();
  await mobile.locator('#menu-toggle').tap();
  await mobile.getByRole('navigation', { name: 'Main' }).getByText('Experience').tap();
  await mobile.waitForURL('**/#experience');
  await mobile.locator('summary').first().tap();
  assert.equal(await mobile.locator('details[open]').count(), 1);
  await audit(mobile);
  for (const url of ['/', ...links]) {
    await mobile.goto(url);
    await mobile.locator('.object[data-ready] canvas').waitFor();
    for (const width of [320, 390, 768, 1024]) {
      await mobile.setViewportSize({ width, height: 844 });
      await settle(mobile);
      await checkBounds(mobile);
    }
    await mobile.setViewportSize({ width: 390, height: 844 });
  }
  await mobile.close();
  console.log('Mobile navigation, experience, widths 320–1024 OK');
  const quiet = await tab({ reducedMotion: 'reduce' });
  for (const url of ['/', ...links]) {
    await quiet.goto(url);
    await quiet.locator('.object img').evaluate((img) => img.decode());
    await settle(quiet);
    assert.equal(await quiet.locator('canvas').count(), 0);
    assert.equal(await quiet.locator('.object-tools').isVisible(), false);
  }
  await quiet.close();
  const saver = await tab();
  await saver.addInitScript(() =>
    Object.defineProperty(navigator, 'connection', { value: { saveData: true } }),
  );
  await saver.goto('/');
  await saver.getByRole('button', { name: 'List view' }).click();
  await saver.locator('.list').waitFor();
  assert.equal(await saver.locator('canvas').count(), 0);
  assert.ok(await saver.locator('.object img').isVisible());
  await saver.close();
  const fallback = await tab();
  await fallback.addInitScript(() => {
    for (const Canvas of [HTMLCanvasElement, window.OffscreenCanvas].filter(Boolean)) {
      const original = Canvas.prototype.getContext;
      Canvas.prototype.getContext = function (name, ...args) {
        return name === 'webgl2' ? null : original.call(this, name, ...args);
      };
    }
  });
  await fallback.goto('/work/kassapos');
  await fallback.locator('.object img').evaluate((img) => img.decode());
  await fallback.waitForLoadState('networkidle');
  assert.equal(await fallback.locator('canvas').count(), 0);
  assert.ok(await fallback.locator('.object img').isVisible());
  console.log('Reduced motion, data saver and WebGL fallback OK');
  assert.deepEqual(errors, []);
  console.log('No browser errors or automated WCAG A/AA violations on sampled pages');
} finally {
  if (errors.length) console.error(JSON.stringify(errors.slice(0, 6)));
  await browser.close();
}
