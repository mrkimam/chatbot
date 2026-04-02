const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 800 });

    console.log('Opening chatbot...');
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle2', timeout: 15000 });
    await new Promise(r => setTimeout(r, 2000));

    await page.screenshot({ path: 'D:\\VibeCoding\\hoccodeagent\\chatbot\\chatbot-login.png' });
    console.log('Login screen screenshot saved!');

    // Login
    await page.type('#passwordInput', 'Testchatbot112@');
    await page.click('#loginBtn');
    await new Promise(r => setTimeout(r, 2000));

    await page.screenshot({ path: 'D:\\VibeCoding\\hoccodeagent\\chatbot\\chatbot-chat.png' });
    console.log('Chat screen screenshot saved!');

    await browser.close();
})();
