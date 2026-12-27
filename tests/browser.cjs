// Tests only exercise the public UI, in an isolated context with temporary local storage.
const { chromium } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const path = require('node:path');
const http = require('node:http');
const app = process.argv[2];
const shots = process.env.CAPTURES;
const source = path.join(__dirname, '../dist/index.html');
const localServer = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(fs.readFileSync(source));
});
async function test() {
  const browser = await chromium.launch(
    process.env.CHROMIUM
      ? { executablePath: process.env.CHROMIUM }
      : fs.existsSync('/usr/bin/chromium')
        ? { executablePath: '/usr/bin/chromium' }
        : {}
  );
  try {
    if (!app) await new Promise((r) => localServer.listen(0, '127.0.0.1', r));
    const url = app || 'http://127.0.0.1:' + localServer.address().port + '/';
    const ctx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
      acceptDownloads: true,
    });
    const errors = [];
    ctx.on('page', (tab) => {
      tab.on('pageerror', (e) => {
        errors.push(e.message);
        console.error(e);
      });
    });
    const page = await ctx.newPage();
    page.setDefaultTimeout(5000);
    const ids = () => page.locator('.vote canvas').evaluateAll((list) => list.map((x) => x.dataset.id));
    const sel = (s) => page.locator(s);
    const click = async (s) => sel(s).first().click();
    const key = (k) => page.keyboard.press(k);
    const shot = async (name, fullPage = true) => {
      if (!shots) return;
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      await page.screenshot({ path: path.join(shots, name + '.png'), fullPage });
    };
    const getDownload = async (button) => {
      const [dl] = await Promise.all([page.waitForEvent('download'), click(button)]);
      return fs.readFileSync(await dl.path(), 'utf8');
    };
    const upload = async (s) =>
      sel('#file').setInputFiles({ name: 'test.json', mimeType: 'application/json', buffer: Buffer.from(s) });
    const checkTimerFile = async (txt, timeout) => {
      const offline = await browser.newContext({ offline: true, reducedMotion: 'reduce' });
      const p = await offline.newPage();
      p.on('pageerror', (e) => {
        errors.push(e.message);
        console.error(e);
      });
      p.setDefaultTimeout(3000);
      const requests = [];
      p.on('request', (r) => {
        if (/^https?:/.test(r.url())) requests.push(r.url());
      });
      await p.setContent(txt);
      await p.waitForSelector('#live[data-time="' + timeout + '"]');
      await p.click('#start');
      await p.waitForSelector('#start:has-text("暂停")');
      await p.keyboard.press('Escape');
      assert(await p.isVisible('#live'));
      assert.equal(await p.locator('#top button').count(), 0);
      assert.equal(requests.length, 0);
      await offline.close();
    };
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    assert.equal(response.status(), 200);
    await page.waitForSelector('.entry canvas[data-time]');
    assert.deepEqual(await ids(), ['dusk', 'pulse']);
    await shot('play');
    await click('#help');
    await shot('help');
    await key('Escape');
    await click('#skip');
    assert.deepEqual(await ids(), ['linen', 'cat']);
    await click('#undo');
    assert.deepEqual(await ids(), ['dusk', 'pulse']);
    await click('.side0 .vote');
    await key('ArrowRight');
    assert.deepEqual(await ids(), ['synth', 'tide']);
    await page.reload();
    await page.waitForSelector('.entry canvas');
    assert.deepEqual(await ids(), ['synth', 'tide']);
    await key('z');
    await key('z');
    assert.deepEqual(await ids(), ['dusk', 'pulse']);
    await click('nav [data-view=profile]');
    await page.waitForSelector('.empty');
    await click('.empty button');
    await click('.side0 .expand');
    await shot('timer');
    await click('#focus');
    assert(await page.isVisible('dialog.immersive'));
    await key('Escape');
    assert(await page.isVisible('dialog:not(.immersive)'));
    await click('#modal [data-like]');
    await click('[data-seconds="300"]');
    await page.waitForSelector('#live[data-time="05:00"]');
    const file = await getDownload('#save-timer');
    await checkTimerFile(file, '05:00');
    await click('#custom');
    await sel('#mins').fill('0');
    await sel('#secs').fill('2');
    await click('#custom-form button');
    await page.waitForSelector('#live[data-time="00:02"]');
    await click('#start');
    await page.waitForSelector('#live[data-time="00:01"]');
    await click('#start');
    assert.equal(await sel('#start').textContent(), '继续');
    await click('#start');
    await key('Escape');
    assert(await sel('#timer-return').isVisible());
    await page.waitForSelector('#timer-return:has-text("00:00")');
    await click('#timer-return');
    assert(await sel('#finished').isVisible());
    await click('#reset-clock');
    await click('[data-seconds="1500"]');
    await click('#close');
    assert.deepEqual(await ids(), ['dusk', 'pulse']);
    console.log('✓ Navigation, votes, undo, deferral, reload, clock, standalone HTML');
    await click('nav [data-view=collection]');
    assert.equal(await sel('.tile').count(), 64);
    await shot('gallery', false);
    await click('[data-filter="已收藏"]');
    assert.equal(await sel('.tile').count(), 1);
    await click('[data-filter="风景"]');
    assert.equal(await sel('.tile').count(), 8);
    await click('[data-filter="全部"]');
    await click('#theme');
    await shot('dark', false);
    await click('#theme');
    await click('nav [data-view=duel]');
    for (let i = 0; i < 63; i++) {
      const pair = await ids();
      assert.equal(pair.length, 2, 'Missing pair at ' + i);
      const left = pair[0] === 'dusk' || (pair[1] !== 'dusk' && i % 3);
      await key(left ? 'ArrowLeft' : 'ArrowRight');
      if (i === 11) {
        await click('nav [data-view=profile]');
        await shot('partial');
        await click('nav [data-view=duel]');
      }
      if (i === 31) {
        assert((await sel('.stage').textContent()).includes('32 进 16'));
        await key('z');
        assert((await sel('.stage').textContent()).includes('64 进 32'));
        assert.deepEqual(await ids(), pair);
        await key(left ? 'ArrowLeft' : 'ArrowRight');
      }
    }
    await page.waitForSelector('#breed');
    assert.equal(await sel('.feature h2').textContent(), '像素黄昏');
    assert.equal(await sel('.axis').count(), 6);
    assert.equal(await sel('.colors button').count(), 5);
    assert((await sel('#brief').inputValue()).includes('像素黄昏'));
    assert((await sel('#brief').inputValue()).includes('位图字'));
    await click('[data-brief="timer"]');
    assert((await sel('#brief').inputValue()).includes('25:00'));
    await click('[data-brief="general"]');
    await page.evaluate(() => scrollTo(0, 0));
    await page.evaluate(() => document.querySelector('#toast').classList.remove('show'));
    await shot('result');
    await click('#recap');
    assert.equal(await sel('.record').count(), 63);
    await key('Escape');
    await click('#undo');
    assert((await sel('.stage').textContent()).includes('决赛'));
    await key((await ids())[0] === 'dusk' ? 'ArrowLeft' : 'ArrowRight');
    await click('#breed');
    await shot('second');
    await click('nav [data-view=collection]');
    assert.equal(await sel('.tile').count(), 16);
    await shot('children');
    await click('.tile:nth-child(2) button[data-open]');
    await shot('descendant');
    const offspringFile = await getDownload('#save-timer');
    await checkTimerFile(offspringFile, '25:00');
    await click('#close');
    await click('nav [data-view=duel]');
    for (let i = 0; i < 15; i++) await key(i % 2 ? 'ArrowLeft' : 'ArrowRight');
    await page.waitForSelector('#breed');
    const name = await sel('.featured-info h2').textContent();
    const data = await getDownload('#export');
    assert.equal(JSON.parse(data).sets.length, 2);
    await page.reload();
    await page.waitForSelector('#breed');
    assert.equal(await sel('.featured-info h2').textContent(), name);
    await click('nav [data-view=profile]');
    await sel('.gen-select').selectOption('1');
    assert.equal(await sel('.featured-info h2').textContent(), '像素黄昏');
    await click('#restart');
    await click('#reset-confirm');
    await page.waitForSelector('.match');
    await click('#help');
    await upload('{"version":1,"sets":[]}');
    await page.waitForSelector('#file-error:not(:empty)');
    await upload(data);
    await click('#load-confirm');
    await page.waitForSelector('#breed');
    assert.equal(await sel('.featured-info h2').textContent(), name);
    console.log('✓ 63 + 15 real choices, champion, history, export, restore, offspring timer');
    await page.setViewportSize({ width: 390, height: 844 });
    await shot('result-mobile');
    await click('nav [data-view=collection]');
    await shot('mobile-gallery', false);
    await click('nav [data-view=duel]');
    await click('#breed');
    for (const [width, height] of [
      [320, 568],
      [360, 780],
      [375, 667],
      [390, 844],
      [430, 932],
      [540, 960],
      [640, 390],
      [768, 1024],
      [1024, 768],
      [1280, 720],
      [1536, 864],
    ]) {
      await page.setViewportSize({ width, height });
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(r)));
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        'Horizontal overflow at ' + width
      );
      assert.equal(await sel('.vote').count(), 2);
      await shot('s-' + width + 'x' + height, false);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await click('.side1 .vote');
    await click('.side0 .expand');
    await shot('clock-mobile', false);
    await click('#close');
    await click('#undo');
    await page.waitForSelector('.vote');
    assert.deepEqual(errors, []);
    console.log('✓ Responsive layouts, zero page errors');
  } finally {
    localServer.close();
    await browser.close();
  }
}
test().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
