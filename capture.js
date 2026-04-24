const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  console.log('Capturing Connect Valley...');
  await page.goto('https://connectvaley.com.br/', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: 'public/connectvaley.jpg', type: 'jpeg', quality: 90 });

  console.log('Capturing Connect Valley App...');
  await page.goto('https://connect-valley-app.vercel.app/', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: 'public/connectvalleyapp.jpg', type: 'jpeg', quality: 90 });

  console.log('Capturing RF Group...');
  await page.goto('https://rfgroup.vercel.app/', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: 'public/rfgroup.jpg', type: 'jpeg', quality: 90 });

  await browser.close();
  console.log('Done!');
})();
