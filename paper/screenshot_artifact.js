const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  const baseUrl = 'http://127.0.0.1:4567';
  const imgDir = path.join(__dirname, 'images');
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  console.log('Loading homepage...');
  await page.goto(baseUrl, { waitUntil: 'networkidle2', timeout: 60000 });
  await sleep(4000);

  console.log('Clicking Southern Palace Museum card...');
  await page.evaluate(() => {
    const cards = document.querySelectorAll('button, [role="button"], .cursor-pointer');
    for (const el of cards) {
      const t = (el.textContent || '');
      if (t.includes('Southern Branch') || t.includes('Palace Museum')) {
        (el.closest('button') || el).click();
        return;
      }
    }
  });
  await sleep(5000);

  console.log('Clicking VIEW MUSEUM COLLECTION...');
  await page.evaluate(() => {
    const buttons = document.querySelectorAll('button, a, [role="button"]');
    for (const el of buttons) {
      const t = (el.textContent || '').toUpperCase();
      if (t.includes('VIEW MUSEUM COLLECTION') || t.includes('COLLECTION')) {
        el.click();
        return;
      }
    }
  });
  await sleep(4000);

  console.log('Clicking first artifact card...');
  await page.evaluate(() => {
    const cards = document.querySelectorAll('button, [role="button"], .cursor-pointer, [class*="group"]');
    for (const el of cards) {
      const t = (el.textContent || '');
      if (t.includes('Stupa') || t.includes('Yak') || t.includes('Bodhisattva') || t.includes('San Shi')) {
        (el.closest('button') || el).click();
        return;
      }
    }
    // fallback - click first clickable with long text
    for (const el of cards) {
      const t = (el.textContent || '');
      if (t.length > 30 && t.length < 500) {
        (el.closest('button') || el).click();
        return;
      }
    }
  });
  await sleep(6000);

  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(1500);

  console.log('Taking artifact screenshot...');
  await page.screenshot({
    path: path.join(imgDir, 'artifact_view.png'),
    clip: { x: 0, y: 60, width: 1400, height: 760 }
  });
  console.log('Saved artifact_view.png');

  await browser.close();
  console.log('Done!');
})();
