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

  page.on('console', msg => console.log('  [browser]', msg.text()));

  console.log('Loading homepage...');
  await page.goto(baseUrl, { waitUntil: 'networkidle2', timeout: 60000 });
  await sleep(4000);

  // Scroll to explore section
  await page.evaluate(() => {
    const el = document.querySelector('[id*="explore"], [class*="explore"]');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    else window.scrollTo(0, window.innerHeight * 1.5);
  });
  await sleep(2000);

  // Click PUPPET Museum card specifically
  console.log('Clicking Puppet Museum card...');
  const clickedPuppet = await page.evaluate(() => {
    // Find clickable card containing "Puppet" text
    const cards = document.querySelectorAll('button, [role="button"], [class*="card"], [class*="cursor-pointer"], a');
    for (const el of cards) {
      const t = (el.textContent || '');
      if (t.includes('Puppet Museum') && t.length < 400 && t.length > 20) {
        const target = el.closest('button') || el;
        target.click();
        return 'CLICKED: ' + t.substring(0, 80);
      }
    }
    // Fallback: any element with puppet text
    for (const el of document.querySelectorAll('*')) {
      const t = (el.textContent || '');
      if (t.includes('Yunlin Hand Puppet') && t.length < 200) {
        const btn = el.closest('button, [role="button"], a, [class*="cursor-pointer"]');
        if (btn) { btn.click(); return 'FALLBACK: ' + t.substring(0, 80); }
      }
    }
    return 'NOT FOUND';
  });
  console.log('Puppet click:', clickedPuppet);
  await sleep(5000);

  // Screenshot the puppet museum detail for debug
  await page.screenshot({ path: path.join(imgDir, 'debug_puppet_detail.png'), fullPage: false });

  // Now find and click "View Museum Collection" specifically within the detail view
  console.log('Clicking View Collection button...');
  const clickedCollection = await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button, a, [role="button"]'));
    // Prefer exact-match "view museum collection"
    for (const btn of buttons) {
      const t = (btn.textContent || '').toLowerCase().trim();
      if (t === 'view museum collection' || t === 'view collection' || t === 'explore collection') {
        btn.click();
        return 'EXACT: ' + btn.textContent.trim();
      }
    }
    // Fuzzy match
    for (const btn of buttons) {
      const t = (btn.textContent || '').toLowerCase();
      if ((t.includes('view') || t.includes('explore')) && t.includes('collection')) {
        btn.click();
        return 'FUZZY: ' + btn.textContent.trim();
      }
    }
    return 'NO COLLECTION BUTTON';
  });
  console.log('Collection click:', clickedCollection);
  await sleep(5000);

  // Make sure we're at the top of the gallery
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(1500);

  // Take initial top view
  await page.screenshot({ path: path.join(imgDir, 'gallery_puppet_top.png'), fullPage: false });
  console.log('Saved gallery_puppet_top.png');

  // Scroll down to reveal the grid of artifact cards
  await page.evaluate(() => {
    // Try to find the gallery grid and scroll to it
    const candidates = document.querySelectorAll('*');
    let gridEl = null;
    for (const el of candidates) {
      const cls = (el.className && typeof el.className === 'string') ? el.className.toLowerCase() : '';
      if (cls.includes('grid') && el.children.length >= 3) {
        gridEl = el;
        break;
      }
    }
    if (gridEl) {
      gridEl.scrollIntoView({ behavior: 'instant', block: 'start' });
      window.scrollBy(0, -80); // Small offset for header
    } else {
      window.scrollBy(0, 400);
    }
  });
  await sleep(2000);

  await page.screenshot({ path: path.join(imgDir, 'gallery_puppet.png'), fullPage: false });
  console.log('Saved gallery_puppet.png');

  // Also full-page version for reference
  await page.screenshot({ path: path.join(imgDir, 'gallery_puppet_full.png'), fullPage: true });
  console.log('Saved gallery_puppet_full.png');

  await browser.close();
  console.log('Done!');
})();
