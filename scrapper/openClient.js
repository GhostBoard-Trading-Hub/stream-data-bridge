const puppeteer = require('puppeteer');
const path = require('path');

var userAgent = require('user-agents');

(async () => {
    const browser = await puppeteer.launch({ headless: true, args: ['--disable-web-security'] });
    const page = await browser.newPage();

    await page.setViewport({ width: 1200, height: 800 });

    await page.setUserAgent(userAgent.random().toString())

    const htmlFilePath = path.resolve(__dirname, './client/index.html');
    console.log(htmlFilePath)
    await page.goto(`file://${htmlFilePath}`);

    page
        .on('console', message =>
            console.log(`${message.type().substr(0, 3).toUpperCase()} ${message.text()}`))
        .on('pageerror', ({ message }) => console.log(message))
        .on('response', response =>
            console.log(`${response.status()} ${response.url()}`))
        .on('requestfailed', request =>
            console.log(`${request.failure().errorText} ${request.url()}`))

    await new Promise(() => { });

    await browser.close();
})();