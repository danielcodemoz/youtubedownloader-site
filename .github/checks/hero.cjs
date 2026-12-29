const {chromium} = require('playwright-core');
const assert = require('node:assert/strict');

(async () => {
    const browser = await chromium.launch({channel:'chrome', headless:true});
    try {
        const page = await browser.newPage({viewport:{width:1440,height:900}, locale:'pt-PT'});
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        await page.route('**/*', route => route.request().url().startsWith('http://127.0.0.1:8056/')
            ? route.continue() : route.abort());
        await page.goto('http://127.0.0.1:8056/');
        const hero = page.locator('.hero');
        const snap = name => hero.screenshot({path:'hero-previews/' + name + '.png'});
        const state = () => page.evaluate(() => ({
            platform: document.querySelector('.rw.is-active').textContent,
            selected: document.querySelector('.yt-steps [aria-current=true]').title,
            link: document.querySelector('.yt-url').textContent,
            progress: document.querySelector('.yt-status b').textContent,
            title: document.querySelector('.yt-title strong').textContent
        }));
        const waitFor = fn => page.waitForFunction(fn, undefined, {timeout:11000});
        await page.locator('.yt-toggle').waitFor({timeout:8000});
        await page.locator('.yt-scene img').evaluateAll(images => Promise.all(images.map(i=>i.decode())));
        await waitFor(() => document.querySelector('.yt-status b').innerText === '100%');
        await page.locator('.yt-toggle').click();
        await snap('01-transfer');
        const paused = await state();
        await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 350)));
        assert.deepEqual(await state(), paused);
        await page.locator('.yt-toggle').click();
        await waitFor(() => Number(document.querySelector('.yt-cover').style.opacity) === 1);
        await page.locator('.yt-toggle').click();
        await snap('02-folder');
        await page.locator('.yt-toggle').click();
        const active = (await state()).platform;
        await page.waitForFunction(p => document.querySelector('.rw.is-active').textContent !== p, active);
        await waitFor(() => document.querySelector('.yt-url').textContent.includes('.com'));
        assert.equal((await state()).platform,'Facebook');
        await page.locator('.yt-toggle').click();
        for (const [platform,host] of Object.entries({YouTube:'youtube.com',Facebook:'facebook.com',Instagram:'instagram.com',X:'x.com',TikTok:'tiktok.com',Vimeo:'vimeo.com'})) {
            await page.locator('.yt-steps button[title="'+platform+'"]').click();
            const data = await state();
            assert.equal(data.platform,platform);
            assert.equal(data.selected,platform);
            assert.ok(data.link.startsWith(host+'/'));
            await page.locator('.yt-photo').evaluate(el => el.decode());
            console.log(platform, data.link, data.title);
        }
        await page.locator('#langToggle').click();
        assert.equal((await state()).title,'Maputo architecture');
        await page.locator('#themeToggle').click();
        await page.emulateMedia({reducedMotion:'reduce'});
        await page.locator('.yt-toggle').waitFor({state:'hidden', timeout:3000});
        assert.equal((await state()).progress,'71%');
        for (const width of [1440,1024,901,768,390,320]) {
            await page.setViewportSize({width,height:844});
            const dims = await page.locator('.hero-visual').evaluate(el => {
                const box = el.getBoundingClientRect();
                const text = document.querySelector('.hero-content').getBoundingClientRect();
                return {x:box.x, right:box.right, width:box.width, clear:box.left>=text.right || box.top>=text.bottom,
                    clipped: [...el.querySelectorAll('.yt-title, .yt-link, .yt-status')].some(i=>i.scrollWidth>i.clientWidth+2)};
            });
            console.log(width, JSON.stringify(dims));
            assert.ok(dims.width>240 && dims.x>=0 && dims.right<=width+1 && dims.clear && !dims.clipped);
            if (width===390 || width===1440) await snap('03-en-'+width);
        }
        assert.deepEqual(errors,[]);
    } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
