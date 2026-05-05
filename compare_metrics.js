const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  
  async function getMetrics(url) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    await page.goto(url, { waitUntil: 'networkidle2' });
    
    const metrics = await page.evaluate(() => {
      const getRect = (el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.x, y: r.y, width: r.width, height: r.height };
      };
      
      const nav = document.querySelector('nav');
      const h1 = document.querySelector('h1');
      const card = document.querySelector('article') || document.querySelector('.group') || document.querySelector('h3')?.parentElement;
      const viewAll = document.querySelector('a[href="/posts"]');
      
      return {
        nav: getRect(nav),
        h1: getRect(h1),
        card: getRect(card),
        viewAll: getRect(viewAll)
      };
    });
    await page.close();
    return metrics;
  }

  const reactMetrics = await getMetrics('http://localhost:5173/');
  const symbolsMetrics = await getMetrics('http://localhost:1234/');
  
  console.log('React:', JSON.stringify(reactMetrics, null, 2));
  console.log('Symbols:', JSON.stringify(symbolsMetrics, null, 2));

  await browser.close();
})();