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
async function jumpToAnchor(p, link) {
  const anchor = await link.getAttribute('href');
  await link.click();
  await p.waitForFunction((hash) => {
    const section = document.getElementById(hash.slice(1));
    if (!section || location.hash !== hash) return false;
    const inset =
      parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) +
      parseFloat(getComputedStyle(section).scrollMarginTop);
    return Math.abs(section.getBoundingClientRect().top - inset) < 4;
  }, anchor);
}
async function openNextProject(page, url, touch = false) {
  const link = page.locator('.next:visible');
  const title = (await link.locator('strong').innerText()).trim();
  assert.equal(await link.getAttribute('href'), url);
  await link.scrollIntoViewIfNeeded();
  assert.ok(await page.evaluate(() => scrollY > innerHeight), 'Start near the project footer');
  if (touch) await link.tap();
  else await link.click();
  await page.waitForURL('**' + url);
  await page.locator('.case-intro:visible h1').filter({ hasText: title }).waitFor();
  // Check before screenshots or other interactions can scroll the page for us.
  await settle(page);
  assert.equal(await page.evaluate(() => scrollY), 0, 'Next project should open at the top of ' + url);
}

async function inkWidth(mark) {
  return mark.evaluate((node) => parseFloat(getComputedStyle(node).backgroundSize));
}

async function checkHomeMotion(page) {
  const intro = page.locator('.intro');
  const marks = intro.locator('mark');
  assert.deepEqual(await marks.allTextContents(), ['software', 'AI tools', 'automation']);
  const at = async (top) => {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), top);
    await settle(page);
  };
  assert.equal(await inkWidth(marks.first()), 0);
  await at(48);
  const partial = await inkWidth(marks.first());
  assert.ok(partial > 0 && partial < 100);
  assert.equal(await inkWidth(marks.last()), 0, 'The last phrase should wait for more scroll');
  await at(180);
  assert.equal(await inkWidth(marks.last()), 100);
  const tile = page.locator('.projects > li').first();
  const y = await tile.evaluate((el) => el.offsetTop);
  const viewport = page.viewportSize().height;
  const shift = () => tile.evaluate((el) => getComputedStyle(el).translate);
  await at(y - viewport * 0.84);
  const entering = await shift();
  await at(y - viewport * 0.4);
  const reading = await shift();
  assert.notEqual(entering, reading);
  assert.equal(await inkWidth(tile.locator('mark')), 100);
  await at(y + (await tile.boundingBox()).height * 0.7);
  assert.notEqual(await shift(), reading);
  await at(0);
  assert.equal(await inkWidth(marks.first()), 0, 'Reverse scroll should clear the sweep');
}

try {
  const p = await tab();
  await p.goto('/');
  await p.locator('.object[data-ready] canvas').waitFor();
  await audit(p);
  const links = await p.locator('.work-link').evaluateAll((list) => list.map((e) => e.pathname));
  assert.equal(new Set(links).size, 9);
  assert.ok(links.includes('/work/tatap') && links.includes('/work/ugc-lock'));
  assert.ok(links.includes('/work/online-shop') && !links.includes('/work/pos-custom'));
  const legacy = await p.request.get('/work/pos-custom', { maxRedirects: 0 });
  assert.equal(legacy.status(), 308);
  assert.equal(new URL(legacy.headers().location, baseURL).pathname, '/work/online-shop');
  await checkHomeMotion(p);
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
  assert.equal(await covers.count(), links.length);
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
  assert.equal(await p.locator('.list .work-link').count(), links.length);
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
    else await openNextProject(p, url);
    await p.locator('.case-intro:visible .object[data-ready] canvas').waitFor();
    await settle(p);
    assert.equal(
      await p.evaluate(() => scrollY),
      0,
      'Stay at the top after loading the model on ' + url,
    );
    const initial = await capture(canvas);
    const lead = p.locator('.case:visible .case-lead mark');
    assert.equal(await inkWidth(lead), 0, 'Intro emphasis starts clear on ' + url);
    assert.equal(await p.locator('.case:visible .case-facts mark').count(), 1);
    assert.equal(await p.locator('.case:visible .chapter p mark').count(), 3);
    assert.ok(!(await p.locator('meta[name="description"]').getAttribute('content')).includes('=='));
    await p.locator('.case:visible .object-action').click();
    await p.waitForTimeout(640);
    assert.ok(!initial.equals(await capture(canvas)), 'Play action should move the model on ' + url);
    await p.locator('.case:visible .reset').click();
    await settle(p);
    assert.ok(initial.equals(await capture(canvas)), 'Reset should stop and restore on ' + url);
    await p.evaluate(() => window.scrollTo({ top: 323, behavior: 'instant' }));
    await settle(p);
    assert.ok(!initial.equals(await capture(canvas)), 'Scroll frame must change on ' + url);
    assert.equal(await inkWidth(lead), 100);
    assert.equal(await p.locator('.chapter:visible').count(), 3);
    await audit(p);
    const article = p.locator('article.case:visible');
    const shots = await article
      .locator('figure>button img')
      .evaluateAll((list) => list.map((i) => i.src));
    assert.equal(shots.length, 3);
    for (const src of shots) assert.ok((await p.request.get(src)).ok(), src);
    const chapterNav = article.locator('.story-controls');
    await jumpToAnchor(p, article.locator('.case-actions .button'));
    await jumpToAnchor(p, chapterNav.locator('a').nth(1));
    await article.locator('.chapter:nth-of-type(2)[data-current=true]').waitFor();
    assert.equal(await chapterNav.locator('a').nth(1).getAttribute('aria-current'), 'step');
    await article.locator('figure[data-current=true]>button').click();
    await p.locator('dialog[open] img').first().waitFor();
    const viewer = p.getByRole('dialog');
    const current = viewer.locator('img');
    assert.equal(await current.evaluate((img) => img.src), shots[1]);
    await p.keyboard.press('ArrowRight');
    await p.waitForFunction((src) => document.querySelector('dialog[open] img')?.src === src, shots[2]);
    const expected = ['/work/tatap', '/work/ugc-lock', '/work/online-shop'].includes(url) ? 5 : 3;
    assert.equal((await viewer.locator('.viewer-top span').innerText()).trim(), '3 / ' + expected);
    if (expected === 5) {
      const gallery = new Set(shots);
      for (let j = 4; j <= expected; j++) {
        await viewer.getByRole('button', { name: 'Next screenshot' }).click();
        await current.evaluate((img) => img.decode());
        const imageURL = await current.evaluate((img) => img.src);
        assert.ok(new URL(imageURL).pathname.startsWith(url + '/'));
        gallery.add(imageURL);
      }
      assert.equal(gallery.size, expected);
      await audit(p);
    }
    await viewer.getByRole('button', { name: 'Next screenshot' }).click();
    assert.equal(await current.evaluate((img) => img.src), shots[0]);
    await viewer.getByRole('button', { name: 'Zoom in' }).click();
    await settle(p);
    assert.ok(await viewer.locator('.viewer-image').evaluate((el) => el.scrollWidth > el.clientWidth));
    await viewer.getByRole('button', { name: 'Fit screenshot' }).click();
    await p.keyboard.press('Escape');
    assert.equal(await p.locator('dialog[open]').count(), 0);
    await checkBounds(p);
    console.log(url, '3D scroll, chapter links, ' + expected + ' screens, keyboard and zoom OK');
  }
  await openNextProject(p, links[0]);
  await p.close();

  const mobile = await tab({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    colorScheme: 'dark',
  });
  await mobile.goto('/');
  await mobile.locator('.object[data-ready] canvas').waitFor();
  const mode = () => mobile.locator('html').getAttribute('data-theme');
  assert.equal(await mode(), 'dark');
  await mobile.emulateMedia({ colorScheme: 'light' });
  await mobile.waitForSelector('html[data-theme=light]');
  await mobile.emulateMedia({ colorScheme: 'dark' });
  await mobile.waitForSelector('html[data-theme=dark]');
  await mobile.getByRole('button', { name: 'Switch to light mode' }).tap();
  await mobile.waitForSelector('html[data-theme=light][data-theme-transition]');
  await mobile.waitForSelector('html[data-theme=light]:not([data-theme-transition])');
  assert.equal(await mode(), 'light');
  await mobile.reload();
  await mobile.locator('.object[data-ready] canvas').waitFor();
  assert.equal(await mode(), 'light');
  await mobile.getByRole('button', { name: 'Switch to dark mode' }).tap();
  await mobile.waitForSelector('html[data-theme=dark]:not([data-theme-transition])');
  await mobile.emulateMedia({ colorScheme: 'light' });
  assert.equal(await mode(), 'dark');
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
    assert.equal(await mode(), 'dark');
    await audit(mobile);
    for (const width of [320, 390, 768, 1024]) {
      await mobile.setViewportSize({ width, height: 844 });
      await settle(mobile);
      await checkBounds(mobile);
    }
    await mobile.setViewportSize({ width: 390, height: 844 });
    if (url === '/work/tatap' || url === '/work/ugc-lock' || url === '/work/online-shop') {
      await mobile.locator('.show-gallery').tap();
      const viewer = mobile.getByRole('dialog');
      await viewer.locator('img').waitFor();
      const initial = await viewer.locator('img').getAttribute('src');
      const cdp = await mobile.context().newCDPSession(mobile);
      for (const [i, x] of [300, 260, 210, 160, 100, 60].entries()) {
        await cdp.send('Input.dispatchTouchEvent', {
          type: i ? 'touchMove' : 'touchStart',
          touchPoints: [{ x, y: 405, id: 1 }],
        });
      }
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await cdp.detach();
      await settle(mobile);
      assert.notEqual(
        await viewer.locator('img').getAttribute('src'),
        initial,
        'Touch swipe should change the screenshot',
      );
      await viewer.getByRole('button', { name: 'Close screenshot' }).tap();
    }
    if (url === '/work/ugc-lock') await openNextProject(mobile, '/work/kassapos', true);
  }
  await mobile.close();
  console.log('Light and dark modes, persistence, touch navigation, swipe, widths 320–1024 OK');
  const quiet = await tab({ reducedMotion: 'reduce' });
  for (const url of ['/', ...links]) {
    await quiet.goto(url);
    await quiet.locator('.object img').evaluate((img) => img.decode());
    await settle(quiet);
    assert.equal(await quiet.locator('canvas').count(), 0);
    assert.equal(await quiet.locator('.object-tools').isVisible(), false);
    assert.ok(
      await quiet
        .locator('mark')
        .evaluateAll(
          (marks) =>
            marks.length > 0 &&
            marks.every(
              (mark) =>
                getComputedStyle(mark).animationName === 'none' &&
                parseFloat(getComputedStyle(mark).backgroundSize) === 100,
            ),
        ),
    );
  }
  await quiet.close();
  const localized = await tab({ reducedMotion: 'reduce', colorScheme: 'light' });
  await localized.goto('/work/ugc-lock');
  await localized.getByRole('link', { name: /Baca dalam bahasa Indonesia/ }).click();
  await localized.waitForURL('**/id/work/ugc-lock');
  assert.equal(await localized.locator('html').getAttribute('lang'), 'id');
  assert.match(await localized.title(), /Studi kasus UGC Lock/);
  await localized.getByRole('heading', { name: 'Di balik produk' }).waitFor();
  assert.equal(await localized.locator('link[hreflang="en"]').getAttribute('href'),
    'https://ahdirmai.cv/work/ugc-lock');
  await localized.getByRole('button', { name: 'Ganti ke mode gelap' }).click();
  await localized.waitForSelector('html[data-theme=dark]:not([data-theme-transition])');
  await localized.getByRole('link', { name: /Read in English/ }).click();
  await localized.waitForURL((url) => url.pathname === '/work/ugc-lock');
  assert.equal(await localized.locator('html').getAttribute('lang'), 'en');
  assert.equal(await localized.locator('html').getAttribute('data-theme'), 'dark');
  await localized.goto('/id');
  await localized.getByRole('heading', { name: 'Web Developer Banjarmasin' }).waitFor();
  await audit(localized);
  await localized.close();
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
