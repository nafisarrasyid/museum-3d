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
  const fs = require('fs');
  if (!fs.existsSync(imgDir)) fs.mkdirSync(imgDir);

  // Screenshot #3: Hero Section (full homepage top)
  console.log('Taking screenshot #3: Hero Section...');
  await page.goto(baseUrl, { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 3000)); // wait for animations
  await page.screenshot({ path: path.join(imgDir, 'hero_section.png'), fullPage: false });
  console.log('Hero section captured.');

  // Scroll down to see more of the page
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 2));
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(imgDir, 'explore_section.png'), fullPage: false });
  console.log('Explore section captured.');

  // Screenshot #4: Try to click on a museum to get to artifact detail
  // First, click on the first museum card
  console.log('Navigating to museum detail...');
  try {
    // Look for museum selection buttons/cards
    const museumCards = await page.$$('button, [role="button"], .cursor-pointer, a');
    console.log(`Found ${museumCards.length} clickable elements`);

    // Try clicking explore/museum buttons
    const buttons = await page.$$eval('button', els => els.map(e => e.textContent.trim()));
    console.log('Buttons found:', buttons.slice(0, 10));

    // Click "Explore" or first museum
    for (const btn of await page.$$('button')) {
      const text = await page.evaluate(el => el.textContent, btn);
      if (text.includes('Explore') || text.includes('Southern') || text.includes('Palace')) {
        await btn.click();
        await new Promise(r => setTimeout(r, 3000));
        await page.screenshot({ path: path.join(imgDir, 'museum_detail.png'), fullPage: false });
        console.log('Museum detail captured.');
        break;
      }
    }

    // Try to find and click "Explore Collection" or gallery button
    for (const btn of await page.$$('button')) {
      const text = await page.evaluate(el => el.textContent, btn);
      if (text.includes('Collection') || text.includes('Gallery') || text.includes('Explore')) {
        await btn.click();
        await new Promise(r => setTimeout(r, 3000));
        await page.screenshot({ path: path.join(imgDir, 'collection_gallery.png'), fullPage: false });
        console.log('Collection gallery captured.');
        break;
      }
    }

    // Try to click an artifact
    const artifactCards = await page.$$('[class*="artifact"], [class*="card"], .cursor-pointer');
    if (artifactCards.length > 0) {
      await artifactCards[0].click();
      await new Promise(r => setTimeout(r, 3000));
      await page.screenshot({ path: path.join(imgDir, 'artifact_detail.png'), fullPage: false });
      console.log('Artifact detail captured.');
    }
  } catch (e) {
    console.log('Navigation error:', e.message);
  }

  await browser.close();
  console.log('Done! Screenshots saved to', imgDir);
})();
