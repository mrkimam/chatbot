const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 800 });

    console.log('Opening Vercel login...');
    await page.goto('https://vercel.com/login', { waitUntil: 'networkidle2', timeout: 30000 });
    await new Promise(r => setTimeout(r, 3000));

    // Take screenshot to see what's on the page
    await page.screenshot({ path: 'D:\\VibeCoding\\hoccodeagent\\chatbot\\vercel-login.png' });
    console.log('Screenshot saved');

    // Get page text
    const text = await page.evaluate(() => document.body.innerText);
    console.log('Page text:', text.substring(0, 1000));

    // Find login form elements
    const inputs = await page.evaluate(() => {
        const els = document.querySelectorAll('input');
        return Array.from(els).map(e => ({ type: e.type, name: e.name, placeholder: e.placeholder, id: e.id }));
    });
    console.log('Inputs found:', JSON.stringify(inputs, null, 2));

    // Find buttons
    const buttons = await page.evaluate(() => {
        const els = document.querySelectorAll('button, a[role="button"]');
        return Array.from(els).map(e => ({ text: e.innerText.trim(), href: e.href, type: e.type })).filter(b => b.text.length > 0).slice(0, 10);
    });
    console.log('Buttons found:', JSON.stringify(buttons, null, 2));

    await browser.close();
})();
