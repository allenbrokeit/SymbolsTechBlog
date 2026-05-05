const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  
  const page1 = await browser.newPage();
  await page1.setViewport({ width: 1280, height: 800 });
  await page1.goto('http://localhost:5173/', { waitUntil: 'networkidle2' });
  await page1.screenshot({ path: 'react_home.png' });
  console.log('React home screenshot saved.');

  const page2 = await browser.newPage();
  await page2.setViewport({ width: 1280, height: 800 });
  await page2.goto('http://localhost:1234/', { waitUntil: 'networkidle2' });
  await page2.screenshot({ path: 'symbols_home.png' });
  console.log('Symbols home screenshot saved.');

  await browser.close();
})();