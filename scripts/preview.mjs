// Keep the social preview in sync with the portfolio typography and poster.
import { chromium } from 'playwright';
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: 'reduce',
  });
  await page.goto(process.env.PORTFOLIO_URL || 'http://127.0.0.1:3000');
  await page.addStyleTag({
    content: `
    .header nav,.header .header-actions,.actions,.work,.split,footer,#menu-toggle {display:none}
    .header{height:110px}
    .hero{height:465px;padding:0}
    .role,.intro{font-size:21px}
    .brand{font-size:30px}
    .intro{margin-bottom:0}
    .header:after{content:'ahdirmai.cv';font-size:21px}
  `,
  });
  await page.locator('.hero img').evaluate((img) => img.decode());
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: 'public/og.png' });
} finally {
  await browser.close();
}
