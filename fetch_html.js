const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  
  const page1 = await browser.newPage();
  await page1.goto('http://localhost:5173/', { waitUntil: 'networkidle2' });
  const html1 = await page1.content();
  const fs = require('fs');
  fs.writeFileSync('react.html', html1);

  const page2 = await browser.newPage();
  await page2.goto('http://localhost:1250/', { waitUntil: 'networkidle2' });
  const html2 = await page2.content();
  fs.writeFileSync('symbols.html', html2);

  await browser.close();
})();
