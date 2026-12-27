let pendingImport;
function openDialog(type, title, content, extra = '') {
  modal.dataset.type = type;
  modal.innerHTML = `<div class="dialog-head"><h2 id="dialog-title">${title}</h2><div>
    ${extra}${soloDesign ? '' : `<button class="tool" aria-label="关闭" id="close">${icon('close', 22)}</button>`}</div></div>${content}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function closeDialog() {
  if (soloDesign) return;
  modal.classList.remove('immersive');
  modal.close();
  modal.innerHTML = '';
  delete modal.dataset.type;
  if (view === 'collection' && filter === '已收藏') collection();
  timerStatus();
}
function help() {
  openDialog(
    'help',
    '怎么玩',
    `<div class="dialog-body">
    <ol class="tutorial">
      <li><b>先看第一眼</b><p>同一时间，两种设计。点卡片，或按 ← 和 → 选出更喜欢的那款。点右上角的放大按钮可以试用计时器。</p></li>
      <li><b>64 款设计，6 轮决出冠军</b><p>每场胜者晋级。点「换一组」会把当前两款移到本轮末尾，不影响计票。按 Z 或点「撤销」可以反悔。</p></li>
      <li><b>看看你的偏好</b><p>随时打开审美报告，看不同特征的胜出次数，复制色板和设计提示词。每项都能看到实际选择次数。</p></li>
      <li><b>继续炼蛊</b><p>决赛后，可以保留冠军，用四强的配色和字体在本地组合出 15 款新设计，开始下一代。</p></li>
    </ol>
    <div class="storage-box"><h3>进度保存在本机</h3>
      <p>换浏览器前先导出进度。试用不同设计时共享同一个倒计时，关闭面板后计时继续。</p>
      <div class="buttons"><button class="btn" id="export">${icon('download', 17)}导出进度</button>
        <button class="btn" id="import">${icon('download', 17, 'invert')}导入进度</button>
        <input id="file" type="file" accept=".json,application/json" hidden>
        <button class="btn" id="restart">${icon('reset', 17)}重新开局</button></div>
      <p id="file-error" role="alert"></p>
    </div></div>`
  );
}
function confirmReset() {
  openDialog(
    'restart',
    '重新开局？',
    `<div class="dialog-body"><p>将清空本次的投票、衍生设计及其收藏，打乱 64 款初始设计重新对决。初始款收藏会保留。</p>
    <div class="buttons confirm-row"><button class="btn" id="export">导出进度</button><button class="btn" id="cancel">取消</button><button class="btn primary" id="reset-confirm">确定重开</button></div></div>`
  );
}
function exportState() {
  download('审美炼蛊-第' + gen + '代.json', JSON.stringify(settings(), null, 2), 'application/json');
}
async function loadFile(file) {
  if (!file) return;
  try {
    if (file.size > 2500000) throw Error('File too large');
    const raw = JSON.parse(await file.text());
    if (modal.dataset.type !== 'help') return;
    // Check that the imported event history can be replayed before replacing the current series.
    const saved = new Map(catalog);
    try {
      pendingImport = hydrate(raw).state;
    } finally {
      catalog.clear();
      saved.forEach((d, id) => catalog.set(id, d));
    }
    openDialog(
      'load',
      '恢复这份进度？',
      `<div class="dialog-body"><p>存档有 ${pendingImport.sets.length} 代和 ${pendingImport.liked.length} 个收藏。恢复后会替换当前的对决和收藏。</p><div class="buttons confirm-row">
    <button class="btn" id="export">导出当前进度</button><button class="btn" id="cancel">取消</button><button class="btn primary" id="load-confirm">恢复</button></div></div>`
    );
  } catch {
    if ($('#file-error')) $('#file-error').textContent = '无法读取这份存档，请选择从这里导出的 JSON 文件。';
    if ($('#file')) $('#file').value = '';
  }
}
function replaceSeries(data) {
  closeDialog();
  setSeries(data);
  if (!catalog.has(timer.id) || timer.id.startsWith('v')) {
    timer = newClock();
    timerChanged();
  }
  save();
  navTo('duel');
}
function recap() {
  const n = view === 'duel' ? gen : reportGen;
  const lines = store.runs[n - 1].records.map(
    ({ round, w, l, num }) => `<div class="record">
    <span>第 ${round} 轮 · ${pad(num)}</span>
    <div><button data-open="${w.id}">${icon('check', 15)}${w.name}</button><small>VS</small><button data-open="${l.id}">${l.name}</button></div></div>`
  );
  openDialog(
    'history',
    '第 ' + n + ' 代对决记录',
    `<div class="dialog-body"><p>打勾的一方晋级。点名称可以重新试用。</p><div class="history">${lines.reverse().join('')}</div></div>`
  );
}
async function copyText(value, success) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const field = document.createElement('textarea');
    field.value = value;
    field.style.cssText = 'position:fixed;left:-200%;top:0';
    document.body.append(field);
    field.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {}
    field.remove();
    if (!ok) {
      if (value.length > 8) {
        $('#brief')?.select();
        toast('已选中文字，可手动复制。');
      } else toast('色值 ' + value);
      return;
    }
  }
  toast(success);
}
function switchTheme() {
  settings().theme = settings().theme === 'light' ? 'dark' : 'light';
  save();
  setMode();
  header();
  timerStatus();
}
const handlers = {
  theme: switchTheme,
  help,
  undo: () => action('undo'),
  skip: () => action('s'),
  breed: nextSeason,
  close: closeDialog,
  cancel: closeDialog,
  recap,
  'copy-brief': () => copyText($('#brief').value, '设计提示词已复制'),
  'timer-return': () => openTimer(timer.id),
  start: startStop,
  'reset-clock': () => setDuration(timer.total),
  custom: toggleCustom,
  sound: () => {
    settings().sound = !settings().sound;
    if (settings().sound) {
      prepareSound();
      alertTone();
    }
    save();
    timerStatus();
  },
  focus: toggleFocus,
  'save-timer': standalone,
  restart: confirmReset,
  'reset-confirm': () => {
    replaceSeries(cleanState(settings()));
    toast('已打乱所有初始设计');
  },
  export: exportState,
  import: () => $('#file').click(),
  'load-confirm': () => {
    replaceSeries(pendingImport);
    pendingImport = null;
    toast('进度已恢复');
  },
};
document.addEventListener('click', (e) => {
  const el = e.target.closest('button');
  if (!el || el.disabled || active) return;
  const data = el.dataset;
  if (data.view) navTo(data.view);
  else if (data.vote !== undefined) action(data.vote);
  else if (data.filter) {
    filter = data.filter;
    collection();
  } else if (data.open) openTimer(data.open);
  else if (data.like) toggleLike(data.like);
  else if (data.brief) {
    const n = view === 'duel' ? gen : reportGen;
    $('#brief').value = brief(store.runs[n - 1], n, data.brief);
    $$('[data-brief]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.brief === data.brief)));
  } else if (data.hex) copyText(data.hex, '色值已复制 ' + data.hex.toUpperCase());
  else if (data.seconds) setDuration(Number(data.seconds));
  else if (Object.hasOwn(handlers, el.id)) handlers[el.id]();
});
document.addEventListener('change', (e) => {
  if (e.target.id === 'file') loadFile(e.target.files[0]);
  if (!e.target.matches('.gen-select')) return;
  const n = Number(e.target.value);
  if (view === 'collection') {
    galleryGen = n;
    filter = '全部';
    collection();
  } else {
    reportGen = n;
    profile();
  }
});
modal.addEventListener('cancel', (e) => {
  e.preventDefault();
  if (modal.classList.contains('immersive')) toggleFocus();
  else closeDialog();
});
modal.addEventListener('click', (e) => {
  if (e.target !== modal || soloDesign) return;
  const r = modal.getBoundingClientRect();
  if (e.clientX < r.left || e.clientY < r.top || e.clientX > r.right || e.clientY > r.bottom) closeDialog();
});
document.addEventListener('keydown', (e) => {
  if (
    e.repeat ||
    e.isComposing ||
    e.target.matches('input,textarea,select') ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey ||
    !store ||
    active
  )
    return;
  if (modal.open) {
    if (
      modal.dataset.type === 'timer' &&
      e.code === 'Space' &&
      (modal.classList.contains('immersive') || !e.target.matches('button') || e.target.id === 'start')
    ) {
      e.preventDefault();
      startStop();
    }
    return;
  }
  if (e.key === '?') {
    e.preventDefault();
    help();
    return;
  }
  if (view !== 'duel') return;
  if (e.key.toLowerCase() === 'z') {
    e.preventDefault();
    action('undo');
    return;
  }
  if (current().champion) return;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    action(e.key === 'ArrowLeft' ? '0' : '1');
  }
});
let redrawHandle;
window.addEventListener('resize', () => {
  clearTimeout(redrawHandle);
  redrawHandle = setTimeout(() => {
    if (!store) return;
    if (view !== 'collection') drawList(app);
    if (modal.open) timerStatus();
  }, 130);
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) tick();
});
function boot() {
  if (soloDesign) {
    setSeries(cleanState());
    document.body.classList.add('solo');
    if (soloDesign.layout) catalog.set(soloDesign.id, variantFrom(soloDesign));
    timer.total = timer.left = soloDesign.total;
    openTimer(soloDesign.id);
    return;
  }
  try {
    setSeries(readLocal(key) || cleanState());
  } catch {
    setSeries(cleanState());
    toast('原存档读取失败，已开始新对决。');
  }
  save();
  restoreClock();
  render();
}
Promise.allSettled(Object.values(fonts).map((v) => document.fonts.load(v.replace(' ', ' 32px ')))).then(boot);
