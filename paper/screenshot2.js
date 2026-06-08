const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1920,1080']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  const baseUrl = 'http://localhost:4567';
  const imgDir = path.join(__dirname, 'images');

  // Go to homepage
  await page.goto(baseUrl, { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 3000));

  // Scroll to Explore section and click on Southern Palace Museum card
  console.log('Scrolling to explore section...');
  await page.evaluate(() => {
    const el = document.getElementById('explore-section');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 2000));

  // Click on the Southern Palace Museum card (second card based on screenshot)
  console.log('Looking for museum cards...');
  // Try clicking by text content
  const clicked = await page.evaluate(() => {
    const allEls = document.querySelectorAll('*');
    for (const el of allEls) {
      if (el.textContent.includes('Southern Branch') && (el.tagName === 'BUTTON' || el.onclick || el.className.includes('cursor') || el.closest('button'))) {
        const btn = el.closest('button') || el;
        btn.click();
        return 'clicked Southern Branch';
      }
    }
    // Try clicking any card-like element
    const cards = document.querySelectorAll('[class*="card"], [class*="museum"], .cursor-pointer');
    if (cards.length > 1) { cards[1].click(); return 'clicked card index 1'; }
    if (cards.length > 0) { cards[0].click(); return 'clicked card index 0'; }
    return 'nothing clicked';
  });
  console.log(clicked);
  await new Promise(r => setTimeout(r, 4000));
  await page.screenshot({ path: path.join(imgDir, 'museum_detail.png'), fullPage: false });
  console.log('Museum detail captured.');

  // Now look for Explore Collection / gallery button
  const clicked2 = await page.evaluate(() => {
    const buttons = document.querySelectorAll('button');
    for (const btn of buttons) {
      const t = btn.textContent.toLowerCase();
      if (t.includes('collection') || t.includes('gallery') || t.includes('explore') || t.includes('view')) {
        btn.click();
        return 'clicked: ' + btn.textContent.trim();
      }
    }
    // Also try links
    const links = document.querySelectorAll('a, [role="button"]');
    for (const l of links) {
      const t = l.textContent.toLowerCase();
      if (t.includes('collection') || t.includes('gallery') || t.includes('explore')) {
        l.click();
        return 'clicked link: ' + l.textContent.trim();
      }
    }
    return 'no gallery button found';
  });
  console.log(clicked2);
  await new Promise(r => setTimeout(r, 4000));
  await page.screenshot({ path: path.join(imgDir, 'collection_gallery.png'), fullPage: false });
  console.log('Collection gallery captured.');

  // Click first artifact card
  const clicked3 = await page.evaluate(() => {
    // Try various selectors for artifact cards
    const cards = document.querySelectorAll('[class*="artifact"], [class*="card"], .cursor-pointer, [class*="group"]');
    for (const card of cards) {
      const t = card.textContent;
      if (t.includes('Jade') || t.includes('Bronze') || t.includes('Porcelain') || t.includes('Cabbage')) {
        card.click();
        return 'clicked artifact: ' + t.substring(0, 50);
      }
    }
    // Just click first clickable thing that looks like a card
    const clickables = document.querySelectorAll('button, [role="button"], .cursor-pointer');
    for (const c of clickables) {
      if (c.textContent.length > 20 && c.textContent.length < 500) {
        c.click();
        return 'clicked element: ' + c.textContent.substring(0, 50);
      }
    }
    return 'no artifact found';
  });
  console.log(clicked3);
  await new Promise(r => setTimeout(r, 5000));
  await page.screenshot({ path: path.join(imgDir, 'artifact_detail_v2.png'), fullPage: false });
  console.log('Artifact detail v2 captured.');

  // Scroll down on artifact detail to see more info
  await page.evaluate(() => window.scrollBy(0, 400));
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(imgDir, 'artifact_detail_scroll.png'), fullPage: false });
  console.log('Artifact detail scrolled captured.');

  await browser.close();
  console.log('Done!');
})();
