import { mkdir, writeFile } from 'node:fs/promises';

const legacy = new URL('../out/work/pos-custom/', import.meta.url);

// GitHub Pages serves files directly, so use a document for the retired route.
await mkdir(legacy, { recursive: true });
await writeFile(
  new URL('index.html', legacy),
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=../online-shop/"><meta name="robots" content="noindex"><title>Online Shop</title></head><body><a href="../online-shop/">View Online Shop</a></body></html>\n',
);
