// Cross-version and multi-tab checks use isolated browser storage, never a visitor's data.
const { chromium } = require('playwright');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const assert = require('node:assert/strict');
const dist = path.join(__dirname, '../dist/index.html');
const localServer = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(fs.readFileSync(dist));
});
const candidates = ['halo', 'shore', 'petal'];
const bracketKey = 'taste-lab:bracket-v1',
  clockKey = 'taste-lab:clock-v1';
const read = (p, k) => p.evaluate((key) => JSON.parse(localStorage.getItem(key)), k);
const look = (p) => p.locator('html').getAttribute('data-layout');
const active = (p, s) => p.evaluate((selector) => document.activeElement.matches(selector), s);
const errorLog = [];
const record = (p) => {
  p.on('pageerror', (e) => errorLog.push(e.message));
};
async function go(p, url) {
  const res = await p.goto(url, { timeout: 30000 });
  assert.equal(res.status(), 200);
  await p.waitForSelector('#top .brand');
}
async function prepareChampion(p, base) {
  // Optional LEGACY_HTML lets CI or a maintainer serve the previous release on the same origin.
  if (process.env.LEGACY_HTML)
    await p.route(
      base,
      (route) =>
        route.fulfill({
          path: process.env.LEGACY_HTML,
          contentType: 'text/html; charset=utf-8',
        }),
      { times: 1 }
    );
  await go(p, base);
  if (process.env.LEGACY_HTML) assert.equal(await p.locator('.layouts').count(), 0);
  for (let generation = 1; generation <= 4; generation++) {
    if (generation !== 1) await p.click('#breed');
    const result = await p.evaluate(() => {
      const $ = (s) => document.querySelector(s);
      let count = 0;
      while ($('.vote') && count < 64) {
        const side = $('.side1 canvas').dataset.id === 'aura' ? 1 : 0;
        $('.side' + side + ' .vote').click();
        count++;
      }
      return [count, $('.feature h2')?.textContent];
    });
    assert.deepEqual(result, [generation === 1 ? 63 : 15, '弥散日晕']);
  }
  await p.click('.feature [data-open]');
  await p.click('#modal [data-like]');
  await p.click('[data-seconds="900"]');
  await p.keyboard.press('Escape');
  const state = await read(p, bracketKey);
  assert.deepEqual(
    state.sets.map((x) => x.actions.length),
    [63, 15, 15, 15]
  );
  assert.deepEqual(state.liked, ['aura']);
  return state;
}
async function migration(browser, base) {
  const ctx = await browser.newContext({
    reducedMotion: 'reduce',
    viewport: { width: 1440, height: 900 },
    acceptDownloads: true,
  });
  ctx.on('page', record);
  ctx.setDefaultTimeout(7000);
  const p = await ctx.newPage();
  const state = await prepareChampion(p, base);
  await go(p, base);
  await p.waitForSelector('#breed');
  assert.equal(await p.textContent('.feature h2'), '弥散日晕');
  assert.match(await p.inputValue('#brief'), /第 4 代/);
  assert.deepEqual(await read(p, bracketKey), state);
  await p.click('.feature [data-open]');
  assert.equal(await p.getAttribute('#live', 'data-time'), '15:00');
  assert(await active(p, '#start'));
  await p.keyboard.press('Space');
  await p.waitForSelector('#start:has-text("暂停")');
  const end = (await read(p, clockKey)).end;
  for (const code of candidates) {
    const btn = p.locator('dialog [data-composition=' + code + ']');
    await btn.click();
    assert.equal(await look(p), code);
    assert.equal(await btn.getAttribute('aria-pressed'), 'true');
    assert.equal((await read(p, clockKey)).end, end);
    assert.deepEqual(await read(p, bracketKey), state);
  }
  await p.click('#start');
  await p.click('#custom');
  await p.fill('#mins', '0');
  await p.fill('#secs', '0');
  await p.click('#custom-form button');
  assert.equal(await p.locator('#secs').evaluate((node) => node.validity.valid), false);
  await p.fill('#mins', '99');
  await p.fill('#secs', '59');
  await p.keyboard.press('Enter');
  assert.equal(await p.getAttribute('#live', 'data-time'), '99:59');
  assert(await active(p, '#start'));
  await p.click('#custom');
  await p.keyboard.press('Escape');
  assert(await active(p, '#custom'));
  await p.click('[data-seconds="300"]');
  await p.click('#focus');
  assert(await p.isVisible('#focus'));
  assert(!(await p.isVisible('.sun-head .layouts')));
  assert(!(await p.isVisible('.durations')));
  await p.keyboard.press('Escape');
  assert(await p.isVisible('#custom'));
  await p.click('#clock-theme');
  await p.click('#clock-theme');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#save-timer')]);
  const file = fs.readFileSync(await dl.path(), 'utf8');
  const offline = await browser.newContext({ offline: true, reducedMotion: 'reduce' });
  const fileTab = await offline.newPage();
  record(fileTab);
  fileTab.setDefaultTimeout(5000);
  const network = [];
  fileTab.on('request', (req) => {
    if (req.url().startsWith('http')) network.push(req.url());
  });
  await fileTab.setContent(file);
  await fileTab.waitForSelector('#live[data-time="05:00"]');
  assert.equal(await look(fileTab), 'petal');
  assert.equal(await fileTab.locator('#top button').count(), 0);
  await fileTab.click('[data-composition=shore]');
  await fileTab.click('#start');
  await fileTab.waitForSelector('#start:has-text("暂停")');
  assert.equal(await look(fileTab), 'shore');
  assert.deepEqual(network, []);
  await offline.close();
  await p.keyboard.press('Escape');
  assert(await active(p, '.feature [data-open]'));
  await p.click('#recap');
  assert.equal(await p.locator('.record').count(), 15);
  await p.keyboard.press('Escape');
  assert.deepEqual(await read(p, bracketKey), state);
  await p.click('#breed');
  assert.equal(await p.locator('.entry').count(), 2);
  assert.equal((await read(p, bracketKey)).sets.length, 5);
  await ctx.close();
  console.log('✓ Four generations, saved settings, clock continuity, focus return, offline timer and breeding');
}
async function comparison(browser, base) {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1200, height: 760 } });
  ctx.on('page', record);
  ctx.setDefaultTimeout(6500);
  const tabs = [];
  for (const code of candidates) {
    const tab = await ctx.newPage();
    await go(tab, base + '?layout=' + code + '&timer=aura');
    await tab.waitForSelector('#live[data-time="25:00"]');
    assert.equal(await look(tab), code);
    tabs.push(tab);
  }
  const [a, b, c] = tabs;
  await a.click('[data-seconds="900"]');
  await b.waitForSelector('#live[data-time="15:00"]');
  await b.click('#start');
  await c.waitForSelector('#start:has-text("暂停")');
  await a.waitForSelector('#live[data-time="14:59"]');
  await c.click('#start');
  await b.waitForSelector('#start:has-text("继续")');
  assert.equal(await b.getAttribute('#live', 'data-time'), await c.getAttribute('#live', 'data-time'));
  await c.click('#modal [data-like]');
  await a.waitForSelector('#modal [data-like][aria-pressed="true"]');
  await c.click('#clock-theme');
  await b.waitForSelector('html[data-theme=dark]');
  for (const [i, tab] of tabs.entries()) {
    assert.equal(await look(tab), candidates[i]);
    await tab.keyboard.press('Escape');
    assert(await tab.isVisible('#timer-return'));
    assert(!(await tab.isVisible('#aura-open')));
    assert(!new URL(tab.url()).searchParams.has('timer'));
  }
  await a.click('.side0 .vote');
  await b.waitForSelector('.side0 canvas[data-id=linen]');
  await b.click('.side1 .vote');
  await c.waitForSelector('.side0 canvas[data-id=synth]');
  const st = await read(c, bracketKey);
  assert.equal(st.sets[0].actions, '01');
  assert.deepEqual(st.liked, ['aura']);
  await c.click('#undo');
  await a.waitForSelector('.side0 canvas[data-id=linen]');
  await a.click('#timer-return');
  await a.click('#reset-clock');
  await a.keyboard.press('Escape');
  assert(await a.isVisible('#aura-open'));
  assert(await active(a, '#aura-open'));
  await ctx.close();
  console.log('✓ Independent compositions in three tabs with synchronized votes, likes, theme and timer');
}
async function keyboard(browser, base) {
  const p = await browser.newPage({ reducedMotion: 'reduce', viewport: { width: 1024, height: 768 } });
  record(p);
  p.setDefaultTimeout(5000);
  await go(p, base + '?layout=halo');
  const key = (code) => p.keyboard.press(code);
  const focus = (s) => p.locator(s).first().focus();
  const checkFocus = async (selector) => {
    assert(await active(p, selector), 'Focus did not return to ' + selector);
    const visible = await p.evaluate(() => {
      const node = document.activeElement,
        style = getComputedStyle(node);
      return (
        node.matches(':focus-visible') && style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 2
      );
    });
    assert(visible, 'Missing keyboard focus indicator on ' + selector);
  };
  await key('Tab');
  await checkFocus('.skip-nav');
  await key('Enter');
  assert(await active(p, '#app'));
  await key('Tab');
  await checkFocus('.side0 .vote');
  await key('Enter');
  await checkFocus('.side0 .vote');
  await key('z');
  await checkFocus('.side0 .vote');
  await focus('header [data-composition=halo]');
  await key('ArrowRight');
  await checkFocus('[data-composition=shore]');
  await key('End');
  await checkFocus('[data-composition=petal]');
  assert.equal((await read(p, bracketKey)).sets[0].actions, '');
  await key('Tab');
  await checkFocus('#aura-open');
  await key('Enter');
  await checkFocus('#start');
  await key('Tab');
  await checkFocus('#reset-clock');
  await focus('#clock-theme');
  await key('Enter');
  await checkFocus('#clock-theme');
  await key('Tab');
  await checkFocus('#focus');
  await key('Enter');
  await checkFocus('#focus');
  await key('Escape');
  await checkFocus('#focus');
  await focus('dialog [data-composition=petal]');
  await key('Home');
  await checkFocus('dialog [data-composition=halo]');
  await key('Escape');
  await checkFocus('#aura-open');
  await focus('#theme');
  await key('Enter');
  await checkFocus('#theme');
  await key('Tab');
  await key('Enter');
  await key('Escape');
  await checkFocus('#help');
  await focus('nav [data-view=collection]');
  await key('Enter');
  await checkFocus('nav [data-view=collection]');
  await focus('[data-filter=风景]');
  await key('Enter');
  await checkFocus('[data-filter=风景]');
  await focus('.tile [data-open]');
  await key('Enter');
  await key('Escape');
  await checkFocus('.tile [data-open]');
  await focus('nav [data-view=duel]');
  await key('Enter');
  await checkFocus('nav [data-view=duel]');
  await key('ArrowRight');
  assert.equal((await read(p, bracketKey)).sets[0].actions, '1');
  const moving = await p.evaluate(() => ({
    animations: document.getAnimations().length,
    transitions: [...document.querySelectorAll('header *,main *,dialog *')].filter((e) =>
      getComputedStyle(e)
        .transitionDuration.split(',')
        .some((v) => parseFloat(v) > 0)
    ).length,
  }));
  assert.deepEqual(moving, { animations: 0, transitions: 0 });
  await p.context().close();
  console.log('✓ Visible keyboard navigation, arrow-key isolation, modal focus and reduced motion');
}

function surfaceCheck() {
  const dialog = document.querySelector('dialog');
  const container = dialog.open ? dialog : document.documentElement;
  const issues = [];
  if (container.scrollWidth > innerWidth + 1) issues.push('overflow x ' + (container.scrollWidth - innerWidth));
  if (dialog.open && dialog.scrollHeight > innerHeight + 1)
    issues.push('overflow y ' + (dialog.scrollHeight - innerHeight));
  const rect = (node) => node.getBoundingClientRect();
  const visible = (node) => node.getClientRects().length && getComputedStyle(node).visibility !== 'hidden';
  const overlaps = (a, b) =>
    Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 &&
    Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
  const label = (node) => node.id || node.getAttribute('aria-label') || node.textContent;
  const selectors = dialog.open ? 'button,input' : 'header button, .duel-actions button, .expand';
  const buttons = [...container.querySelectorAll(selectors)].filter(visible);
  const live = container.querySelector('#live');
  const form = container.querySelector('#custom-form');
  const finished = container.querySelector('#finished');
  for (const [i, node] of buttons.entries()) {
    const r = rect(node),
      name = label(node);
    if (r.x < -0.5 || r.right > innerWidth + 0.5) issues.push('off left/right ' + name);
    if (dialog.open && (r.y < -0.5 || r.bottom > innerHeight + 0.5)) issues.push('off top/bottom ' + name);
    if (r.width < 24 || r.height < 24) issues.push('tiny target ' + name);
    for (const other of buttons.slice(i + 1)) {
      if (overlaps(r, rect(other))) issues.push(name + ' overlaps ' + label(other));
    }
    if (live && overlaps(r, rect(live))) issues.push(name + ' covers digits');
    if (finished && visible(finished) && overlaps(r, rect(finished)))
      issues.push(name + ' covers finish message');
  }
  if (live) {
    const box = rect(live);
    if (box.x < 0 || box.y < 0 || box.right > innerWidth || box.bottom > innerHeight)
      issues.push('time outside viewport');
    if (visible(form) && overlaps(rect(form), box)) issues.push('form covers digits');
    if (visible(finished)) {
      const actual = rect(finished);
      if (actual.bottom > innerHeight || actual.left < 0 || actual.right > innerWidth)
        issues.push('completion out of bounds');
      if (overlaps(actual, box)) issues.push('completion obscures time');
    }
    const cells = [...live.querySelectorAll('.numerals i')].map((i) => rect(i).width);
    if (cells.length !== 4 || Math.max(...cells) - Math.min(...cells) > 0.1)
      issues.push('unstable digit cells');
    if (
      !getComputedStyle(live).fontFamily.includes('dm-sans') ||
      !document.fonts.check('300 40px dm-sans', '25:00')
    )
      issues.push('font missing');
  }
  return issues;
}
async function responsive(browser, base) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  ctx.on('page', record);
  ctx.setDefaultTimeout(5000);
  const p = await ctx.newPage();
  await go(p, base);
  const issues = [];
  const sizes = [
    [320, 568],
    [360, 640],
    [375, 667],
    [390, 844],
    [393, 852],
    [430, 932],
    [568, 320],
    [640, 360],
    [667, 375],
    [844, 390],
    [932, 430],
    [768, 1024],
    [820, 720],
    [834, 1194],
    [1024, 768],
    [1280, 720],
    [1440, 900],
    [1920, 1080],
  ];
  const inspect = async (code, mode) => {
    for (const [width, height] of sizes) {
      await p.setViewportSize({ width, height });
      const warnings = await p.evaluate(surfaceCheck);
      if (warnings.length) issues.push([code, mode, width, height, warnings]);
    }
  };
  for (const code of candidates) {
    await p.setViewportSize({ width: 390, height: 844 });
    await p.tap('header [data-composition=' + code + ']');
    assert.equal(await look(p), code);
    await inspect(code, 'bracket');
    await p.setViewportSize({ width: 390, height: 844 });
    await p.tap('#aura-open');
    await inspect(code, 'clock');
    await p.tap('#custom');
    await inspect(code, 'custom');
    await p.tap('#custom');
    await p.tap('#focus');
    await inspect(code, 'focus');
    await p.tap('#focus');
    await p.setViewportSize({ width: 390, height: 844 });
    await p.tap('#custom');
    await p.fill('#mins', '0');
    await p.fill('#secs', '1');
    await p.tap('#custom-form button');
    await p.tap('#start');
    await p.waitForSelector('#finished:not([hidden])');
    await inspect(code, 'finished');
    await p.setViewportSize({ width: 390, height: 844 });
    await p.tap('#reset-clock');
    await p.tap('[data-seconds="1500"]');
    await p.tap('#close');
    await p.tap('.side0 .vote');
    await p.tap('#undo');
  }
  await ctx.close();
  if (issues.length) console.error(JSON.stringify(issues, null, 1));
  assert.equal(issues.length, 0);
  console.log(
    '✓ Touch interactions and ' +
      sizes.length * 5 * candidates.length +
      ' viewport, layout and mode combinations'
  );
}

async function test() {
  const opts = process.env.CHROMIUM || (fs.existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : null);
  const browser = await chromium.launch(opts ? { executablePath: opts } : {});
  try {
    if (!process.argv[2]) await new Promise((r) => localServer.listen(0, '127.0.0.1', r));
    const base = process.argv[2] || 'http://127.0.0.1:' + localServer.address().port + '/';
    await migration(browser, base);
    await comparison(browser, base);
    await keyboard(browser, base);
    await responsive(browser, base);
    assert.deepEqual(errorLog, []);
  } finally {
    localServer.close();
    await browser.close();
  }
}
test().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
