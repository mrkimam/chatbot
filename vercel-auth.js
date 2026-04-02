const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 800 });

    const email = 'hungnk3108@gmail.com';
    const password = 'Hungkimam3108@';

    console.log('Opening Vercel login...');
    await page.goto('https://vercel.com/login', { waitUntil: 'networkidle2', timeout: 30000 });
    await new Promise(r => setTimeout(r, 2000));

    // Enter email
    console.log('Entering email...');
    await page.type('input[name="email"]', email);
    await new Promise(r => setTimeout(r, 500));

    // Click continue
    console.log('Clicking Continue with Email...');
    await page.click('button[type="submit"]');
    await new Promise(r => setTimeout(r, 3000));

    // Screenshot after email
    await page.screenshot({ path: 'D:\\VibeCoding\\hoccodeagent\\chatbot\\vercel-password.png' });

    // Check page content
    const text = await page.evaluate(() => document.body.innerText);
    console.log('Page text after email:', text.substring(0, 500));

    // Find password input
    const inputs = await page.evaluate(() => {
        const els = document.querySelectorAll('input');
        return Array.from(els).map(e => ({ type: e.type, name: e.name, placeholder: e.placeholder }));
    });
    console.log('Inputs:', JSON.stringify(inputs));

    // Enter password if found
    const passwordInput = await page.$('input[type="password"]');
    if (passwordInput) {
        console.log('Entering password...');
        await passwordInput.type(password);
        await new Promise(r => setTimeout(r, 500));

        // Click login button
        const submitBtn = await page.$('button[type="submit"]');
        if (submitBtn) {
            await submitBtn.click();
            console.log('Clicked login...');
            await new Promise(r => setTimeout(r, 5000));
        }
    } else {
        // Maybe there's a code input or magic link
        console.log('No password field found');
    }

    // Screenshot after login
    await page.screenshot({ path: 'D:\\VibeCoding\\hoccodeagent\\chatbot\\vercel-after-login.png' });
    
    // Check cookies
    const cookies = await page.cookies();
    const tokenCookie = cookies.find(c => c.name === 'token' || c.name === '_vercel_token' || c.name === 'next-auth.session-token');
    if (tokenCookie) {
        console.log('Found token cookie:', tokenCookie.name);
        fs.writeFileSync('D:\\VibeCoding\\hoccodeagent\\chatbot\\vercel-token.txt', tokenCookie.value);
    } else {
        console.log('All cookies:', cookies.map(c => c.name).join(', '));
    }

    // Get page URL
    console.log('Current URL:', page.url());
    console.log('Final page text:', (await page.evaluate(() => document.body.innerText)).substring(0, 500));

    await browser.close();
})();
