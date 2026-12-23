// Render the actual meshes offline so first paint never depends on a GPU.
import { chromium } from 'playwright';
import { readFile, mkdir } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import sharp from 'sharp';
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage();
  await page.route('http://studio.local/**', async (route) => {
    const name = new URL(route.request().url()).pathname.slice(1);
    if (!name)
      return route.fulfill({
        contentType: 'text/html',
        body: `<script type="importmap">{"imports":{"three":"/build/three.module.js","three/addons/":"/examples/jsm/"}}</script>`,
      });
    if (name === 'brand/banner.png') return route.fulfill({ path: 'public/brand/banner.png' });
    if (!/^[\w./-]+$/.test(name) || name.includes('..')) return route.abort();
    const code = name.endsWith('.js')
      ? await readFile('node_modules/three/' + name, 'utf8')
      : stripTypeScriptTypes(await readFile('src/objects/' + name + '.ts', 'utf8'));
    await route.fulfill({ contentType: 'application/javascript', body: code });
  });
  await page.goto('http://studio.local/');
  const names = [
    'computer',
    'printer',
    'player',
    'washer',
    'cards',
    'board',
    'showroom',
    'books',
    'kiosk',
    'padlock',
  ];
  await mkdir('public/objects', { recursive: true });
  for (const model of names) {
    if (process.argv.length > 2 && !process.argv.slice(2).includes(model)) continue;
    const data = await page.evaluate(async (name) => {
      const { studio } = await import('/studio');
      const canvas = document.createElement('canvas');
      const banner = new Image();
      if (name === 'computer') {
        banner.src = '/brand/banner.png';
        await banner.decode();
      }
      const studioView = studio(canvas, name, name === 'computer' ? banner : undefined);
      if (!studioView) throw new Error('WebGL 2 is required for offline posters');
      studioView.resize(1800);
      studioView.frame();
      const png = canvas.toDataURL();
      studioView.dispose();
      return png.split(',')[1];
    }, model);
    const info = await sharp(Buffer.from(data, 'base64'))
      .resize(1200)
      .webp({ quality: 92, alphaQuality: 92 })
      .toFile('public/objects/' + model + '.webp');
    await Promise.all([640, 900].map((width) =>
      sharp('public/objects/' + model + '.webp')
        .resize(width)
        .webp({ quality: 82, alphaQuality: 88 })
        .toFile('public/objects/' + model + '-' + width + '.webp'),
    ));
    console.log(model, info.size);
  }
} finally {
  await browser.close();
}
