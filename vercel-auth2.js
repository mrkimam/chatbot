const puppeteer = require('puppeteer');
const fs = require('fs');
const { execSync } = require('child_process');

(async () => {
    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 800 });

    const email = 'hungnk3108@gmail.com';
    const code = '258685';

    console.log('Opening Vercel login...');
    await page.goto('https://vercel.com/login', { waitUntil: 'networkidle2', timeout: 30000 });
    await new Promise(r => setTimeout(r, 2000));

    // Enter email
    console.log('Entering email...');
    await page.type('input[name="email"]', email);
    await new Promise(r => setTimeout(r, 500));
    await page.click('button[type="submit"]');
    await new Promise(r => setTimeout(r, 3000));

    // Enter verification code
    console.log('Entering verification code...');
    await page.type('input[name="digits"]', code);
    await new Promise(r => setTimeout(r, 500));
    
    // Click submit
    const submitBtn = await page.$('button[type="submit"]');
    if (submitBtn) {
        await submitBtn.click();
        console.log('Submitted code...');
        await new Promise(r => setTimeout(r, 8000));
    }

    // Screenshot
    await page.screenshot({ path: 'D:\\VibeCoding\\hoccodeagent\\chatbot\\vercel-loggedin.png' });
    console.log('Current URL:', page.url());

    // Get all cookies and find token
    const cookies = await page.cookies();
    console.log('All cookies:', cookies.map(c => `${c.name}=${c.value.substring(0, 20)}...`).join('\n'));

    // Try to find token in cookies
    const tokenCookie = cookies.find(c => 
        c.name.includes('token') || 
        c.name.includes('session') || 
        c.name.includes('_next')
    );

    // Try to get token from localStorage
    const storage = await page.evaluate(() => {
        const items = {};
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            items[key] = localStorage.getItem(key);
        }
        return items;
    });
    console.log('LocalStorage:', JSON.stringify(storage).substring(0, 500));

    // Check if logged in
    const pageText = await page.evaluate(() => document.body.innerText);
    console.log('Page text:', pageText.substring(0, 500));

    // Navigate to account tokens page
    console.log('Navigating to tokens page...');
    await page.goto('https://vercel.com/account/tokens', { waitUntil: 'networkidle2', timeout: 30000 });
    await new Promise(r => setTimeout(r, 3000));
    
    await page.screenshot({ path: 'D:\\VibeCoding\\hoccodeagent\\chatbot\\vercel-tokens.png' });
    console.log('Tokens page URL:', page.url());
    const tokensText = await page.evaluate(() => document.body.innerText);
    console.log('Tokens page:', tokensText.substring(0, 500));

    await browser.close();
})();
