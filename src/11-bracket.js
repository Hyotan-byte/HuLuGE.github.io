const preferenceAxes = [
  ['明暗', '暗色', '亮色', '用低明度底色承托清晰的浅色数字', '用浅色、透亮的背景衬托深色数字'],
  ['色温', '冷调', '暖调', '以蓝、青或冷灰作为主色调', '以琥珀色、米色或暖红作为主色调'],
  [
    '信息量',
    '简洁',
    '丰富',
    '精简装饰，扩大留白，让时间成为唯一视觉重心',
    '保留纹理、装饰与层次，在四周安排值得细看的细节',
  ],
  ['形状', '几何', '自然', '采用规整的网格、直线和明确对齐的几何形状', '使用自由曲线、自然轮廓和柔和的转折'],
  [
    '饱和度',
    '柔和',
    '鲜明',
    '降低大面积色块的饱和度，靠明暗拉开层次',
    '用饱和的主题色和少量对比色强化视觉焦点',
  ],
  ['气质', '复古', '未来', '从旧式器物、纸张或传统印刷中提取质感', '借鉴数字仪表和光学材质，突出未来感'],
];
function scores(records) {
  return preferenceAxes.map(([title, low, high, loTip, hiTip], axis) => {
    let pos = 0,
      neg = 0;
    for (const x of records) {
      const diff = x.w.traits[axis] - x.l.traits[axis];
      if (diff >= 2) pos++;
      if (diff <= -2) neg++;
    }
    const total = pos + neg,
      yes = pos > neg;
    return {
      axis,
      title,
      low,
      high,
      neg,
      pos,
      total,
      count: Math.max(neg, pos),
      label: pos === neg ? '均衡' : yes ? high : low,
      tip: yes ? hiTip : loTip,
      weight: Math.abs(pos - neg) / (total + 4),
      pct: total ? Math.round((100 * pos) / total) : 50,
    };
  });
}
function readout(records) {
  const ranked = scores(records)
    .filter((x) => x.total >= 3 && x.weight > 0.11)
    .sort((a, b) => b.weight - a.weight);
  if (!ranked.length) return records.length < 5 ? '还在认识你的审美' : '风格偏好比较均衡';
  return ranked
    .slice(0, 3)
    .map((x) => x.label)
    .join(' · ');
}
function arrange(deck, seed, curated) {
  const rand = rng(seed);
  const first = curated
    ? ['dusk', 'pulse', 'linen', 'cat', 'synth', 'tide', 'bau', 'grove', 'flip', 'aura', 'toast', 'monolith']
    : [];
  const rest = shuffled(
    deck.filter((d) => !first.includes(d.id)),
    rand
  );
  const order = first.map((id) => catalog.get(id));
  while (rest.length) {
    const d = rest.pop();
    let i = rest.findIndex((x) => x.group !== d.group);
    if (i < 0) i = rest.length - 1;
    order.push(d, rest.splice(i, 1)[0]);
  }
  return order;
}
// Replay a compact record of votes and deferrals. A deferral rotates a pair
// to the back of this round without eliminating either design.
function replay(deck, season) {
  let queue = arrange(deck, season.seed, season.curated),
    next = [],
    round = 1;
  const size = deck.length,
    records = [],
    wins = new Map();
  let champion = null;
  for (const v of season.actions) {
    if (champion) throw Error('This season is already complete');
    if (v === 's') {
      if (queue.length < 4) throw Error('Cannot defer the last pair');
      queue.push(...queue.splice(0, 2));
      continue;
    }
    if (v !== '0' && v !== '1') throw Error('Invalid vote');
    const pair = queue.splice(0, 2),
      w = pair[Number(v)],
      l = pair[1 - Number(v)];
    records.push({ round, w, l, num: next.length + 1 });
    next.push(w);
    wins.set(w.id, (wins.get(w.id) || 0) + 1);
    if (!queue.length) {
      if (next.length === 1) {
        champion = w;
        continue;
      }
      queue = shuffled(next, rng((season.seed + round * 2045147) >>> 0));
      next = [];
      round++;
    }
  }
  const pair = queue.slice(0, 2);
  const leaders = [...deck]
    .filter((d) => wins.has(d.id))
    .sort(
      (a, b) =>
        wins.get(b.id) - wins.get(a.id) ||
        records.findLastIndex((x) => x.w === b) - records.findLastIndex((x) => x.w === a)
    );
  const finalists = champion ? [champion, records.at(-1).l, records.at(-2).l, records.at(-3).l] : [];
  return {
    deck,
    round,
    pair,
    records,
    wins,
    champion,
    leaders,
    finalists,
    remaining: queue.length / 2,
    n: Math.min(next.length + 1, size / 2 ** round),
    size: size / 2 ** (round - 1),
    total: size / 2 ** round,
  };
}
function newSeason(curated = false) {
  return { seed: Math.floor(Math.random() * 4294967296), actions: '', curated };
}
function cleanState(prev) {
  return {
    version: 1,
    sets: [newSeason(!prev)],
    theme: prev?.theme || 'light',
    sound: prev?.sound === true,
    liked: (prev?.liked || []).filter((id) => seedDeck.some((d) => d.id === id)),
  };
}
function hydrate(input) {
  if (input?.version !== 1 || !Array.isArray(input.sets) || !input.sets.length || input.sets.length > 1000)
    throw Error('Invalid generation count');
  const sets = input.sets.map(({ seed, actions, curated }, i) => {
    if (
      typeof actions !== 'string' ||
      actions.length > 100000 ||
      !Number.isSafeInteger(seed) ||
      seed < 0 ||
      seed >= 4294967296
    )
      throw Error('Invalid history');
    return { seed, actions, curated: i === 0 && curated === true };
  });
  const accepted = new Map(seedDeck.map((d) => [d.id, d])),
    runs = [];
  let deck = seedDeck;
  sets.forEach((s, i) => {
    if (i > 0) {
      if (runs.at(-1).champion === null) throw Error('Missing winner');
      deck = breed(runs.at(-1).finalists, i + 1, s.seed);
      deck.forEach((d) => accepted.set(d.id, d));
    }
    runs.push(replay(deck, s));
  });
  catalog.clear();
  accepted.forEach((d, id) => catalog.set(id, d));
  const liked = Array.isArray(input.liked) ? [...new Set(input.liked.filter((id) => accepted.has(id)))] : [];
  const state = {
    version: 1,
    sets,
    theme: input.theme === 'dark' ? 'dark' : 'light',
    sound: input.sound === true,
    liked,
  };
  return { state, runs };
}
