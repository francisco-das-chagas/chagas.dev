import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  console.log('Capturing Connect Academy...');
  await page.goto('https://connect-academy2026.vercel.app/', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: 'public/connectacademy.jpg', type: 'jpeg', quality: 90 });

  await browser.close();
  console.log('Done!');
})();
