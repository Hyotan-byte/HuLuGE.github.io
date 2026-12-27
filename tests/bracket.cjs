const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const src = (f) => fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8');
const files = JSON.parse(src('order.json')).filter((p) => p === 'paint.js' || /^\d+/.test(p));
const model = new Function(
  "'use strict';\n" +
    files.map(src).join('\n;\n') +
    '\nreturn {seedDeck,fonts,catalog,hydrate,replay,cleanState,breed,scores,rng,contrast,fmt,brief,referenceFor}'
)();
const {
  seedDeck,
  fonts,
  catalog,
  hydrate,
  replay,
  cleanState,
  breed,
  scores,
  rng,
  contrast,
  fmt,
  brief,
  referenceFor,
} = model;
test('64 named designs, eight balanced styles, five swatches and six attributes each', () => {
  assert.equal(seedDeck.length, 64);
  assert.equal(new Set(seedDeck.map((d) => d.name)).size, 64);
  assert.equal(new Set(seedDeck.map((d) => d.group)).size, 8);
  for (const d of seedDeck) {
    assert.equal(seedDeck.filter((x) => x.group === d.group).length, 8);
    assert.equal(d.pal.length, 5);
    assert.equal(d.traits.length, 6);
    assert.ok(d.pal.every((s) => /^#[a-f\d]{6}$/i.test(s)));
    assert.ok(d.traits.every((x) => Number.isInteger(x) && Math.abs(x) <= 2));
    assert.ok(fonts[d.font]);
    assert.ok(!referenceFor(d).includes('undefined'));
  }
  assert.equal(fmt(5999), '99:59');
  assert.equal(fmt(4), '00:04');
});
test('every candidate plays once per round; deferring and undo never drop a candidate', () => {
  for (let seed = 0; seed < 80; seed++) {
    const rand = rng(seed),
      season = { seed, curated: seed % 2 === 0, actions: '' };
    const seen = new Map(),
      names = (x) => x.pair.map((d) => d.id);
    let run = replay(seedDeck, season);
    while (!run.champion) {
      if (rand() < 0.58 && run.remaining > 1) {
        const old = names(run);
        season.actions += 's';
        run = replay(seedDeck, season);
        assert.ok(!names(run).some((id) => old.includes(id)));
      }
      let set = seen.get(run.round);
      if (!set) {
        set = new Set();
        seen.set(run.round, set);
      }
      names(run).forEach((id) => {
        assert(!set.has(id));
        set.add(id);
      });
      const v = rand() > 0.5 ? '1' : '0';
      season.actions += v;
      const next = replay(seedDeck, season);
      assert.equal(next.records.at(-1).w, run.pair[+v]);
      assert.deepEqual(
        names(replay(seedDeck, { ...season, actions: season.actions.slice(0, -1) })),
        names(run)
      );
      run = next;
    }
    assert.deepEqual(
      [...seen.values()].map((s) => s.size),
      [64, 32, 16, 8, 4, 2]
    );
    assert.equal(run.records.length, 63);
    assert.equal(run.wins.get(run.champion.id), 6);
    assert.equal(run.finalists.length, 4);
    assert.equal(new Set(run.finalists).size, 4);
    assert.equal(run.finalists[0], run.champion);
    assert.equal(run.leaders[0], run.champion);
    assert.ok(brief(run, 1).includes(run.champion.name));
  }
});
test('a generation keeps its winner and creates 15 deterministic variants from the top four', () => {
  const s = cleanState();
  s.sets[0].actions = '01'.repeat(31) + '1';
  const rand = rng(37429);
  for (let i = 0; i < 25; i++)
    s.sets.push({ seed: Math.floor(rand() * 4294967296), actions: '011010011100011' });
  const series = hydrate(s).runs;
  assert.equal(series.length, 26);
  series.slice(1).forEach((run, i) => {
    const prev = series[i];
    assert.equal(run.deck[0].id, prev.champion.id);
    assert.equal(new Set(run.deck.map((d) => d.id)).size, 16);
    assert.equal(new Set(run.deck.slice(1).map((d) => d.layout)).size, 15);
    for (const d of run.deck.slice(1)) {
      assert.ok(d.parents.every((id) => prev.finalists.some((d) => d.id === id)));
      assert.notEqual(d.parents[0], d.parents[1]);
      assert.ok(contrast(d.pal[0], d.pal[1]) > 4);
    }
    assert.equal(run.wins.get(run.champion.id), 4);
    assert.equal(run.records.length, 15);
  });
  const again = hydrate(JSON.parse(JSON.stringify(s)));
  assert.equal(JSON.stringify(again.runs), JSON.stringify(series));
  assert.equal(catalog.size, 64 + 25 * 15);
  hydrate(cleanState());
  assert.equal(catalog.size, 64);
});
test('invalid or unfinished sessions are refused, unknown favorites are ignored', () => {
  for (const s of [
    null,
    {},
    { version: 2 },
    { version: 1, sets: [] },
    { version: 1, sets: [{ seed: 1, actions: 'Z' }] },
    { version: 1, sets: [{ seed: 1, actions: '0'.repeat(64) }] },
    {
      version: 1,
      sets: [
        { seed: 3, actions: '' },
        { seed: 4, actions: '' },
      ],
    },
  ])
    assert.throws(() => hydrate(s));
  const state = cleanState();
  state.liked = ['dusk', 'dusk', '<html>'];
  assert.deepEqual(hydrate(state).state.liked, ['dusk']);
});
test('reports only count clear contrasts and never count skips', () => {
  const same = Array(6).fill(1),
    dusk = { traits: same },
    pulse = { traits: same.map((x) => -x) },
    other = { traits: Array(6).fill(0) };
  const t = scores([
    { w: dusk, l: pulse },
    { w: dusk, l: other },
    { w: pulse, l: dusk },
  ]);
  assert(t.every((r) => r.total === 2 && r.pos === 1 && r.neg === 1 && r.pct === 50));
  const r = replay(seedDeck, { seed: 55, actions: 'ssssss' });
  assert(scores(r.records).every((x) => x.total === 0));
});
