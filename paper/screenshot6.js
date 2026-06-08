const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1920,1080']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  const baseUrl = 'http://localhost:4567';
  const imgDir = path.join(__dirname, 'images');
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  console.log('Loading homepage...');
  await page.goto(baseUrl, { waitUntil: 'networkidle2', timeout: 60000 });
  await sleep(4000);

  // Scroll to Taiwan Info section. The section has "taiwan" related content
  console.log('Scrolling to Taiwan info section...');
  await page.evaluate(() => {
    // Find section with "Taiwan" heading
    const headings = document.querySelectorAll('h1, h2, h3, h4');
    for (const h of headings) {
      const t = (h.textContent || '').toLowerCase();
      if (t.includes('taiwan') && !t.includes('cultural heritage') && !t.includes('interactive')) {
        h.scrollIntoView({ behavior: 'instant', block: 'start' });
        window.scrollBy(0, -60);
        return 'scrolled to heading: ' + h.textContent;
      }
    }
    // Fallback: scroll to ~1 viewport below hero
    window.scrollTo(0, window.innerHeight * 1.0);
    return 'fallback scroll';
  });
  await sleep(2500);
  await page.screenshot({ path: path.join(imgDir, 'taiwan_info.png'), fullPage: false });
  console.log('Saved taiwan_info.png');

  await browser.close();
  console.log('Done!');
})();
