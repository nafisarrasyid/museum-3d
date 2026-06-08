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
  await sleep(4500);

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
  await sleep(5000);

  // Gallery screenshot
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(1500);
  console.log('Taking gallery screenshot...');
  await page.screenshot({
    path: path.join(imgDir, 'collection_gallery_new.png'),
    clip: { x: 0, y: 60, width: 1400, height: 800 }
  });

  // Click the first artifact card — use the actual card's .cursor-pointer parent div
  console.log('Clicking first artifact card...');
  const clicked = await page.evaluate(() => {
    // Find by text — target the "Seated Bodhisattva" card which we know exists
    const all = document.querySelectorAll('div.cursor-pointer, .group');
    for (const el of all) {
      const t = (el.textContent || '');
      if (t.includes('Seated Bodhisattva') || t.includes('Bodhisattva')) {
        el.click();
        return `clicked ${t.substring(0, 50)}`;
      }
    }
    // Fallback
    const motionDivs = document.querySelectorAll('[class*="group"][class*="cursor-pointer"]');
    if (motionDivs[0]) {
      motionDivs[0].click();
      return 'clicked fallback div';
    }
    return 'none';
  });
  console.log('click result:', clicked);
  await sleep(18000);

  // Artifact detail top — 3D viewer + title overlay
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(2500);
  console.log('Taking artifact_detail_top...');
  await page.screenshot({
    path: path.join(imgDir, 'artifact_detail_top.png'),
    clip: { x: 0, y: 60, width: 1400, height: 800 }
  });

  // Debug: check scroll container
  const scrollInfo = await page.evaluate(() => {
    return {
      bodyHeight: document.body.scrollHeight,
      docHeight: document.documentElement.scrollHeight,
      winHeight: window.innerHeight,
      scrollY: window.scrollY,
    };
  });
  console.log('scroll info:', JSON.stringify(scrollInfo));

  // Scroll the body using multiple approaches
  await page.evaluate(() => {
    document.documentElement.scrollTop = 820;
    document.body.scrollTop = 820;
    window.scrollTo({ top: 820, behavior: 'instant' });
  });
  await sleep(2500);
  const y1 = await page.evaluate(() => window.scrollY);
  console.log('after scroll 820, actual y:', y1);
  console.log('Taking artifact_detail_full (about + quick facts)...');
  await page.screenshot({
    path: path.join(imgDir, 'artifact_detail_full.png'),
    clip: { x: 0, y: 0, width: 1400, height: 820 }
  });

  // Try full page screenshot for the whole detail page including photos
  console.log('Taking fullpage artifact_detail_photos...');
  await page.evaluate(() => window.scrollTo({ top: 99999, behavior: 'instant' }));
  await sleep(2500);
  await page.screenshot({
    path: path.join(imgDir, 'artifact_detail_photos.png'),
    clip: { x: 0, y: 0, width: 1400, height: 820 }
  });

  // Also grab a true full-page capture with all sections combined
  console.log('Taking fullpage capture...');
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(1500);
  await page.screenshot({
    path: path.join(imgDir, 'artifact_detail_fullpage.png'),
    fullPage: true
  });

  await browser.close();
  console.log('Done!');
})();
