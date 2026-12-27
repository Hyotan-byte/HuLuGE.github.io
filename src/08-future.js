function aurora(c, palette, angle = 0) {
  bg(c, lin(c, 0, 0, W, H, palette[0], palette[1]));
  for (let i = 0; i < 5; i++) {
    const [x, y] = pos(X, Y, 255, angle + (i * TAU) / 5),
      color = palette[i % palette.length];
    bg(c, radial(c, x, y, 450, color, color + '00'));
  }
}
design('glass', '玻璃流光', 6, '6784ff e6c4ff 72eddc ff9fc2 321884', [1, -1, 0, 1, 2, 2], 'sans', (c, t, p) => {
  aurora(c, ['#434ad9', '#8385fe', '#ffb4e9', '#64ebe5', '#7262f7'], 0.35);
  for (const [x, y, r] of [
    [151, 148, 112],
    [555, 369, 118],
    [545, 108, 37],
    [98, 400, 32],
  ]) {
    disk(c, x, y, r, conic(c, x, y, '#dea7fc', '#9fddff', '#796bec', '#5b3ce6', '#f5cdfc', '#dea7fc'));
    disk(
      c,
      x,
      y,
      r,
      radial(c, x - r * 0.42, y - r * 0.55, r * 1.4, '#ffffffdc', '#bac0ff32', '#21177453'),
      '#ffffff57',
      2
    );
    arc(c, x, y, r * 0.88, 3.6, 4.39, '#ffffff8c', 3, 'round');
  }
  const frosted = layer('frost', (g) => {
    aurora(g, ['#dbbfff', '#93e9fd', '#b494fc', '#969aff', '#dea3ee']);
    bg(g, '#edefff42');
  });
  shade(c, '#29165a38', 48, 0, 27, () => rounded(c, 104, 108, 512, 304, 38, '#ffffff34'));
  c.save();
  c.beginPath();
  c.roundRect(104, 108, 512, 304, 38);
  c.clip();
  alpha(c, 0.65, () => c.drawImage(frosted, 0, 0));
  c.restore();
  rounded(c, 104, 108, 512, 304, 38, '#ffffff14', lin(c, 122, 108, 560, 410, '#fff', '#fff4', '#fffd'), 2);
  text(c, t, X, 240, 142, '#332569', 'sans', -7, 427);
  progress(c, p, 247, 350, 226, 4, '#4e319444', '#fff');
  sparkle(c, 571, 157, 19, '#fff');
  grain(c, 0.035);
});
design(
  'matrix',
  '点阵信号',
  6,
  '04070d 61a2ff a6e6fb 255195 0a203a',
  [-2, -2, 0, -2, 2, 2],
  'dots',
  (c, t, p) => {
    bg(c, '#060c18');
    dots(c, 12, '#172336', 2.4);
    const fg = '#8ac9ff';
    cap(c, 'D O T    M A T R I X', X, 110, fg, 17, 1);
    for (const blur of [29, 6])
      shade(c, '#007bff', blur, 0, 0, () => text(c, t, X, Y, 204, fg, 'dots', -7, 617));
    for (let i = 0; i < 31; i++) disk(c, 180 + i * 12, 408, 3, i / 31 < p ? fg : '#33435c');
  }
);
design(
  'radar',
  '深海雷达',
  6,
  '061e20 42f6bc 126150 27b281 cdfceb',
  [-2, -2, 2, -2, 2, 2],
  'grid',
  (c, t, p) => {
    const col = '#47f5b4';
    bg(c, radial(c, X, Y, 416, '#104133', '#020f12'));
    grid(c, 33, '#45cf892b');
    for (let i = 1; i <= 5; i++) disk(c, X, Y, 43 * i, null, '#45ffae55', 1.25);
    tickRing(c, X, Y, 232, 120, (i) => (i % 5 === 0 ? 11 : 5), col, 1.3);
    for (let j = 0; j < 6; j++)
      line(c, ...pos(X, Y, 217, (j * PI) / 6), ...pos(X, Y, 217, (j * PI) / 6 + PI), '#45ffae47');
    center(c, X, Y, p * TAU - 0.85, () => {
      const g = c.createConicGradient(-PI * 0.4, 0, 0);
      g.addColorStop(0, '#47f5b400');
      g.addColorStop(0.2, '#47f5b49c');
      g.addColorStop(0.201, '#47f5b400');
      disk(c, 0, 0, 216, g);
      line(c, 0, 0, 215, 0, col, 2);
    });
    for (const [x, y] of [
      [234, 351],
      [414, 92],
      [480, 163],
      [352, 391],
      [199, 188],
    ]) {
      disk(c, x, y, 5, col);
      disk(c, x, y, 10, null, col, 1.3);
      disk(c, x, y, 17, null, '#5affcf88', 1.3);
    }
    rounded(c, 160, 204, 400, 112, 5, '#061f21e6', col, 1.5);
    text(c, t, X, Y, 102, '#8cfcd7', 'grid', 1, 363);
    cap(c, 'N 51.4', 82, 68, col, 14, 1.5);
    cap(c, '120 NM', 638, 460, col, 14, 1.5);
  }
);
design(
  'neon',
  '霓虹灯管',
  6,
  '180e2e ff43ae 5ddbf1 ffedf1 4e1c58',
  [-2, -1, 1, -1, 2, 1],
  'slim',
  (c, t, p) => {
    bg(c, radial(c, X, Y, 366, '#45204c', '#070616'));
    for (let j = 0; j < 14; j++)
      for (let i = 0; i < 8; i++)
        rounded(c, -54 * (j % 2) + i * 109, j * 39, 105, 35, 3, '#48164014', '#06041461', 2);
    const pink = '#ff1690',
      cyan = '#2edcfa';
    for (const blur of [36, 9]) {
      shade(c, cyan, blur, 0, 0, () => rounded(c, 69, 108, 582, 304, 94, null, cyan, 7));
      shade(c, pink, blur, 0, 0, () => text(c, t, X, Y, 164, null, 'slim', -4, 481, 'center', pink, 9));
    }
    rounded(c, 69, 108, 582, 304, 94, null, '#e6ffff', 2.7);
    text(c, t, X, Y, 164, null, 'slim', -4, 481, 'center', '#ffdfec', 3);
    for (const x of [212, 508]) for (const y of [106, 412]) rect(c, x, y - 10, 6, 21, '#151528');
  }
);
design(
  'hud',
  '星轨导航',
  6,
  '050f22 f2943c 5acfff daf4ff 102f45',
  [-2, -2, 2, -2, 1, 2],
  'techno',
  (c, t, p) => {
    bg(c, vert(c, '#061124', '#0d293d', '#030f1e'));
    stars(c, 176, 137);
    grid(c, 65, '#4584b61e');
    const cyan = '#74d7fc',
      orange = '#ff9a53';
    for (const x of [0, 720])
      for (let v of [1, -1]) {
        center(c, x, Y, 0, () => {
          c.scale(x ? -1 : 1, v);
          poly(c, [0, 250, 102, 250, 220, 158, 324, 158], null, cyan, 2, false);
          poly(c, [0, 222, 88, 222, 178, 152, 220, 152], null, '#476b8f', 2, false);
          for (let i = 0; i < 14; i++) rect(c, 53, 10 + i * 11, i % 5 ? 13 : 36, 2, cyan);
        });
      }
    for (let i = 0; i < 3; i++)
      for (const a of [0, PI])
        arc(c, X, Y, 243 - i * 22, a - 0.49, a + 0.49, i === 1 ? orange : cyan, i === 2 ? 6 : 2);
    const coords = [
      [138, 216],
      [168, 176],
      [552, 176],
      [582, 216],
      [582, 304],
      [552, 344],
      [168, 344],
      [138, 304],
    ].flat();
    poly(c, coords, '#071222ae', cyan, 2);
    text(c, t, X, Y, 95, '#e2f9ff', 'techno', 0, 402);
    cap(c, 'FLIGHT   03', X, 126, cyan, 16, 4);
    for (let i = 0; i < 17; i++) rect(c, 228 + i * 16, 382, 12, 10, i / 17 < p ? orange : '#1f3b53');
  }
);
design(
  'chrome',
  '液态金属',
  6,
  '17141c c5bff2 f4f7ff 525775 0b0a0b',
  [-2, -1, 1, 2, -1, 2],
  'broad',
  (c, t, p) => {
    bg(c, radial(c, 506, 318, 567, '#2b2941', '#070709'));
    const metal = conic(
      c,
      X,
      Y,
      '#b4a9d4',
      '#13101e',
      '#afb7ff',
      '#e8e8ff',
      '#181320',
      '#807190',
      '#08070b',
      '#aaa6ef',
      '#f6fdff',
      '#181526',
      '#b4a9d4'
    );
    for (let i = 0; i < 8; i++) {
      ellipse(c, 360, 260, 360 - i * 14, 138 - i * 2, null, metal, 12, -0.2 - i * 0.085);
    }
    const palette = [
      [0, '#67658e'],
      [0.13, '#fcfaff'],
      [0.34, '#757793'],
      [0.48, '#e1ecff'],
      [0.5, '#272334'],
      [0.66, '#77758f'],
      [0.84, '#fffcff'],
      [1, '#9c9adc'],
    ];
    center(c, X, Y, -0.055, () => {
      c.transform(1, 0, -0.14, 1, 0, 0);
      shade(c, '#050509', 18, 0, 16, () =>
        text(c, t, 3, 9, 172, '#0d0d17', 'broad', -9, 569, 'center', '#928eaf', 5)
      );
      text(c, t, 0, 0, 172, lin(c, 0, -67, 0, 67, ...palette), 'broad', -9, 569, 'center', '#f6f3ff', 3);
    });
    for (const [x, y] of [
      [141, 116],
      [472, 431],
      [631, 218],
    ])
      sparkle(c, x, y, 23, '#fff');
    grain(c, 0.034);
  }
);
design('pod', '白色舱体', 6, 'dededc f4f3ef 2a2a2a fd6526 9e9d9a', [2, 0, 0, -2, -1, 2], 'dots', (c, t, p) => {
  bg(c, lin(c, 0, 0, W, H, '#f4f3ef', '#bcbcba'));
  shade(c, '#25242268', 32, 11, 23, () => rounded(c, 55, 102, 610, 322, 72, '#bab9b8'));
  rounded(c, 55, 94, 610, 322, 72, lin(c, 72, 111, 631, 420, '#fff', '#eaeae7', '#d7d6d1'), '#fff', 3);
  rounded(c, 80, 119, 560, 222, 50, '#b4b5b1', '#fff', 2);
  rounded(c, 82, 122, 556, 218, 49, lin(c, 82, 123, 396, 350, '#e9e9e4', '#f4f4f0'));
  text(c, t, X, 230, 181, '#282a29', 'dots', -8, 494);
  for (let i = 0; i < 18; i++) disk(c, 132 + i * 13, 376, 3.4, '#4b4b48');
  rounded(c, 480, 364, 100, 24, 12, '#ff5b21', '#d44d1c', 1.5);
  grain(c, 0.05);
});
design(
  'blueprint',
  '制图蓝晒',
  6,
  '173fc1 f1f6ff 6281e2 b4c6ff 142b75',
  [-1, -2, 2, -2, 2, 0],
  'mono',
  (c, t, p) => {
    bg(c, '#1d46bc');
    grid(c, 13, '#d1f1ff18');
    grid(c, 65, '#deefff33');
    const w = '#def3ff';
    rounded(c, 35, 35, 650, 450, 0, null, w, 1.4);
    for (const x of [113, 607]) {
      line(c, x, 98, x, 404, w, 1);
      for (const y of [147, 373]) {
        disk(c, x, y, 6, null, w);
        line(c, x - 30, y, x + 30, y, w);
      }
    }
    for (const y of [147, 373]) line(c, 89, y, 631, y, w);
    for (const y of [125, 396]) {
      line(c, 113, y, 607, y, w);
      for (const x of [113, 607])
        poly(c, [x, y, x + (x === 113 ? 13 : -13), y - 4, x + (x === 113 ? 13 : -13), y + 4], w);
    }
    disk(c, X, Y, 154, null, '#fff4', 1.4);
    disk(c, X, Y, 225, null, '#fff4', 1.4);
    text(c, t, X, Y, 151, '#6c87cb55', 'mono', -4, 488, 'center', '#f0fbff', 3.2);
    cap(c, 'FIG. 01   /   1:1', 173, 448, w, 14, 1.6);
    cap(c, 'TIMER', X, 88, w, 16, 3);
    grain(c, 0.06);
  }
);
