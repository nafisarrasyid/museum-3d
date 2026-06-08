const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  // Smaller viewport = content naturally zoomed when displayed at column width
  await page.setViewport({ width: 1280, height: 720 });
  const baseUrl = 'http://localhost:4567';
  const imgDir = path.join(__dirname, 'images');
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  console.log('Loading homepage...');
  await page.goto(baseUrl, { waitUntil: 'networkidle2', timeout: 60000 });
  await sleep(4000);

  // Click Southern Palace Museum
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

  // Give the 3D model time to render fully
  await sleep(2000);

  // Take a clipped screenshot focusing on the 3D building area
  // The layout typically puts the 3D on the right half
  console.log('Taking zoomed screenshot...');
  await page.screenshot({
    path: path.join(imgDir, 'museum_detail_palace_zoom.png'),
    clip: { x: 0, y: 40, width: 1280, height: 640 }
  });
  console.log('Saved museum_detail_palace_zoom.png');

  await browser.close();
  console.log('Done!');
})();
