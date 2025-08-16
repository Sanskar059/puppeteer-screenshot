// index.js
const puppeteer = require('puppeteer');

(async () => {
  try {
    // Launch headless browser
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // Navigate to chosen website
    const url = 'https://www.pw.live/'; // You can change this to any public site
    console.log(`Navigating to ${url}...`)
    await page.goto(url, { waitUntil: 'networkidle2' });

    // Capture full page screenshot
    await page.screenshot({
      path: 'screenshot.png',
      fullPage: true
    });

    console.log('✅ Screenshot saved as screenshot.png');
    await browser.close();
  } catch (error) {
    console.error('❌ Error capturing screenshot:', error);
  }
})();