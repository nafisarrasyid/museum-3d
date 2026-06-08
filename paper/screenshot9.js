const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  // Moderate viewport that preserves desktop layout
  await page.setViewport({ width: 1440, height: 810 });
  const baseUrl = 'http://localhost:4567';
  const imgDir = path.join(__dirname, 'images');
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  console.log('Loading homepage...');
  await page.goto(baseUrl, { waitUntil: 'networkidle2', timeout: 60000 });
  await sleep(4000);

  console.log('Clicking Southern Palace Museum...');
  await page.evaluate(() => {
    const candidates = document.querySelectorAll('button, [role="button"], .cursor-pointer, a');
    for (const el of candidates) {
      const t = (el.textContent || '').toLowerCase();
      if (t.includes('southern branch') || t.includes('palace museum')) {
        const btn = el.closest('button') || el;
        btn.click();
        return;
      }
    }
  });
  await sleep(6000);

  // Ensure scroll to top to show the hero / museum header
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(1500);

  console.log('Taking screenshot (tight clip, keep only content band)...');
  // Clip to remove top/bottom chrome and right-side starfield
  // Content band at y=80..700, x=0..1250
  await page.screenshot({
    path: path.join(imgDir, 'museum_detail_palace_zoom.png'),
    clip: { x: 0, y: 60, width: 1300, height: 650 }
  });
  console.log('Saved museum_detail_palace_zoom.png');

  await browser.close();
  console.log('Done!');
})();
