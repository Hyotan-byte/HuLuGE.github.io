// A single countdown follows the visitor when they switch designs. Its wall-clock
// deadline keeps the displayed time correct after the browser throttles a tab.
const timerKey = 'taste-lab:clock-v1';
const newClock = () => ({ id: 'dusk', total: 1500, left: 1500, end: 0, used: false });
let timer = newClock(),
  ticker,
  audioCtx;
function validClock(x) {
  return (
    x &&
    catalog.has(x.id) &&
    [x.left, x.total, x.end].every(Number.isSafeInteger) &&
    x.total >= 1 &&
    x.total <= 5999 &&
    x.left <= x.total &&
    x.left >= 0 &&
    x.end >= 0
  );
}
function prepareSound() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  } catch {}
}
function alertTone() {
  if (!settings().sound || !audioCtx) return;
  try {
    const osc = audioCtx.createOscillator(),
      vol = audioCtx.createGain(),
      t = audioCtx.currentTime;
    osc.frequency.value = 830;
    vol.gain.setValueAtTime(0.0001, t);
    vol.gain.exponentialRampToValueAtTime(0.16, t + 0.02);
    vol.gain.exponentialRampToValueAtTime(0.0001, t + 0.92);
    osc.connect(vol).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 1);
  } catch {}
}
function timerStatus() {
  const chip = $('#timer-return'),
    active = timer.used || timer.end > 0;
  if (chip) {
    chip.hidden = !active;
    chip.toggleAttribute('data-aura', timer.id === 'aura');
    if (active)
      chip.setAttribute(
        'aria-label',
        '返回' + (catalog.get(timer.id)?.name || '计时器') + '，剩余 ' + fmt(timer.left)
      );
    if (active)
      chip.innerHTML = icon(timer.end ? 'clock' : timer.left === 0 ? 'check' : 'pause', 15) + fmt(timer.left);
  }
  const pageName = soloDesign ? soloDesign.name + ' · 计时器' : '审美炼蛊 · 计时器对决';
  document.title = (active ? (timer.left === 0 ? '时间到' : fmt(timer.left)) + ' · ' : '') + pageName;
  if (!modal.open || modal.dataset.type !== 'timer') return;
  const canvas = $('#live');
  if (canvas) {
    const el = $('#start');
    const mainLabel =
      icon(timer.end ? 'pause' : 'play', 18) +
      (timer.end ? '暂停' : !timer.left ? '再来一次' : timer.used ? '继续' : '开始');
    if (el.dataset.label !== mainLabel) {
      el.innerHTML = mainLabel;
      el.dataset.label = mainLabel;
    }
    $('#time-live').textContent = fmt(timer.left);
    canvas.setAttribute('aria-label', '剩余 ' + fmt(timer.left));
    const finish = $('#finished');
    finish.hidden = timer.left !== 0;
    if (timer.left === 0) finish.textContent = '时间到！';
    $$('.durations button').forEach((b) => {
      b.setAttribute(
        'aria-pressed',
        String(
          b.dataset.seconds
            ? Number(b.dataset.seconds) === timer.total
            : ![300, 900, 1500, 2700].includes(timer.total)
        )
      );
      b.disabled = !!timer.end;
    });
    const sound = $('#sound');
    sound.setAttribute('aria-pressed', String(settings().sound));
    sound.title = (settings().sound ? '关闭' : '开启') + '结束提示音';
    sound.setAttribute('aria-label', sound.title);
    sound.innerHTML = icon(settings().sound ? 'volume' : 'mute', 20);
    if (timer.id === 'aura') drawAura(canvas, timer.left, timer.total);
    else paint(canvas, catalog.get(timer.id), timer.left, timer.total);
  }
}
function tick() {
  if (!timer.end) return;
  const secs = clamp(Math.ceil((timer.end - Date.now()) / 1000), 0, timer.total);
  if (timer.left === secs && secs > 0) return;
  timer.left = secs;
  if (!secs) {
    timer.end = 0;
    clearInterval(ticker);
    saveLocal(timerKey, timer);
    alertTone();
    if (!modal.open) toast('时间到！休息一下吧。', 5500);
  }
  timerStatus();
}
function timerChanged(persist = true) {
  clearInterval(ticker);
  if (timer.end) ticker = setInterval(tick, 200);
  if (persist) saveLocal(timerKey, timer);
  timerStatus();
}
function startStop() {
  if (timer.end) {
    tick();
    timer.end = 0;
  } else {
    if (settings().sound) prepareSound();
    if (!timer.left) timer.left = timer.total;
    timer.end = Date.now() + 1000 * timer.left;
    timer.used = true;
    closeCustom();
  }
  timerChanged();
}
function setDuration(seconds) {
  if (!Number.isSafeInteger(seconds) || seconds < 1 || seconds > 5999) return;
  timer.total = seconds;
  timer.left = seconds;
  timer.end = 0;
  timer.used = false;
  closeCustom();
  timerChanged();
}
function closeCustom() {
  const form = $('#custom-form');
  if (!form) return;
  form.hidden = true;
  $('#custom').setAttribute('aria-expanded', 'false');
}
function toggleCustom() {
  const form = $('#custom-form');
  form.hidden = !form.hidden;
  $('#custom').setAttribute('aria-expanded', String(!form.hidden));
  if (form.hidden) return;
  $('#mins').value = Math.floor(timer.total / 60);
  $('#secs').value = timer.total % 60;
  $('#secs').setCustomValidity('');
  $('#mins').focus();
  $('#mins').select();
}
function toggleFocus() {
  closeCustom();
  const big = modal.classList.toggle('immersive');
  const btn = $('#focus');
  btn.title = big ? '退出专注模式' : '进入专注模式';
  btn.setAttribute('aria-label', btn.title);
  btn.innerHTML = icon(big ? 'close' : 'expand', big ? 24 : 18);
  modal.scrollTop = 0;
  timerStatus();
}
function openTimer(id, direct = false) {
  const d = catalog.get(id);
  if (!d) return;
  if (!modal.open) dialogOrigin = currentControl();
  timer.id = d.id;
  const isAura = id === 'aura';
  const origins =
    d.parents && !soloDesign ? '来自 ' + d.parents.map((k) => catalog.get(k).name).join(' × ') : d.group;
  const extra = `<button id="focus" class="tool" aria-label="进入专注模式" title="进入专注模式">${icon('expand', 18)}</button>${soloDesign ? '' : likeButton(d, 'tool')}`;
  const clockControls = `
    <div class="clockbar">
      <div class="durations">${[5, 15, 25, 45].map((n) => `<button class="chip" data-seconds="${n * 60}">${n} 分</button>`).join('')}<button id="custom" class="chip" aria-controls="custom-form" aria-expanded="false">自定</button></div>
      <form id="custom-form" hidden>
        <label><input type="number" required inputmode="numeric" min="0" max="99" step="1" id="mins"> 分</label>
        <label><input type="number" required inputmode="numeric" min="0" max="59" step="1" id="secs"> 秒</label>
        <button class="btn primary" type="submit">设定</button>
      </form>
      <div class="clock-buttons">
        <button class="circle" id="sound" aria-label="提示音"></button>
        <button class="btn primary" id="start" autofocus>开始</button>
        <button class="circle" id="reset-clock" title="重置倒计时" aria-label="重置倒计时">${icon('reset', 20)}</button>
      </div>
    </div>
    `;
  modal.classList.toggle('aura', isAura);
  if (isAura) {
    modal.dataset.type = 'timer';
    modal.innerHTML = `<div class="sun-scene">${auraHeader(d)}<div class="sun-stage">${auraFace()}${clockControls}</div></div>`;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    updateRoute(true);
  } else {
    openDialog(
      'timer',
      d.name,
      `
      <div class="live-frame"><canvas id="live" role="img" width="720" height="520"></canvas><span class="sr" id="time-live" role="timer"></span>
      <span id="finished" role="status" hidden></span></div>
      ${clockControls}
      ${
        soloDesign
          ? ''
          : `<div class="clock-extra">
        <span>${origins}</span>
        <button class="download-label" id="save-timer">${icon('download', 16)}下载这款计时器</button>
      </div>`
      }`,
      extra
    );
  }
  restoreFocus('#start');
  tick();
  timerChanged(!direct);
  $('#custom-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const seconds = Number($('#mins').value) * 60 + Number($('#secs').value);
    if (seconds < 1) {
      $('#secs').setCustomValidity('请至少设置 1 秒。');
      $('#secs').reportValidity();
      return;
    }
    setDuration(seconds);
    restoreFocus('#start');
  });
  $('#custom-form').addEventListener('input', () => $('#secs').setCustomValidity(''));
}
function download(name, content, type = 'text/plain') {
  const url = URL.createObjectURL(new Blob([content], { type: type + ';charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function standalone() {
  const d = catalog.get(timer.id);
  // Only design parameters and duration go into the file, never votes, favorites or preferences.
  const saved = { ...d, total: timer.total, composition: look };
  delete saved.parents;
  const code = $('#logic').textContent.replace(
    /const soloDesign\s*=\s*null\s*;/,
    () => 'const soloDesign=' + JSON.stringify(saved) + ';'
  );
  const out =
    '<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#fff5f4"><title>' +
    d.name +
    ' · 计时器</title><style>' +
    document.querySelector('style').textContent +
    '</style></head>' +
    '<body><header id="top" hidden></header><main id="app"></main><div id="notice"></div><dialog id="modal" aria-labelledby="dialog-title"></dialog><div id="toast" role="status"></div>' +
    '<script id="logic">' +
    code +
    '<\/script><script type="text/plain" id="font-licenses">' +
    $('#font-licenses').textContent +
    '<\/script></body></html>';
  download(d.name + '-计时器.html', out, 'text/html');
}
function restoreClock() {
  clearInterval(ticker);
  const saved = readLocal(timerKey);
  if (!soloDesign && validClock(saved)) {
    timer = saved;
    timer.used = !!timer.used;
    tick();
    timerChanged(false);
  } else timer = newClock();
}
