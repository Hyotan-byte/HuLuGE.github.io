const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const topbar = $('#top'),
  app = $('#app'),
  modal = $('#modal');
const soloDesign = null;
const key = 'taste-lab:bracket-v1';
let canSave = true,
  store,
  active = false,
  view = 'duel',
  gen = 1,
  reportGen = 1,
  galleryGen = 1,
  filter = '全部';
const current = () => store.runs.at(-1);
const settings = () => store.state;
function readLocal(k) {
  try {
    return JSON.parse(localStorage.getItem(k));
  } catch {
    return null;
  }
}
function saveLocal(k, data) {
  if (soloDesign) return;
  try {
    localStorage.setItem(k, JSON.stringify(data));
  } catch {
    if (canSave) {
      canSave = false;
      toast('浏览器存储不可用。可以从玩法介绍导出进度。', 5000);
    }
  }
}
function save() {
  saveLocal(key, settings());
}
function setMode() {
  document.documentElement.dataset.theme = settings().theme;
  document.documentElement.dataset.layout = look;
  $('meta[name=theme-color]').content = settings().theme === 'dark' ? '#241720' : '#fff5f4';
}
function setSeries(input) {
  store = hydrate(input);
  gen = store.runs.length;
  galleryGen = gen;
  reportGen = gen;
  filter = '全部';
  setMode();
}
let toastHandle;
function toast(str, ms = 2050) {
  const el = $('#toast');
  el.textContent = str;
  el.className = 'show';
  clearTimeout(toastHandle);
  toastHandle = setTimeout(() => {
    el.className = '';
  }, ms);
}
const navTo = (id) => {
  if (modal.open) closeDialog();
  view = id;
  reportGen = gen;
  render();
  window.scrollTo(0, 0);
};
function drawList(parent, immediate = true) {
  const list = parent.querySelectorAll('canvas[data-id]');
  const fillOne = (el) => paint(el, catalog.get(el.dataset.id));
  if (immediate || typeof IntersectionObserver === 'undefined') list.forEach(fillOne);
  else {
    const ob = new IntersectionObserver(
      (parts) =>
        parts.forEach((e) => {
          if (e.isIntersecting) {
            fillOne(e.target);
            ob.unobserve(e.target);
          }
        }),
      { rootMargin: '500px 0px' }
    );
    list.forEach((el) => ob.observe(el));
    observer = ob;
  }
}
let observer;
function render() {
  if (observer) observer.disconnect();
  header();
  if (view === 'collection') collection();
  else if (view === 'profile' || current().champion) profile();
  else duel();
  timerStatus();
}
function header() {
  const nav = [
    ['duel', '对决场', 'duel'],
    ['collection', '设计图鉴', 'grid'],
    ['profile', '审美报告', 'chart'],
  ];

  topbar.innerHTML = `<div class="head-inner">
    <button data-view="duel" class="brand" aria-label="审美炼蛊首页">${mark}<span>审美炼蛊</span></button>
    <nav aria-label="主导航">${nav.map(([id, v, ic]) => `<button data-view="${id}" ${view === id ? 'aria-current="page"' : ''}>${icon(ic, 19)}${v}</button>`).join('')}</nav>
    <div class="head-actions">
      ${layoutPicker()}
      <button id="aura-open" aria-label="打开弥散日晕计时器" title="弥散日晕">${icon('clock', 18)}<span>日晕计时</span></button>
      <button id="timer-return" hidden title="回到计时器"></button>
      ${themeButton()}
      <button class="tool" id="help" aria-label="玩法介绍" title="玩法介绍">${icon('help', 22)}</button></div></div>`;
}
function card(d, i) {
  const arrow = i ? 'right' : 'left',
    label = i ? '第二款' : '第一款';
  return `<article class="entry side${i}">
    <button class="vote" data-vote="${i}" aria-label="${d.name} 选这个，${label}">
      <span class="picture"><canvas data-id="${d.id}" width="720" height="520" role="img" aria-label="${d.name}，25 分钟计时器"></canvas></span>
      <span class="caption"><span class="work-name">${d.name}</span><span class="pick">${icon('heart', 18)}选这个 <kbd>${icon(arrow, 15)}</kbd></span></span>
    </button>
    <button class="expand" data-open="${d.id}" aria-label="放大试用${d.name}" title="放大试用">${icon('expand', 18)}</button>
  </article>`;
}
function duel() {
  const { pair, round, size, n, total, remaining } = current();
  const label = size === 2 ? '决赛' : size === 4 ? '半决赛' : size + ' 进 ' + total;
  app.innerHTML = `<section class="duel">
    <div class="duel-head">
      <div class="stage">${icon('cup', 17)} ${gen > 1 ? `第 ${gen} 代 · ` : ''}第 ${round} 轮 <i></i> ${label}</div>
      <h1>更喜欢哪款<span>计时器？</span></h1>
      <div class="position"><div class="meter" role="progressbar" aria-label="本轮场次" aria-valuenow="${n}" aria-valuemin="1" aria-valuemax="${total}"><div style="width:${(100 * n) / total}%"></div></div><span><b>${pad(n)}</b><em>/</em>${pad(total)}</span></div>
    </div>
    <div class="match">${card(pair[0], 0)}<div class="versus" aria-hidden="true"><span>VS</span></div>${card(pair[1], 1)}</div>
    <div class="duel-actions">
      <button id="undo" ${settings().sets.at(-1).actions ? '' : 'disabled'}>${icon('undo', 18)}撤销</button><span></span>
      <button id="skip" ${remaining > 1 ? 'title="两款都留到本轮稍后比较"' : 'disabled title="本轮只剩这一组"'}>${icon('shuffle', 18)}换一组</button>
    </div>
  </section>`;
  drawList(app);
}
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function action(v) {
  if (active) return;
  const origin = currentControl();
  const previous = current(),
    season = settings().sets.at(-1);
  if (v === 'undo') {
    if (!season.actions) return;
    season.actions = season.actions.slice(0, -1);
  } else {
    if (previous.champion || view !== 'duel' || (v === 's' && previous.remaining <= 1)) return;
    season.actions += v;
  }
  const updated = replay(previous.deck, season);
  store.runs[gen - 1] = updated;
  save();
  const vote = v === '0' || v === '1';
  const selected = vote ? $('.side' + v) : null;
  const finish = () => {
    active = false;
    if ((view !== 'duel' && v !== 'undo') || updated !== current()) return;
    if (view !== 'duel' || updated.champion || previous.champion) {
      navTo('duel');
    } else {
      duel();
      if (!reduced())
        $('.match').animate(
          [
            { opacity: 0.6, transform: 'translateY(6px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 220, easing: 'ease-out' }
        );
    }
    if (origin && !document.activeElement.closest('#top')) {
      if (updated.champion) restoreFocus('#breed');
      else if ($(origin) && !$(origin).disabled && $(origin).offsetWidth) restoreFocus(origin);
      else restoreFocus('.vote');
    }
    if (updated.round > previous.round)
      toast(
        updated.size === 2
          ? '最后一场，选出冠军！'
          : '进入第 ' + updated.round + ' 轮，剩下 ' + updated.size + ' 款'
      );
    else if (v === 's') toast('这两款留到本轮稍后再选');
    else if (v === 'undo') toast('已撤销上一步');
    $('#notice').textContent = updated.champion
      ? '冠军是' + updated.champion.name
      : '第' + updated.round + '轮，第' + updated.n + '组。' + updated.pair.map((x) => x.name).join('和');
  };
  if (selected && !reduced()) {
    active = true;
    selected.classList.add('chosen');
    $('.side' + (1 - Number(v))).classList.add('out');
    setTimeout(finish, 168);
  } else finish();
}
function nextSeason() {
  if (!current().champion) return;
  if (gen >= 1000) {
    toast('已达到单个存档的代数上限，可以导出记录后重新开局。');
    return;
  }
  setSeries({ ...settings(), sets: [...settings().sets, newSeason()] });
  save();
  navTo('duel');
  restoreFocus('.vote');
  toast('第 ' + gen + ' 代已生成，冠军和 15 款新设计入场。');
}
function likeButton(d, kind = 'tile-like') {
  const yes = settings().liked.includes(d.id);
  return `<button class="${kind}" data-like="${d.id}" aria-pressed="${yes}" aria-label="${yes ? '取消收藏' : '收藏'}${d.name}" title="${yes ? '取消收藏' : '收藏'}">${icon('heart', 19)}</button>`;
}
function syncLikes() {
  $$('[data-like]').forEach((el) => {
    const d = catalog.get(el.dataset.like);
    if (!d) return;
    const on = settings().liked.includes(d.id);
    el.setAttribute('aria-pressed', String(on));
    el.title = on ? '取消收藏' : '收藏';
    el.setAttribute('aria-label', el.title + d.name);
  });
  if ($('#heart-count')) $('#heart-count').textContent = settings().liked.length;
}
function toggleLike(id) {
  const s = settings(),
    on = !s.liked.includes(id),
    d = catalog.get(id);
  if (on) s.liked.push(id);
  else s.liked = s.liked.filter((x) => x !== id);
  save();
  syncLikes();
  if (view === 'collection') {
    if (filter === '已收藏' && !on && !modal.open) {
      collection();
      if (!restoreFocus('.tile-like')) restoreFocus('[data-filter="已收藏"]');
    }
  }
  if (!modal.open) toast(on ? '已收藏「' + d.name + '」' : '已取消收藏');
}
function canvasOf(d) {
  return `<canvas width="720" height="520" data-id="${d.id}" role="img" aria-label="${d.name}计时器"></canvas>`;
}
function genSelect(value) {
  if (gen === 1) return '';
  return `<select aria-label="选择代数" class="gen-select">${store.runs
    .map(
      (r, i) =>
        `<option value="${i + 1}" ${value === i + 1 ? 'selected' : ''}>第 ${i + 1} 代${r.champion ? ' · 已完成' : ' · 进行中'}</option>`
    )
    .reverse()
    .join('')}</select>`;
}
function tile(d, annotation = '') {
  return `<article class="tile">
    <button data-open="${d.id}" aria-label="${d.name} ${annotation || d.group}，试用计时器">${canvasOf(d)}
      <span class="tile-bottom"><b>${d.name}</b><small>${annotation || d.group}</small></span>
    </button>${likeButton(d)}
  </article>`;
}
function collection() {
  observer?.disconnect();
  const session = store.runs[galleryGen - 1],
    deck = session.deck,
    liked = settings().liked;
  const tabs = galleryGen === 1 ? ['全部', '已收藏', ...groupNames] : ['全部', '已收藏', '衍生'];
  const subset =
    filter === '已收藏'
      ? [...liked].reverse().map((id) => catalog.get(id))
      : filter === '全部'
        ? deck
        : deck.filter((d) => d.group === filter);
  app.innerHTML = `<section class="page collection">
    <div class="page-head"><div><h1>设计图鉴</h1>
      <p>${filter === '已收藏' ? '所有代的收藏都在这里。' : '共 ' + deck.length + ' 款，点击任一设计即可试用。'}</p></div>
      ${genSelect(galleryGen)}</div>
    <div class="filters" aria-label="设计分类">${tabs.map((tag) => `<button class="chip" aria-pressed="${tag === filter}" data-filter="${tag}">${tag === '已收藏' ? icon('heart', 16) : ''}${tag}${tag === '已收藏' ? '<small id="heart-count">' + liked.length + '</small>' : ''}</button>`).join('')}</div>
    ${
      subset.length
        ? `<div class="grid">${subset.map((d) => tile(d, session.champion === d ? '本代冠军' : d.gen ? '第 ' + d.gen + ' 代' : '')).join('')}</div>`
        : `<div class="empty"><div class="bubble">${icon('heart', 34)}</div><h2>还没收藏设计</h2><p>在图鉴里点一下爱心，就能留住喜欢的计时器。</p><button class="btn primary" data-filter="全部">去逛图鉴${icon('right', 17)}</button></div>`
    }
    </section>`;
  drawList(app, false);
}
function meterItem(m) {
  const desc = m.total
    ? m.pos === m.neg
      ? '两边各 ' + m.pos + ' 次'
      : m.count + ' / ' + m.total + ' 次偏向' + m.label
    : '还没有明显差异的对局';
  const left = m.neg > m.pos,
    right = m.pos > m.neg;
  return `<div class="axis">
    <div class="axis-title"><b>${m.title}</b><small>${desc}</small></div>
    <div class="axis-bar ${!m.total ? 'unrated' : ''}"><span class="${left ? 'strong' : ''}">${m.low}</span>
    <div class="rail"><i style="left:${Math.min(50, m.pct)}%;width:${Math.abs(m.pct - 50)}%"></i><em style="left:${m.pct}%"></em></div><span class="${right ? 'strong' : ''}">${m.high}</span></div>
  </div>`;
}
function colors(d) {
  return `<div class="colors">${d.pal.map((color) => `<button aria-label="复制颜色 ${color}" data-hex="${color}"><span style="background:${color}"></span>${color.toUpperCase()}</button>`).join('')}</div>`;
}
function profile() {
  const n = view === 'profile' ? reportGen : gen,
    r = store.runs[n - 1],
    w = r.champion || r.leaders[0];
  const completed = !!r.champion,
    rec = r.records;
  const heading = view === 'profile' ? '审美报告' : '你的冠军诞生了';
  const head = `<div class="page-head"><div><h1>${heading}</h1>
    <p>第 ${n} 代 · ${r.deck.length} 款设计 · 已选择 ${rec.length} 次</p></div>
    <div class="head-btns">${genSelect(n)}${rec.length ? `<button class="btn" id="recap">${icon('clock', 17)}对决记录</button>` : ''}</div>
    </div>`;
  if (!w) {
    app.innerHTML = `<section class="page report">${head}
    <div class="empty"><div class="bubble">${icon('chart', 36)}</div><h2>第一眼，你会选哪边？</h2>
    <p>选完第一组，这里就会开始记录你对颜色、排版和风格的偏好。</p>
    <button class="btn primary" data-view="duel">去对决场${icon('right', 18)}</button></div></section>`;
    return;
  }
  const next = completed && n === gen,
    lead = completed ? '本代冠军' : '暂时领先';
  const notice = next
    ? '保留冠军，让四强的配色和字体组合成 15 款新设计。'
    : completed
      ? '这是第 ' + n + ' 代的最终结果。'
      : '本代还有 ' + (r.deck.length - 1 - rec.length) + ' 场，继续选出你最喜欢的一款。';
  app.innerHTML = `<section class="page report">
    ${head}
    <div class="feature">
      <div class="featured-art"><button data-open="${w.id}" title="试用${w.name}">${canvasOf(w)}</button>${likeButton(w)}</div>
      <div class="featured-info">
        <span class="stage">${icon(completed ? 'cup' : 'star', 18)}${lead} <i></i> ${r.wins.get(w.id)} 场胜出</span>
        <h2>${w.name}</h2><p>${notice}</p>
        <div class="buttons">${
          next
            ? `<button class="btn primary" id="breed">${icon('star', 17)}生成下一代</button>`
            : `<button class="btn primary" data-view="duel">${icon('duel', 17)}${completed ? '回到当前对决' : '继续对决'}</button>`
        }
        <button class="btn" data-open="${w.id}">${icon('clock', 17)}用它计时</button></div>
      </div>
    </div>
    <div class="report-columns">
      <section class="panel">
        <div class="eyebrow">视觉偏好</div><h2>${readout(rec)}</h2>
        <p>只统计本代中该特征差异明显的对局。圆点越靠近一侧，代表你选择这一侧的次数越多。</p>
        <div class="axes">${scores(rec).map(meterItem).join('')}</div>
      </section>
      <div class="report-stack">
        <section class="panel"><div class="eyebrow">${lead} · ${w.name}</div><h2>灵感色板</h2><p>点任一色块，复制它的色值。</p>${colors(w)}</section>
        <section class="panel prompt-panel"><div class="eyebrow">带走你的偏好</div>
          <h2>给 Codex 的设计提示词</h2>
          <p>把喜欢的颜色、字体和构图写进下一次设计需求。</p>
          <div class="brief-modes"><button class="chip" data-brief="general" aria-pressed="true">用于新项目</button><button class="chip" data-brief="timer" aria-pressed="false">再做计时器</button></div>
          <textarea class="brief" id="brief" aria-label="设计提示词" readonly>${brief(r, n)}</textarea>
          <button class="btn primary" id="copy-brief">${icon('copy', 17)}复制提示词</button>
        </section>
      </div>
    </div>
    ${completed ? `<section class="finalists"><h2>本代四强</h2><div class="grid">${r.finalists.map((item, i) => tile(item, ['冠军', '亚军', '四强', '四强'][i])).join('')}</div></section>` : ''}
    <div class="report-actions">
      ${completed && n === gen ? `<button class="btn" id="undo">${icon('undo', 17)}重选决赛</button>` : ''}
      <button class="btn" id="export">${icon('download', 17)}导出进度</button>
      <button class="btn" id="restart">${icon('reset', 17)}重新开局</button>
    </div>
    </section>`;
  drawList(app);
}
