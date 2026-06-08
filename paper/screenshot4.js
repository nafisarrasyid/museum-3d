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

  // ===== CAPTURE 1: Southern Palace Museum detail (with 3D building) =====
  console.log('Clicking Southern Palace Museum card...');
  const clickedPalace = await page.evaluate(() => {
    const candidates = document.querySelectorAll('button, [role="button"], .cursor-pointer, a');
    for (const el of candidates) {
      const t = (el.textContent || '').toLowerCase();
      if (t.includes('southern branch') || t.includes('palace museum') || t.includes('national palace')) {
        const btn = el.closest('button') || el;
        btn.click();
        return 'clicked: ' + (el.textContent || '').substring(0, 60);
      }
    }
    return 'not found';
  });
  console.log('Result:', clickedPalace);
  await sleep(5000);
  await page.screenshot({ path: path.join(imgDir, 'museum_detail_palace.png'), fullPage: false });
  console.log('Saved museum_detail_palace.png');

  // ===== CAPTURE 2: Navigate to Puppet Museum collection gallery =====
  console.log('Going back home...');
  await page.goto(baseUrl, { waitUntil: 'networkidle2', timeout: 60000 });
  await sleep(4000);

  console.log('Clicking Puppet Museum card...');
  const clickedPuppet = await page.evaluate(() => {
    const candidates = document.querySelectorAll('button, [role="button"], .cursor-pointer, a');
    for (const el of candidates) {
      const t = (el.textContent || '').toLowerCase();
      if (t.includes('puppet') || t.includes('yunlin') || t.includes('布袋')) {
        const btn = el.closest('button') || el;
        btn.click();
        return 'clicked: ' + (el.textContent || '').substring(0, 60);
      }
    }
    return 'not found';
  });
  console.log('Result:', clickedPuppet);
  await sleep(4000);

  console.log('Clicking Collection/Gallery button...');
  const clickedGallery = await page.evaluate(() => {
    const buttons = document.querySelectorAll('button, a, [role="button"]');
    for (const btn of buttons) {
      const t = (btn.textContent || '').toLowerCase();
      if (t.includes('collection') || t.includes('gallery') || t.includes('explore collection') || t.includes('view collection')) {
        btn.click();
        return 'clicked: ' + (btn.textContent || '').trim();
      }
    }
    return 'gallery button not found';
  });
  console.log('Result:', clickedGallery);
  await sleep(4000);

  // Scroll to show all artifact cards in the gallery
  console.log('Scrolling gallery to show all items...');
  await page.evaluate(() => {
    // Scroll down so gallery grid fills the viewport
    const gallery = document.querySelector('[class*="gallery"], [class*="grid"]');
    if (gallery) {
      gallery.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
    window.scrollBy(0, 100);
  });
  await sleep(2000);
  await page.screenshot({ path: path.join(imgDir, 'gallery_puppet.png'), fullPage: false });
  console.log('Saved gallery_puppet.png');

  // Also try capturing the full gallery area
  await page.screenshot({ path: path.join(imgDir, 'gallery_puppet_full.png'), fullPage: true });
  console.log('Saved gallery_puppet_full.png');

  await browser.close();
  console.log('Done!');
})();
