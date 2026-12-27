// Layout is a presentation preference. Keep it separate from the replayable tournament.
const layoutKey = 'taste-lab:layout-v1';
const layouts = [
  [
    'halo',
    '日轮',
    '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5" fill="currentColor" stroke="none"/>',
  ],
  [
    'shore',
    '云岸',
    '<path d="M2 14c4-6 8-6 12-3s6 2 8 0M2 19c4-6 8-6 12-3s6 2 8 0"/><path d="M7 6a5.5 5.5 0 0 1 10 1"/>',
  ],
  [
    'petal',
    '花影',
    '<path d="M12 12C0 11 3 1 8 4c2 1 4 5 4 8Zm0 0c1-12 11-9 8-4-1 2-5 4-8 4Zm0 0c12 1 9 11 4 8-2-1-4-5-4-8Zm0 0C11 24 1 21 4 16c1-2 5-4 8-4Z"/>',
  ],
];
const layoutName = (id) => layouts.find(([code]) => code === id)?.[1];
const query = new URLSearchParams(location.search);
let look = [soloDesign?.composition, query.get('layout'), readLocal(layoutKey), 'halo'].find(layoutName);

function layoutPicker() {
  return `<div class="layouts" role="group" aria-label="切换构图">${layouts
    .map(
      ([id, title, svg]) =>
        `<button data-composition="${id}" title="${title}构图" aria-label="${title}构图" aria-pressed="${look === id}">
      <svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6">${svg}</svg>
      <span>${title}</span></button>`
    )
    .join('')}</div>`;
}
function updateRoute(showTimer = false) {
  if (soloDesign || !/^https?:$/.test(location.protocol)) return;
  const link = new URL(location.href);
  link.searchParams.set('layout', look);
  if (showTimer) link.searchParams.set('timer', 'aura');
  else link.searchParams.delete('timer');
  if (location.href !== link.href) history.replaceState(history.state, '', link);
}
function chooseLayout(id) {
  if (!layoutName(id)) return;
  look = id;
  document.documentElement.dataset.layout = look;
  $$('[data-composition]').forEach((btn) =>
    btn.setAttribute('aria-pressed', String(id === btn.dataset.composition))
  );
  saveLocal(layoutKey, look);
  updateRoute(modal.open && modal.classList.contains('aura'));
  if (!soloDesign) {
    observer?.disconnect();
    drawList(app, view !== 'collection');
  }
  if (modal.open) timerStatus();
}
function layoutKeydown(e) {
  const target = e.target.closest('[data-composition]');
  if (!target) return false;
  const list = [...target.closest('.layouts').children];
  const i = list.indexOf(target),
    n = list.length;
  const next = { ArrowLeft: (i + n - 1) % n, ArrowRight: (i + 1) % n, Home: 0, End: n - 1 }[e.key];
  if (next === undefined) return false;
  e.preventDefault();
  chooseLayout(list[next].dataset.composition);
  list[next].focus({ preventScroll: true });
  return true;
}
function themeButton() {
  const dark = settings().theme === 'dark';
  return `<button class="tool" id="theme" aria-label="切到${dark ? '浅' : '深'}色模式" title="切换主题">${icon(dark ? 'sun' : 'moon', 21)}</button>`;
}
function auraHeader(d) {
  return `<div class="sun-head">
    <div class="sun-title">${soloDesign ? mark : `<button id="close" class="tool" aria-label="关闭计时器，返回审美炼蛊" title="返回审美炼蛊">${icon('left', 22)}</button>`}
      <h2 id="dialog-title">${d.name}</h2></div>
    ${layoutPicker()}
    <div class="sun-tools">
      ${soloDesign ? '' : likeButton(d, 'tool') + '<button id="save-timer" class="tool" aria-label="下载这款计时器" title="下载这款计时器">' + icon('download', 20) + '</button>'}
      <button class="tool" id="clock-theme" aria-label="切换深浅模式" title="切换深浅模式">${icon(settings().theme === 'dark' ? 'sun' : 'moon', 20)}</button>
      <button id="focus" class="tool" aria-label="进入专注模式" title="进入专注模式">${icon('expand', 18)}</button>
    </div>
  </div>`;
}
function auraFace() {
  const digits = (unit) => `<span class="numerals" data-unit="${unit}"><i></i><i></i></span>`;
  return `<div class="sun-face">
    <div class="sun-wash" aria-hidden="true"><i></i><i></i></div>
    <svg class="orbit" viewBox="0 0 600 600" aria-hidden="true">
      <circle cx="300" cy="300" r="287" />
      <circle class="elapsed" cx="300" cy="300" r="287" pathLength="1" transform="rotate(-90 300 300)"/>
      <circle class="bead" cx="300" cy="13" r="6.5" />
    </svg>
    <div id="live" class="aura-time" role="img">
      ${digits('分')}<span class="separator" aria-hidden="true"><i></i><i></i></span>${digits('秒')}
    </div>
    <svg class="tideline" viewBox="0 0 600 92" aria-hidden="true">
      <path id="wave" pathLength="1" d="M12 49C192 139 369 -34 588 42"/>
      <use class="elapsed" href="#wave"/>
      <circle class="pearl" cx="12" cy="49" r="6.4"/>
    </svg>
    <span class="sr" id="time-live" role="timer"></span><span id="finished" role="status" hidden></span>
  </div>`;
}
function drawAura(node, remaining, total) {
  const stamp = fmt(remaining),
    digits = stamp.replace(':', '');
  node.dataset.time = stamp;
  node.querySelectorAll('.numerals i').forEach((place, i) => {
    if (place.textContent !== digits[i]) place.textContent = digits[i];
  });
  const portion = clamp(1 - remaining / total);
  modal.style.setProperty('--elapsed', String(portion));
  if (look === 'shore') {
    const wave = $('#wave'),
      dot = $('.pearl');
    const pt = wave.getPointAtLength(portion * wave.getTotalLength());
    dot.setAttribute('cx', pt.x);
    dot.setAttribute('cy', pt.y);
  }
}
function restoreFocus(selector) {
  const target = $(selector);
  if (!target || target.disabled || !target.getClientRects().length) return false;
  target.focus({ preventScroll: true });
  return document.activeElement === target;
}
function currentControl() {
  const btn = document.activeElement;
  if (!btn || btn === document.body) return '';
  if (btn.id) return '#' + CSS.escape(btn.id);
  if (btn.closest('nav')) return 'nav [data-view="' + btn.dataset.view + '"]';
  if (btn.classList.contains('brand')) return '.brand';
  for (const attr of ['data-composition', 'data-view', 'data-vote', 'data-filter', 'data-like', 'data-open']) {
    if (btn.hasAttribute(attr)) return '[' + attr + '="' + CSS.escape(btn.getAttribute(attr)) + '"]';
  }
  return btn.classList.contains('gen-select') ? '.gen-select' : '';
}
