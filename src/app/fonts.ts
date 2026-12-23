import localFont from 'next/font/local';

export const switzer = localFont({
  src: [
    { path: '../fonts/switzer-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/switzer-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/switzer-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/switzer-700-normal.woff2', weight: '700', style: 'normal' },
    { path: '../fonts/switzer-400-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-switzer',
  display: 'swap',
});

export const azeretMono = localFont({
  src: [
    { path: '../fonts/azeret-mono-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/azeret-mono-500-normal.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-azeret-mono',
  display: 'swap',
});

// Shippori Mincho (Latin subset), self-hosted so the display face is never render-blocking
// and the fallback metrics cancel the swap shift. Kana falls through to system mincho.
export const mincho = localFont({
  src: [
    { path: '../fonts/shippori-mincho-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/shippori-mincho-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-mincho',
  fallback: ['Times New Roman', 'serif'],
  adjustFontFallback: 'Times New Roman',
  display: 'swap',
});

// Shippori Mincho (the display voice) loads from the Google Fonts stylesheet in the
// layout: next/font's typings do not expose the japanese subset yet. The sheet shows
// Latin only; kana falls through to system mincho faces and stays in the stack as a
// safety net. The stylesheet serves split subsets with unicode-range.
