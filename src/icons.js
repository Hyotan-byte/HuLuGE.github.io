const iconPaths = {
  duel: '<path d="m4 18 4-4m8-4 5-5V2h-3l-5 5M3 21l2-2m-3-5 8 8M20 18 6 4 2 3l1 4 14 14m2-2 2 2m-7 1 8-8"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
  chart:
    '<path d="M4 20V9a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v11zM11 20V4a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v16zM18 20v-6a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v6z"/>',
  help: '<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 0 1 6 .35c0 2.15-3 2.2-3 4.15M12 17h.01"/>',
  moon: '<path d="M20.98 13.32A9.14 9.14 0 0 1 10.68 3.02a9.07 9.07 0 1 0 10.3 10.3Z"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.92 4.92l1.42 1.42m11.32 11.32 1.42 1.42M4.92 19.08l1.42-1.42M17.66 6.34l1.42-1.42"/>',
  heart:
    '<path d="M20.7 5.8c-2.1-2.7-6.3-2.6-8.7.37-2.4-2.97-6.6-3.07-8.7-.37C-.6 10.97 6 16.5 12 20.55c6-4.05 12.6-9.58 8.7-14.75Z"/>',
  expand: '<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>',
  undo: '<path d="M8 4 3 9l5 5M3 9h12a5.5 5.5 0 1 1 0 11h-4"/>',
  shuffle:
    '<path d="m17 2 4 4-4 4m0 4 4 4-4 4M3 6h2c6 0 8 12 14 12h2M3 18h2c2.8 0 4.3-2.1 5-3.4M14 9c1-1.6 2.4-3 5-3h2"/>',
  cup: '<path d="M7 3h10v7a5 5 0 1 1-10 0ZM7 5H3v2a5 5 0 0 0 5 5m9-7h4v2a5 5 0 0 1-5 5m-4 3v4m-3 2h6m-8 0h10"/>',
  left: '<path d="M4 12h16m-9-7-7 7 7 7"/>',
  right: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  play: '<path d="M6 4.8a1.6 1.6 0 0 1 2.4-1.4l12 7.2a1.6 1.6 0 0 1 0 2.8l-12 7.2A1.6 1.6 0 0 1 6 19.2Z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M7.5 5v14M16.5 5v14" stroke-width="4"/>',
  reset: '<path d="M3 5v6h6M3 11a9 9 0 1 1 2.1 7"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/>',
  clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
  bolt: '<path d="m14 2-11 12h8l-1 8 11-12h-8z"/>',
  check: '<path d="m4 12 5 5 11-11"/>',
  star: '<path d="M10 4c1.3 6.4 2.5 7.6 9 9-6.5 1.4-7.7 2.6-9 9-1.3-6.4-2.5-7.6-9-9 6.5-1.4 7.7-2.6 9-9ZM19 2v6m-3-3h6"/>',
  back: '<path d="m15 6-6 6 6 6"/>',
  next: '<path d="m9 6 6 6-6 6"/>',
  volume: '<path d="m11 4-6 5H2v6h3l6 5zM15 9a4.5 4.5 0 0 1 0 6m3-9a8.5 8.5 0 0 1 0 12"/>',
  mute: '<path d="m11 4-6 5H2v6h3l6 5zM16 9l6 6m-6 0 6-6"/>',
  edit: '<path d="M14 5 19 10M3 21l1-6L16 3c2.8-2.8 7.8 2.2 5 5L9 20Z"/>',
};
function icon(name, size = 20, extra = '') {
  return (
    '<svg aria-hidden="true" class="ic ' +
    extra +
    '" viewBox="0 0 24 24" width="' +
    size +
    '" height="' +
    size +
    '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    iconPaths[name] +
    '</svg>'
  );
}
const mark = `<svg class="brand-sun" viewBox="0 0 40 40" width="39" height="39" fill="none" aria-hidden="true">
<defs><linearGradient id="sol" x1="8" x2="31" y1="2" y2="39" gradientUnits="userSpaceOnUse">
<stop stop-color="#ffe656"/><stop offset=".54" stop-color="#f85d3b"/><stop offset="1" stop-color="#f7729f"/></linearGradient></defs>
<path d="M1 21a19 19 0 0 1 38-1Q29 17 19 21T1 21Zm.5 3q9 4 18-1t19.3 0q-.3 2-1.3 4-10-3.5-18 1t-16-.1Q2 26 1.5 24Zm4.6 8q7 2.8 14-1t15-1A19 19 0 0 1 6 32Z" fill="url(#sol)"/></svg>`;
