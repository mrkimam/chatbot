const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 800 });

    const email = 'hungnk3108@gmail.com';

    console.log('Opening Vercel login...');
    await page.goto('https://vercel.com/login', { waitUntil: 'networkidle2', timeout: 30000 });
    await new Promise(r => setTimeout(r, 2000));

    // Enter email and submit
    console.log('Entering email...');
    await page.type('input[name="email"]', email);
    await new Promise(r => setTimeout(r, 500));
    await page.click('button[type="submit"]');
    await new Promise(r => setTimeout(r, 3000));

    // Check for verification code input
    const inputInfo = await page.evaluate(() => {
        const inputs = document.querySelectorAll('input');
        return Array.from(inputs).map(e => ({ 
            type: e.type, 
            name: e.name, 
            id: e.id,
            maxLength: e.maxLength,
            placeholder: e.placeholder 
        }));
    });
    console.log('Input fields:', JSON.stringify(inputInfo, null, 2));

    // Take screenshot for reference
    await page.screenshot({ path: 'D:\\VibeCoding\\hoccodeagent\\chatbot\\vercel-code-input.png' });

    await browser.close();
    console.log('Done. Check screenshot for code input format.');
})();
