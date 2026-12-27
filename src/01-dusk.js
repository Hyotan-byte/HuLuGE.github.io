// A small pixel city, drawn at 288 × 208, with an actual foreground, water and distant skyline.
function duskScene(g) {
  const rand = rng(769),
    int = (a, b) => a + Math.floor(rand() * (b - a + 1));
  const b = (x, y, w, h, col) => rect(g, Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h), col);
  const dot = (x, y, col, s = 1) => b(x, y, s, s, col);
  const wire = (x0, y0, x1, y1, sag, col, w = 1) => {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 1.5;
    for (let j = 0; j < n; j++) {
      const q = j / n;
      dot(x0 + (x1 - x0) * q, y0 + (y1 - y0) * q + sag * q * (1 - q) * 4, col, w);
    }
  };
  const orb = (x, y, r, col) => {
    for (let q = -r; q <= r; q++) {
      const k = Math.round(Math.sqrt(r * r - q * q));
      b(x - k, y + q, 2 * k + 1, 1, col);
    }
  };
  b(
    0,
    0,
    288,
    208,
    lin(
      g,
      0,
      0,
      0,
      148,
      [0, '#7971c4'],
      [0.23, '#c77ccb'],
      [0.44, '#fa8dba'],
      [0.67, '#ffa18b'],
      [0.83, '#ffd18d'],
      [1, '#ffebac']
    )
  );
  for (let i = 0; i < 48; i++) {
    const y = int(1, 140);
    b(int(-20, 285), y, int(3, 49), 1, rand() < 0.5 ? '#ffcead19' : '#8e5fbb0d');
  }
  const glint = (x, y, col, r = 1) => {
    dot(x, y, col);
    if (r > 1) {
      b(x - r + 1, y, 2 * r - 1, 1, col);
      b(x, y - r + 1, 1, 2 * r - 1, col);
    }
  };
  for (let i = 0; i < 100; i++)
    glint(int(0, 287), int(0, 86), rand() < 0.3 ? '#fffcca' : '#ffe7e188', rand() < 0.08 ? 2 : 1);
  function cloud(x, y, w, h, pal) {
    const heights = Array(w).fill(0);
    for (let j = 0; j < w / 3; j++) {
      const m = int(0, w - 1),
        k = h * (0.25 + rand() * 0.75),
        r = 4 + rand() * 12;
      for (let t = 0; t < w; t++)
        if (Math.abs(m - t) < r) {
          const v = k * Math.sqrt(1 - ((m - t) / r) ** 2) * Math.sin((PI * t) / w) ** 0.7;
          heights[t] = Math.max(heights[t], Math.ceil(v));
        }
    }
    for (let i = 0; i < w; i++) {
      const h0 = heights[i],
        s = x + i;
      b(s, y - h0, 1, h0, pal[0]);
      b(
        s,
        y - Math.max(0, h0 * 0.72 + Math.sin(i * 0.32) * 1.8 - 1),
        1,
        Math.max(0, h0 * 0.72 + Math.sin(i * 0.32) * 1.8 - 1),
        pal[1]
      );
      if (h0 > 6) b(s, y - h0 * 0.36, 1, h0 * 0.36, pal[2]);
    }
    for (let i = 0; i < 12; i++) b(x + int(-5, w - 3), y + int(-2, 4), int(2, 10), 1, pal[int(0, 2)]);
  }
  cloud(-33, 47, 124, 33, ['#ffb6b7', '#f092be', '#ca7ac0']);
  cloud(194, 27, 103, 29, ['#ffbab9', '#f491bb', '#da7dbb']);
  cloud(239, 59, 94, 24, ['#ffd1b8', '#ff9fa9', '#f68cb0']);
  cloud(178, 51, 46, 6, ['#ffbeb1', '#ffa9ad', '#ec94af']);
  cloud(65, 26, 42, 5, ['#ffb3bd', '#ed97c0', '#dc89c1']);
  cloud(-32, 95, 94, 19, ['#ffd3b3', '#ffb29e', '#ff999f']);
  cloud(205, 109, 105, 22, ['#ffdea5', '#ffc293', '#ffa090']);
  cloud(12, 119, 92, 9, ['#ffe4ac', '#ffc18e', '#ffb18d']);
  cloud(99, 127, 62, 6, ['#ffdb92', '#ffd793', '#ffc292']);
  for (let i = 0; i < 115; i++)
    b(int(-10, 288), int(107, 142), int(2, 28), 1, rand() < 0.5 ? '#ffffc464' : '#ff987f56');
  b(0, 62, 288, 104, radial(g, 163, 138, 57, '#fffeb4bd', '#fff9ba00'));
  orb(161, 136, 14, '#fff2b8');
  orb(161, 136, 12, '#fffbda');
  for (let i = 0; i < 7; i++) b(int(140, 166), int(137, 148), int(8, 25), 1, '#ffc182');
  for (let i = 0; i < 288; i++) {
    const h = Math.round(
      13 + 4 * Math.sin(0.08 * i) + 5 * Math.cos(0.11 * i) + 3 * Math.sin(0.021 * i) + rand() * 2
    );
    b(i, 163 - h, 1, h + 15, '#e68ca3');
  }
  function buildings(begin, end, bottom, low, high, colors, windowColor, scale = 1) {
    let x = begin;
    while (x < end) {
      const w = int(4, 12) * scale,
        ht = int(low, high),
        y = bottom - ht;
      const shade = colors[int(0, colors.length - 1)];
      b(x, y, w, ht, shade);
      b(x, y, scale, ht, '#ffb58a55');
      if (rand() < 0.65) b(x + 1, y - 2, Math.ceil(w / 2), 3, shade);
      if (rand() < 0.48) b(x + 2, y - int(2, 8), 1, 8, shade);
      for (let j = 2; j < w - 1; j += scale + 2)
        for (let k = y + 2; k < bottom - 2; k += scale + 2) {
          if (rand() < 0.43) b(x + j, k, scale, Math.ceil(scale / 2), rand() < 0.6 ? windowColor : '#fcb6a55e');
        }
      x += w + int(0, 2);
    }
  }
  buildings(-2, 290, 164, 5, 15, ['#bb75a2', '#c07ba0', '#ce81a2'], '#ffcf93');
  b(0, 162, 288, 46, lin(g, 0, 162, 0, 199, '#ef90ac', '#855b9e'));
  for (let i = 0; i < 450; i++) {
    const x = int(3, 280),
      y = int(162, 201);
    b(
      x,
      y,
      int(1, 10),
      1,
      Math.abs(x - 161) < 3 + rand() * 17 ? '#ffe1a1' : rand() < 0.5 ? '#fba3ae' : '#81549199'
    );
  }
  buildings(-3, 123, 170, 10, 31, ['#9261a0', '#98609a', '#925895'], '#ffb77a');
  buildings(193, 291, 171, 13, 36, ['#9e5c9d', '#905897', '#885596'], '#ffbf85');
  buildings(-5, 90, 193, 15, 42, ['#61498d', '#564184', '#634384'], '#ffb374', 2);
  buildings(219, 291, 193, 23, 43, ['#684684', '#554083', '#593b7a'], '#ffbd73', 2);
  // A narrow steel radio tower beyond the river.
  const tower = '#894c87';
  wire(213, 115, 206, 163, -1, tower);
  wire(213, 115, 220, 163, -1, tower);
  wire(213, 104, 213, 149, 0, tower);
  for (let i = 1; i < 7; i++) {
    const n = 116 + 6 * i;
    b(213 - i, n, i * 2 + 1, 1, tower);
    wire(213 - i, n, 213 + i - 1, n - 6, 0, tower);
  }
  b(209, 128, 9, 3, tower);
  b(210, 128, 7, 1, '#ffb27e');
  b(208, 143, 11, 3, tower);
  dot(213, 104, '#fff4b1');
  dot(213, 111, '#ff646c');
  dot(212, 119, '#ffc986', 2);
  const ink = '#372c61',
    light = '#63407b';
  function pole(x, y, z, color) {
    b(x, y, 3 * z, 190 - y, color);
    b(x + 2 * z, y, z, 190 - y, '#9f557b');
    for (let i = 0; i < 2; i++) {
      const q = y + z * (i * 8 + 4);
      b(x - 9 * z, q, 21 * z, 2 * z, color);
      for (const k of [-8, -4, 5, 9]) {
        b(x + k * z, q - 3 * z, z, 3 * z, color);
        b(x + (k - 1) * z, q - 2 * z, 3 * z, z, color);
      }
    }
    b(x - 4 * z, y + 20 * z, 6 * z, 9 * z, color);
    b(x + 3 * z, y + 24 * z, 4 * z, 9 * z, color);
  }
  pole(70, 138, 0.65, light);
  pole(33, 61, 1, ink);
  [
    [-7, 16, 26, 64, 5],
    [-11, 28, 30, 65, 4],
    [-12, 33, 42, 74, 6],
    [38, 63, 154, -3, 12],
    [43, 64, 188, -5, 11],
    [43, 74, 176, -3, 16],
    [36, 85, 75, 141, 3],
    [27, 73, 68, 141, 5],
    [28, 74, 75, 145, 11],
    [43, 84, 76, 145, 6],
    [39, 85, -4, 110, 5],
  ].forEach((p) => wire(...p, ink));
  // Right edge aerial and cables.
  pole(277, 87, 0.84, '#49326c');
  wire(287, 89, 195, 158, 11, '#5e4279');
  wire(270, 90, 184, 162, 15, '#604479');
  wire(276, 98, 235, 147, 6, '#533873');
  wire(277, 91, 295, 71, 1, '#523672');
  // Foreground rooftops.
  b(0, 156, 22, 42, ink);
  b(0, 151, 19, 5, ink);
  b(4, 144, 10, 7, ink);
  b(0, 166, 50, 44, ink);
  b(47, 176, 19, 32, ink);
  for (let i = 0; i < 7; i++) b(1 + i * 6, 171, 3, 4, rand() < 0.45 ? '#f09a8e' : '#543c7c');
  for (let i = 0; i < 5; i++) b(72 + i * 36, 178, 2, 29, ink);
  b(58, 179, 190, 2, ink);
  b(58, 190, 190, 1, ink);
  for (let j = 0; j < 100; j++) {
    const x = int(-3, 295),
      y = int(181, 210);
    if (x < 70 || x > 229 || y > 198) orb(x, y, int(1, 8), rand() < 0.25 ? '#503871' : '#36295d');
  }
  b(0, 198, 288, 10, '#2b234c');
  b(0, 197, 288, 2, '#714374');
  b(0, 197, 288, 1, '#c57588');
  // Cat perched on the parapet.
  const cat = '#28214d';
  orb(220, 189, 7, cat);
  orb(220, 179, 6, cat);
  b(215, 178, 11, 15, cat);
  for (let i = 0; i < 5; i++) {
    b(214, 171 + i, i + 1, 1, cat);
    b(226 - i, 171 + i, i + 1, 1, cat);
  }
  b(213, 191, 14, 6, cat);
  b(215, 174, 1, 2, '#c06a89');
  wire(225, 193, 234, 196, 1, cat, 3);
  wire(234, 196, 238, 190, 2, cat, 3);
  wire(238, 190, 235, 187, -1, cat, 3);
  // Tiny floating lights in the sky.
  for (const p of [
    [74, 62, 3],
    [198, 54, 2],
    [232, 73, 3],
    [56, 108, 2],
    [118, 37, 2],
    [266, 37, 2],
    [104, 123, 2],
    [181, 111, 2],
  ])
    glint(p[0], p[1], '#fff9d8', p[2]);
}
design('dusk', '像素黄昏', 0, '9366bd ff9ca1 ffdb98 392958 fff5d4', [1, 2, 2, 1, 2, -2], 'code', (c, t) => {
  c.imageSmoothingEnabled = false;
  c.drawImage(layer('dusk', duskScene, 288, 208), 0, 0, W, H);
  // Outlined bitmap lettering with a two-step drop shadow.
  const k = 14,
    x = 360,
    y = 218,
    outline = '#54325b';
  for (let j = -4; j <= 10; j += 2) for (const a of [-4, 0, 4]) pixTime(c, t, x + a, y + j, k, outline);
  pixTime(c, t, x, y + 6, k, '#ffb7a0');
  pixTime(c, t, x, y, k, '#fffae4');
  heart(c, 360, 126, 4.75, outline);
  heart(c, 360, 122, 4.75, '#ff516d');
  rect(c, 350, 114, 5, 5, '#fff6d4');
  for (const i of [318, 402]) {
    rect(c, i - 8, 121, 16, 4, '#fff6d4');
    rect(c, i - 2, 115, 4, 16, '#fff6d4');
  }
});
design(
  'pulse',
  '脉冲刻度',
  2,
  '101114 d1fc48 f5f6f8 373a41 8f96a1',
  [-2, -1, 0, -2, 1, 2],
  'sans',
  (c, t, p) => {
    const lime = '#c6fb46';
    bg(c, radial(c, 352, 212, 430, '#23262a', '#0d0e10'));
    disk(c, X, Y, 222, radial(c, 355, 205, 285, '#1b1c1f', '#121315'), '#ffffff0b', 1);
    tickRing(
      c,
      X,
      Y,
      223,
      60,
      (i) => (i % 5 === 0 ? 7 : 3),
      (i) => (i % 5 === 0 ? '#a9abb0' : '#48494e'),
      1.4
    );
    ring(c, p, X, Y, 202, 3.5, '#3c4043', lime, 'butt');
    const count = 160;
    tickRing(
      c,
      X,
      Y,
      192,
      count,
      (i) => (i % 10 === 0 ? 23 : 13),
      (i) => (i < count * p ? (i % 10 === 0 ? '#e3ff98' : lime) : '#54575c'),
      (i) => (i % 10 === 0 ? 3.8 : 2.7)
    );
    disk(c, ...pos(X, Y, 202, -PI / 2 + p * TAU), 7, lime, '#141719', 3);
    disk(c, X, Y, 156, null, '#ffffff13', 1);
    cap(c, 'FOCUS', X, 166, lime, 17, 5.4);
    text(c, t, X, 259, 116, '#f9fafb', 'sans', -6, 310);
    for (let i = -4; i <= 4; i++) {
      const n = [15, 27, 10, 20, 38, 19, 12, 25, 12][i + 4];
      line(c, X + i * 8, 354 - n / 2, X + i * 8, 354 + n / 2, lime, 3.5, 'round');
    }
    grain(c, 0.026);
  }
);
