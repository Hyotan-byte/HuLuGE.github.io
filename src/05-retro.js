design(
  'terminal',
  '绿屏终端',
  3,
  '071511 79ff99 307547 0f3b25 c1ffac',
  [-2, -1, 1, -2, 2, -2],
  'code',
  (c, t, p) => {
    const fg = '#7cff92';
    bg(c, '#12120f');
    rounded(c, 18, 18, 684, 484, 43, '#2e2e26', '#45433b', 2);
    rounded(c, 35, 34, 650, 452, 48, radial(c, X, Y, 369, '#0b311a', '#082515', '#020d07'));
    cap(c, 'TIMER.SYS   V.1.0', 202, 99, fg, 19, 2);
    cap(c, '[OK]', 591, 99, fg, 19, 1);
    line(c, 86, 130, 634, 130, fg);
    shade(c, '#45ff69', 17, 0, 0, () => text(c, t, X, 244, 159, fg, 'code', -6));
    for (let i = 0; i < 40; i++) rect(c, 104 + i * 13, 354, 9, 24, i / 40 < p ? fg : '#185331');
    text(c, '> SYS.CLOCK _', 92, 424, 18, fg, 'code', 1, 320, 'left');
    for (let y = 0; y < H; y += 4) line(c, 0, y, W, y, '#00130877', 1.4);
    grain(c, 0.07);
  }
);
function bevel(c, x, y, w, h, raised = true) {
  const white = raised ? '#fff' : '#555',
    gray = raised ? '#555' : '#fff';
  rect(c, x, y, w, h, '#bfc1c1');
  poly(c, [x, y + h, x, y, x + w, y], null, white, 4, false);
  poly(c, [x, y + h, x + w, y + h, x + w, y], null, gray, 4, false);
}
design(
  'desk',
  '桌面往事',
  3,
  '008383 bfc1c1 000087 000000 f4f5f6',
  [0, -1, 1, -2, 1, -2],
  'mono',
  (c, t, p) => {
    bg(c, '#078683');
    for (let i = 0; i < 2; i++) {
      const x = 63 + i * 32,
        y = 63 + i * 33,
        w = 555;
      rect(c, x + 7, y + 6, w, 329, '#122632a6');
      bevel(c, x, y, w, 329);
      rect(c, x + 6, y + 6, w - 12, 46, '#000485');
      text(c, 'Timer.exe', x + 21, y + 30, 25, '#fff', 'code', -0.8, 292, 'left');
      for (let k = 0; k < 3; k++) bevel(c, x + w - 49 - k * 42, y + 15, 32, 28);
      line(c, x + w - 43, y + 21, x + w - 25, y + 37, '#111', 3);
      line(c, x + w - 43, y + 37, x + w - 25, y + 21, '#111', 3);
      rect(c, x + w - 85, y + 21, 19, 16, '#333');
      rect(c, x + w - 83, y + 25, 15, 10, '#bbb');
      rect(c, x + w - 127, y + 32, 17, 4, '#141414');
    }
    bevel(c, 123, 176, 497, 166, false);
    rect(c, 127, 180, 489, 158, '#fdfcf7');
    pixTime(c, t, 373, 258, 15, '#090e52');
    bevel(c, 123, 361, 497, 36, false);
    for (let i = 0; i < 34; i++) if (i / 34 < p) rect(c, 132 + i * 14, 368, 12, 23, '#00058e');
    poly(c, [577, 329, 577, 391, 593, 376, 605, 405, 617, 399, 604, 372, 626, 371], 'white', '#000', 3);
  }
);
design(
  'vinyl',
  '日落唱片',
  3,
  'e79d39 18181b f2e7c2 cd4425 383835',
  [1, 2, 1, -1, 1, -2],
  'tall',
  (c, t, p) => {
    bg(c, '#e8a444');
    for (let i = 0; i < 6; i++) rect(c, 0, 24 + i * 11, 720, 5, '#e56535');
    disk(c, 633, Y, 282, '#34302b');
    disk(
      c,
      638,
      Y,
      280,
      conic(c, 638, Y, '#121315', '#40403c', '#151314', '#0b0c0c', '#3d3d38', '#0f0f10', '#121315')
    );
    for (let i = 113; i < 275; i += 5) disk(c, 638, Y, i, null, '#e9e5c126', 0.8);
    disk(c, 638, Y, 104, '#e35c32');
    disk(c, 638, Y, 94, null, '#f7d194', 3);
    center(c, 638, Y, TAU * p, () => {
      text(c, 'LP', 0, -50, 34, '#ffeab8', 'black');
      disk(c, 0, 0, 11, '#ffe4aa');
      cap(c, '33 RPM', 0, 53, '#ffe5b4', 13, 1);
    });
    text(c, 'SIDE A', 45, 135, 35, '#252321', 'black', -1, 259, 'left');
    text(c, t, 38, Y, 179, '#211f1f', 'tall', 0.4, 304, 'left');
    line(c, 49, 379, 313, 379, '#28231d', 3);
    text(c, 'LONG PLAY', 45, 422, 31, '#28231d', 'black', -1, 274, 'left');
    grain(c, 0.136);
  }
);
design(
  'ticket',
  '月台车票',
  3,
  '314858 e5d4a7 ab442f 313836 988864',
  [1, 1, 2, -2, -1, -2],
  'compact',
  (c, t, p) => {
    bg(c, '#2d4251');
    center(c, 360, 260, -0.056, () => {
      shade(c, '#0006', 19, 5, 16, () => rounded(c, -306, -168, 612, 336, 13, '#f0dfb7'));
      for (const x of [-304, 304]) for (let j = 0; j < 12; j++) disk(c, x, -154 + j * 28, 5, '#2d4251');
      rounded(c, -283, -147, 566, 294, 8, null, '#453e33', 2);
      const ink = '#383532',
        red = '#ba3c27';
      for (let y = -140; y < 150; y += 12) rect(c, 135, y, 1.8, 6, ink);
      line(c, -283, -87, 135, -87, ink, 2);
      line(c, -283, 91, 135, 91, ink, 2);
      text(c, 'SINGLE   JOURNEY', -74, -116, 22, ink, 'code', 3);
      text(c, t, -73, 3, 137, ink, 'compact', 2, 375);
      cap(c, 'PLATFORM  07', -74, 117, red, 18, 2.8);
      center(c, 207, -14, PI / 2, () => {
        for (let i = 0; i < 39; i++) rect(c, -75 + i * 4, -46, [1, 3, 2, 1, 2, 4][i % 6], 78, ink);
        cap(c, 'No. 087125', 0, 58, ink, 16, 3);
      });
      center(c, 123, 91, -0.2, () => {
        disk(c, 0, 0, 58, null, red, 4);
        disk(c, 0, 0, 50, null, red, 1.4);
        text(c, 'EXPRESS', 0, 0, 23, red, 'compact', 1, 88);
      });
    });
    grain(c, 0.156);
  }
);
design(
  'film',
  '银幕倒数',
  3,
  '1c1c1b d7d2bc 635953 363630 edead8',
  [1, 1, 1, -2, -2, -2],
  'narrow',
  (c, t, p) => {
    const ink = '#262621';
    bg(c, '#1d1d1b');
    rect(c, 61, 0, 598, H, radial(c, 360, 210, 430, '#e8e8d7', '#aaa593'));
    for (let i = -1; i < 10; i++) for (const x of [15, 675]) rounded(c, x, 19 + i * 60, 29, 38, 6, '#efeedc');
    c.beginPath();
    c.moveTo(X, Y);
    c.arc(X, Y, 430, -PI / 2, -PI / 2 + TAU * (0.09 + 0.91 * (1 - p)));
    fill(c, '#33291839');
    for (let i = 0; i < 2; i++) disk(c, X, Y, 190 + i * 27, null, '#fffde1e0', 5);
    line(c, X, 0, X, H, '#24231e8c', 2);
    line(c, 60, Y, 660, Y, '#24231e8c', 2);
    text(c, t, X, Y, 149, ink, 'narrow', -4, 351);
    const rand = rng(215);
    for (let i = 0; i < 21; i++) {
      const x = rand() * 575 + 61;
      line(c, x, 0, x + 1, H, rand() < 0.5 ? '#eadcb829' : '#42230a1a', rand() * 2);
    }
    grain(c, 0.215);
  }
);
design('diner', '樱桃餐厅', 3, '52b3b3 e34135 fff1c7 163b3d 112c32', [1, 1, 2, 0, 2, -2], 'soft', (c, t, p) => {
  const cream = '#fff1c7',
    red = '#e34135';
  bg(c, '#5fbdb2');
  for (let i = 0; i < 24; i++)
    for (let j = 0; j < 2; j++) {
      const color = (i + j) % 2 ? '#173938' : cream;
      rect(c, i * 30, j * 30, 30, 30, color);
      rect(c, i * 30, H - (j + 1) * 30, 30, 30, color);
    }
  for (let i = 0; i < 3; i++) {
    rect(c, 0, 228 + 25 * i, W, 14, cream);
  }
  ellipse(c, X + 4, Y + 9, 283, 163, '#164448');
  ellipse(c, X, Y, 283, 163, red, cream, 10);
  ellipse(c, X, Y, 264, 146, null, cream, 2);
  for (let i = 0; i < 3; i++) star(c, 302 + i * 58, 163 - Math.sin((i * PI) / 2) * 12, 14, 5, cream);
  center(c, X, Y, -0.085, () => {
    text(c, t, 4, 8, 153, '#8e2827', 'soft', -5, 426);
    text(c, t, 0, 0, 153, cream, 'soft', -5, 426);
  });
  cap(c, 'OPEN   ALL   DAY', X, 362, cream, 17, 2);
  sparkle(c, 89, 133, 22, cream);
  sparkle(c, 642, 380, 21, cream);
  grain(c, 0.075);
});
design(
  'arcade',
  '掌机童年',
  3,
  '835fa5 e5dfd5 a2bd62 243b26 ac2554',
  [1, 1, 2, -2, 1, -2],
  'code',
  (c, t, p) => {
    bg(c, '#8e78b2');
    dots(c, 28, '#715992', 3);
    shade(c, '#251e4666', 20, 6, 22, () => rounded(c, 97, 44, 526, 441, [28, 28, 63, 28], '#aaa2a2'));
    rounded(c, 97, 33, 526, 438, [28, 28, 63, 28], '#e7e1da');
    rounded(c, 120, 59, 480, 255, [15, 15, 45, 15], '#4f4f55');
    rounded(c, 171, 86, 379, 193, 6, '#a8bc68', '#272a2c', 7);
    disk(c, 145, 159, 6, '#fb2540');
    pixTime(c, t, 360, 180, 12, '#283e29');
    for (let i = 0; i < 3; i++) heart(c, 199 + 26 * i, 110, 2, i / 3 < p ? '#273f27' : '#697f3c');
    for (let j = 0; j < 97; j++) rect(c, 175, 90 + j * 1.9, 370, 0.42, '#1c382430');
    for (const a of [0, PI / 2]) center(c, 200, 392, a, () => rounded(c, -49, -17, 98, 34, 4, '#383539'));
    disk(c, 200, 392, 12, '#242126');
    for (let j = 0; j < 2; j++) {
      const x = 492 + j * 60,
        y = 403 - j * 34;
      disk(c, x, y, 28, '#b8aeb0');
      disk(c, x, y, 22, '#ac2554', '#862045', 3);
      rounded(c, 296 + j * 57, 412, 41, 12, 8, '#78757a');
    }
    grain(c, 0.037);
  }
);
design(
  'synth',
  '合成日落',
  3,
  '221144 ff3085 23e5fc fff499 501b83',
  [-2, 0, 2, -1, 2, -1],
  'broad',
  (c, t, p) => {
    bg(c, vert(c, '#100932', '#681d8a', '#ee2d83'));
    stars(c, 185, 19, '#ffebff', 312);
    c.save();
    c.beginPath();
    c.arc(X, 216, 151, 0, TAU);
    c.clip();
    rect(c, 200, 54, 320, 127, lin(c, 0, 60, 0, 188, '#fffaa2', '#ff8c43'));
    for (let j = 0; j < 10; j++) rect(c, 200, 179 + j * 17, 320, 16 - j * 1.45, j > 4 ? '#ff3a72' : '#ff7144');
    c.restore();
    const col = '#30105d',
      wire = '#b337c1';
    poly(
      c,
      [
        0, 196, 100, 292, 186, 249, 240, 304, 393, 340, 522, 302, 578, 258, 630, 273, 720, 203, 720, 340, 0,
        340,
      ],
      col,
      wire,
      2
    );
    for (let i = 0; i < 8; i++) {
      line(c, 0, 211 + i * 20, 220 - i * 5, 340, wire);
      line(c, 720, 220 + i * 17, 500 - i * 5, 340, wire);
    }
    rect(c, 0, 338, W, 190, lin(c, 0, 338, 0, 520, '#411061', '#0e1031'));
    for (let i = -13; i <= 13; i++) line(c, X + i * 21, 338, X + i * 92, 520, '#a548dc', 1.5);
    for (let j = 0; j < 10; j++) {
      const y = 338 + j * j * 2.3;
      line(c, 0, y, W, y, '#e045da', 2);
    }
    center(c, X, 235, 0, () => {
      c.transform(1, 0, -0.15, 1, 0, 0);
      text(c, t, 6, 12, 139, '#e02f9a', 'broad', -4, 527, 'center', '#2c1446', 7);
      text(
        c,
        t,
        0,
        0,
        139,
        lin(
          c,
          0,
          -58,
          0,
          57,
          [0, '#e9ffff'],
          [0.47, '#6ad9ff'],
          [0.49, '#372a83'],
          [0.55, '#776acf'],
          [1, '#fff7ff']
        ),
        'broad',
        -4,
        527,
        'center',
        '#130d43',
        9
      );
    });
    grain(c, 0.036);
  }
);
