const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  // Much smaller viewport so content dominates
  await page.setViewport({ width: 960, height: 540, deviceScaleFactor: 2 });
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
  await sleep(5000);
  await sleep(2000);

  console.log('Taking tight screenshot...');
  // Tight clip removes right-side empty starfield + top/bottom chrome
  // deviceScaleFactor=2 means clip coords are in CSS pixels (960x540 coordinate space)
  await page.screenshot({
    path: path.join(imgDir, 'museum_detail_palace_zoom.png'),
    clip: { x: 20, y: 30, width: 900, height: 470 }
  });
  console.log('Saved museum_detail_palace_zoom.png');

  await browser.close();
  console.log('Done!');
})();
