function screw(c, x, y, size = 9, color = '#272722') {
  disk(c, x, y, size, '#0006', '#fff5', 1);
  disk(c, x, y, size * 0.84, color);
  line(c, x - size * 0.55, y + size * 0.55, x + size * 0.55, y - size * 0.55, '#0008', 2);
}
function dial(c, x, y, r) {
  disk(c, x, y, r + 6, '#19191c', '#505154', 2);
  tickRing(c, x, y, r, 64, 6, '#777', 2);
  disk(c, x, y, r * 0.82, conic(c, x, y, '#efe8d5', '#898578', '#f7f7eb', '#6c6b68', '#efe8d5'));
  disk(c, x, y, r * 0.7, lin(c, x - r, y - r, x + r, y + r, '#c2bfae', '#fdf9ea'));
  line(c, x, y - r * 0.63, x, y - r * 0.35, '#252524', 4, 'round');
}
design(
  'flip',
  '机械翻页',
  2,
  'bdbbb4 1e1e1e e9e7db 4a4a44 f2eee5',
  [0, 0, -1, -2, -2, -2],
  'narrow',
  (c, t) => {
    bg(c, lin(c, 0, 0, 600, 520, '#eae8e2', '#b7b5b0'));
    shade(c, '#1a130d80', 38, 7, 33, () => rounded(c, 47, 104, 626, 312, 34, '#222'));
    rounded(c, 47, 97, 626, 311, 34, vert(c, '#696764', '#201f1e', '#3a3936'), '#1d1b18', 3);
    rounded(c, 66, 117, 588, 270, 20, '#111110', '#393930', 2);
    t.split(':').forEach((v, i) => {
      const u = i ? 376 : 80;
      rounded(
        c,
        u,
        128,
        264,
        246,
        13,
        lin(c, 0, 128, 0, 374, [0, '#373735'], [0.498, '#282827'], [0.5, '#222220'], [1, '#3a3a38'])
      );
      text(c, v, u + 132, 251, 208, '#eeeadd', 'narrow', -8, 229);
      rect(c, u, 248, 264, 7, '#10100f');
      rect(c, u, 255, 264, 1, '#fff2');
      [u + 1, u + 253].forEach((x) => rounded(c, x, 230, 10, 40, 5, '#191916', '#4a4a48', 1));
    });
    [221, 281].forEach((y) => disk(c, X, y, 8, '#dedbd0'));
    grain(c, 0.055);
  }
);
design(
  'receiver',
  '短波电台',
  2,
  'ccc4b1 272b2d ffcf78 9b4434 766d5e',
  [1, 2, 2, -2, -1, -2],
  'compact',
  (c, t, p) => {
    bg(c, vert(c, '#e6e1d3', '#bbb4a3'));
    const ink = '#292928';
    for (let y = 2; y < H; y += 3) line(c, 0, y, W, y, '#44311612', 0.7);
    rounded(c, 41, 79, 638, 249, 16, '#242423', '#faf5e5', 2);
    rounded(c, 61, 100, 598, 207, 9, radial(c, 340, 176, 320, '#fff6cf', '#ffcd77', '#976032'));
    for (let i = 0; i <= 70; i++) {
      const x = 81 + i * 7.98;
      rect(c, x, 115, 1.6, i % 5 === 0 ? 27 : 13, ink);
      if (i % 10 === 0) text(c, String(82 + i / 2), x, 152, 14, ink, 'code');
    }
    const x = 93 + 531 * p;
    rect(c, x, 105, 3, 65, '#cf2c1a');
    text(c, t, 260, 228, 105, '#392819', 'compact', 1);
    line(c, 446, 193, 446, 271, '#734319', 1.5);
    cap(c, 'STEREO', 537, 216, '#613c1a', 16, 2);
    cap(c, 'AM / FM', 537, 249, '#613c1a', 16, 2);
    for (let y = 363; y < 471; y += 13) for (let x = 57; x < 344; x += 11) disk(c, x, y, 3, '#454239');
    dial(c, 505, 413, 41);
    dial(c, 620, 413, 49);
    disk(c, 388, 394, 8, '#e94421', '#743824', 2);
    cap(c, 'ON', 388, 431, ink, 15, 2);
    [38, 682].forEach((x) => screw(c, x, 39, 8, '#b4ad99'));
    grain(c, 0.066);
  }
);
design(
  'lcd',
  '口袋液晶',
  2,
  '223033 9eaf8f 1a291c dda640 738468',
  [0, -1, 1, -2, -1, -2],
  'grid',
  (c, t, p) => {
    bg(c, vert(c, '#232a29', '#434a46', '#242726'));
    for (let i = 0; i < 12; i++) {
      rect(c, 0, i * 6, W, 3, '#0004');
      rect(c, 0, H - i * 6, W, 3, '#0004');
    }
    rounded(c, 49, 102, 622, 316, 21, '#131615', '#73766c', 2);
    rounded(c, 76, 128, 568, 262, 10, vert(c, '#7c8e76', '#b8c6a6', '#8c9f81'), '#262e24', 3);
    const ink = '#233122';
    cap(c, 'TMR', 158, 181, ink, 23, 1);
    cap(c, '24H', 553, 181, ink, 20, 0.2);
    for (let i = 0; i < 8; i++) rect(c, 302 + i * 15, 176, 11, 10, i < p * 8 ? ink : '#39483924');
    segmented(c, t, 360, 280, 1.17, ink, '#1b271815');
    for (let i = 0; i < 3; i++) rect(c, 53 + i * 15, 77, 10, 10, ['#c4452b', '#e57a35', '#f2bd52'][i]);
    cap(c, 'DIGITAL    •    CHRONO', X, 447, '#c5c5b8', 15, 4);
    for (const x of [24, 696]) for (const y of [91, 429]) screw(c, x, y);
    grain(c, 0.06);
  }
);
design(
  'chronos',
  '午夜腕表',
  2,
  '0f1924 e6c79a f7f2da 264464 8c724e',
  [-2, 1, 1, -2, -1, -1],
  'modern',
  (c, t, p) => {
    bg(c, lin(c, 0, 0, W, H, '#17232c', '#060911'));
    for (let i = -8; i <= 8; i++) {
      rounded(
        c,
        235,
        250 + i * 36,
        250,
        35,
        5,
        lin(c, 235, 0, 485, 0, '#0c0f16', '#242727', '#0b1016', '#252526', '#0c0f16'),
        '#1e282f',
        1
      );
    }
    const gold = conic(
      c,
      X,
      Y,
      '#f5d5a7',
      '#77604c',
      '#ffefd2',
      '#cf9b64',
      '#745d47',
      '#ebbf8e',
      '#fff7e4',
      '#9c7144',
      '#f5d5a7'
    );
    rect(c, 562, 234, 47, 52, '#b88b56');
    for (let i = 0; i < 9; i++) rect(c, 579, 234 + i * 6, 30, 2, '#56402e');
    shade(c, 'black', 27, 9, 15, () => disk(c, X, Y, 225, gold));
    tickRing(c, X, Y, 224, 152, 9, '#0005', 2);
    disk(c, X, Y, 209, '#101315', '#63482b', 2);
    disk(c, X, Y, 201, radial(c, X, Y, 197, '#264761', '#09141f'), gold, 4);
    tickRing(
      c,
      X,
      Y,
      188,
      60,
      (i) => (i % 5 === 0 ? 24 : 8),
      '#e2caa8',
      (i) => (i % 5 === 0 ? 5 : 1.8)
    );
    disk(c, X, Y, 147, null, '#dfc08a69', 1);
    text(c, t, X, Y, 85, '#fff2d8', 'modern', -2, 274);
    cap(c, 'A T L A S', X, 168, '#e7c593', 14, 0.5);
    ring(c, p, X, 355, 26, 2, '#223140', '#d3b990');
    line(c, X, 355, ...pos(X, 355, 20, p * TAU - PI / 2), '#e5be8b', 2);
    grain(c, 0.026);
  }
);
design(
  'drive',
  '红线转速',
  2,
  '131318 e53d2d fcfff8 56565d b3b1a7',
  [-2, 1, 1, -2, 1, 1],
  'compact',
  (c, t, p) => {
    bg(c, '#111113');
    for (let j = -520; j < W; j += 8) line(c, j, 0, j + H, H, '#ffffff08', 3);
    disk(c, X, 295, 255, vert(c, '#3a3b42', '#0b0b0c'), '#44444a', 3);
    const from = PI * 0.81,
      range = PI * 1.38,
      red = '#fd4326';
    tickRing(
      c,
      X,
      295,
      226,
      100,
      (j) => (j % 10 ? 15 : 32),
      (j) => (j > 74 ? red : '#edeee6'),
      (j) => (j % 5 === 0 ? 5 : 2),
      from,
      range
    );
    arc(c, X, 295, 236, from, from + range * 0.75, '#a0a1a3', 2);
    arc(c, X, 295, 236, from + range * 0.75, from + range, red, 8);
    for (let i = 0; i <= 10; i++)
      text(c, '' + i, ...pos(X, 295, 175, from + (range * i) / 10), 23, i > 7 ? red : '#ced0cc', 'compact');
    center(c, X, 295, from + range * p, () => poly(c, [158, -4, 237, 0, 158, 4], red));
    center(c, X, 267, 0, () => {
      c.transform(1, 0, -0.14, 1, 0, 0);
      text(c, t, 0, 0, 109, '#fff', 'compact', 0, 271);
    });
    cap(c, 'T U R B O', X, 352, red, 17, 3);
    for (let i = 0; i < 18; i++)
      rect(c, 254 + i * 12, 413, 8, 18, i / 18 < p ? (i > 12 ? red : '#d2d2d4') : '#333');
    grain(c, 0.032);
  }
);
design(
  'nixie',
  '辉光数码管',
  2,
  '170c07 ff802c ffd69a 422113 5c4231',
  [-2, 2, 2, -1, 2, -2],
  'narrow',
  (c, t, p) => {
    bg(c, vert(c, '#120f10', '#36190b', '#080706'));
    rect(c, 0, 397, W, 123, vert(c, '#564439', '#311d14', '#110c09'));
    grain(c, 0.075);
    const orange = '#ff5c17';
    for (let i = 0; i < 4; i++) {
      const x = 114 + i * 151 + (i >= 2 ? 39 : 0);
      bg(c, radial(c, x, 300, 146, '#ff500335', '#ff502000'));
      rounded(
        c,
        x - 63,
        365,
        126,
        56,
        11,
        lin(c, x - 62, 0, x + 62, 0, '#080708', '#65402b', '#170909', '#3a241a', '#0a0704')
      );
      rounded(
        c,
        x - 60,
        106,
        120,
        261,
        [54, 54, 13, 13],
        lin(c, x - 60, 0, x + 60, 0, '#955e4633', '#281b1290', '#55241494', '#7c514350'),
        '#ca8e5975',
        1.7
      );
      rounded(c, x - 5, 92, 10, 17, 4, '#fff5dd4d');
      rect(c, x - 50, 333, 100, 5, '#cc642f73');
      for (let j = 0; j < 9; j++) text(c, String(j), x, 241, 159, '#ff6a0010', 'narrow');
      for (const blur of [33, 12, 4]) {
        shade(c, orange, blur, 0, 0, () =>
          text(
            c,
            t[i < 2 ? i : i + 1],
            x,
            241,
            154,
            null,
            'narrow',
            -1,
            93,
            'center',
            blur === 4 ? '#ffdd8b' : '#ff501a',
            blur === 4 ? 2.6 : 5
          )
        );
      }
      rounded(c, x - 52, 157, 7, 149, 4, '#ffecd44a');
      rounded(c, x + 46, 154, 4, 189, 3, '#ffefcc40');
      arc(c, x, 163, 48, 3.6, 4.56, '#fff4e787', 4, 'round');
      for (let z = 0; z < 6; z++) rect(c, x - 57, 370 + z * 8, 114, 1, '#fbecda22');
      ellipse(c, x, 430, 61, 20, radial(c, x, 430, 58, '#ff743226', '#ff320000'));
    }
    for (const y of [220, 265]) shade(c, orange, 17, 0, 0, () => disk(c, X, y, 6, '#ffca7d', orange, 3));
  }
);
function gear(c, x, y, r, n, ink, edge, angle) {
  center(c, x, y, angle, () => {
    const coords = [];
    for (let i = 0; i < n; i++)
      for (let j = 0; j < 4; j++)
        coords.push(...pos(0, 0, r * (j === 1 || j === 2 ? 1 : 0.89), (TAU * (i + j / 4)) / n));
    poly(c, coords, ink, edge, 1.3);
    disk(c, 0, 0, 0.73 * r, '#2d2119', edge, 1.5);
    for (let i = 0; i < 6; i++) line(c, 0, 0, ...pos(0, 0, 0.78 * r, (i * PI) / 3), ink, 0.14 * r);
    disk(c, 0, 0, 0.25 * r, ink, edge, 1);
    disk(c, 0, 0, r * 0.11, '#261d14', edge, 2);
  });
}
design(
  'brass',
  '黄铜齿轮',
  2,
  '342820 c58c43 f0cd89 5d3e2a f2e5c2',
  [-2, 2, 2, -1, 0, -2],
  'roman',
  (c, t, p) => {
    bg(c, '#281f1a');
    const gold = lin(c, 0, 0, W, H, '#c58b51', '#634627', '#dfac5b', '#d5965c', '#543e2f');
    for (const [x, y, r, n, k] of [
      [30, 180, 156, 28, 1],
      [248, 28, 112, 22, -1],
      [633, 33, 163, 29, 1],
      [493, 436, 126, 24, -1],
      [683, 365, 91, 16, 1],
      [178, 435, 150, 30, 1],
      [382, 56, 45, 11, 1],
    ])
      gear(c, x, y, r, n, gold, '#ffd48a7a', k * p * TAU);
    shade(c, '#000c', 20, 0, 8, () => rounded(c, 81, 138, 558, 244, 35, '#30251c', '#c49a54', 12));
    rounded(c, 96, 154, 528, 212, 20, radial(c, X, Y, 310, '#fff1c7', '#c39f73'), '#1e140d', 5);
    for (const x of [119, 601]) for (const y of [180, 340]) screw(c, x, y, 9, '#886241');
    text(c, t, X, Y, 143, '#36251d', 'roman', -5, 439);
    grain(c, 0.12);
  }
);
