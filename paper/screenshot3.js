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

  await page.goto(baseUrl, { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 3000));

  // Navigate: scroll to explore, click Southern Palace
  await page.evaluate(() => {
    const el = document.getElementById('explore-section');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 2000));

  // Click Southern Palace Museum
  await page.evaluate(() => {
    const allText = document.querySelectorAll('h3, h2, h4, p, span, div');
    for (const el of allText) {
      if (el.textContent.includes('Southern Branch') && el.textContent.length < 100) {
        let parent = el;
        for (let i = 0; i < 5; i++) {
          if (parent.onclick || parent.tagName === 'BUTTON' || parent.getAttribute('role') === 'button') {
            parent.click();
            return;
          }
          parent = parent.parentElement;
          if (!parent) break;
        }
        el.click();
        return;
      }
    }
  });
  await new Promise(r => setTimeout(r, 4000));

  // Now on MuseumDetail - find "View Museum Collection" or similar
  console.log('On museum detail, looking for collection button...');
  const pageText = await page.evaluate(() => document.body.innerText.substring(0, 2000));
  console.log('Page text:', pageText.substring(0, 500));

  // Click the "VIEW MUSEUM COLLECTION" button
  await page.evaluate(() => {
    const allEls = document.querySelectorAll('button, a, [role="button"]');
    for (const el of allEls) {
      const t = el.textContent.toLowerCase();
      if (t.includes('museum collection') || t.includes('view') || t.includes('collection')) {
        el.click();
        return 'clicked: ' + el.textContent.trim();
      }
    }
    // Try broader search
    const all = document.querySelectorAll('*');
    for (const el of all) {
      if (el.children.length === 0 || el.children.length < 3) {
        const t = el.textContent.toLowerCase();
        if (t.includes('collection') && t.length < 50) {
          el.click();
          return 'clicked text: ' + el.textContent;
        }
      }
    }
  });
  await new Promise(r => setTimeout(r, 4000));

  const pageText2 = await page.evaluate(() => document.body.innerText.substring(0, 1000));
  console.log('After click:', pageText2.substring(0, 300));
  await page.screenshot({ path: path.join(imgDir, 'gallery_v2.png'), fullPage: false });
  console.log('Gallery captured.');

  // Try to click first artifact
  await page.evaluate(() => {
    const cards = document.querySelectorAll('button, [role="button"], .cursor-pointer');
    for (const c of cards) {
      const t = c.textContent;
      if ((t.includes('Jade') || t.includes('Bronze') || t.includes('Ritual') || t.includes('Cabbage') || t.includes('Porcelain')) && t.length < 300) {
        c.click();
        return;
      }
    }
    // Try any card with artifact-like content
    const allCards = document.querySelectorAll('div[class*="cursor"], div[class*="card"], div[class*="group"]');
    if (allCards.length > 0) allCards[0].click();
  });
  await new Promise(r => setTimeout(r, 5000));
  await page.screenshot({ path: path.join(imgDir, 'artifact_view.png'), fullPage: false });
  console.log('Artifact view captured.');

  // Scroll artifact detail
  await page.evaluate(() => window.scrollBy(0, 300));
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(imgDir, 'artifact_view_scroll.png'), fullPage: false });

  await browser.close();
  console.log('Done!');
})();
