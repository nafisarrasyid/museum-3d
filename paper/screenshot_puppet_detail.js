const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  const baseUrl = 'http://127.0.0.1:4567';
  const imgDir = path.join(__dirname, 'images');
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  console.log('Loading homepage...');
  await page.goto(baseUrl, { waitUntil: 'networkidle2', timeout: 60000 });
  await sleep(4500);

  // Click Yunlin Puppet Museum
  await page.evaluate(() => {
    const cards = document.querySelectorAll('button, [role="button"], .cursor-pointer');
    for (const el of cards) {
      const t = (el.textContent || '');
      if (t.includes('Yunlin') || t.includes('Puppet')) {
        (el.closest('button') || el).click(); return;
      }
    }
  });
  await sleep(5000);

  // Click View Museum Collection
  await page.evaluate(() => {
    const buttons = document.querySelectorAll('button, a, [role="button"]');
    for (const el of buttons) {
      const t = (el.textContent || '').toUpperCase();
      if (t.includes('VIEW MUSEUM COLLECTION') || t.includes('COLLECTION')) {
        el.click(); return;
      }
    }
  });
  await sleep(5000);

  // Click Sheng role (has 2 real photos)
  const clicked = await page.evaluate(() => {
    const all = document.querySelectorAll('div.cursor-pointer, .group');
    for (const el of all) {
      const t = (el.textContent || '');
      if (t.includes('Sheng') || t.includes('Dan')) {
        el.click();
        return 'clicked ' + t.substring(0, 40);
      }
    }
    return 'not found';
  });
  console.log(clicked);
  await sleep(15000);

  // Fullpage capture
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(2500);
  console.log('Taking puppet detail fullpage...');
  await page.screenshot({
    path: path.join(imgDir, 'artifact_detail_puppet.png'),
    fullPage: true
  });

  await browser.close();
  console.log('Done!');
})();
