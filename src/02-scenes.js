// The shared six coordinates go from dark to light, cool to warm, spare to rich,
// geometric to organic, muted to saturated, and retro to futuristic.
function skybirds(c, x, y, s, col) {
  center(c, x, y, 0, () => {
    c.scale(s, s);
    path(c, 'M-22 -5 Q-10 -7 0 5 Q11 -7 24 -9 Q6 -2 0 10 Q-7 -2 -22 -5', col);
  });
}
function tree(c, x, y, h, col) {
  rect(c, x - h * 0.023, y - h * 0.35, h * 0.046, h * 0.38, col);
  for (let j = 0; j < 4; j++) {
    const w = h * (0.2 - j * 0.035),
      b = y - h * (0.13 + 0.17 * j);
    poly(
      c,
      [x - w, b, x - h * 0.04, b - h * 0.32, x, b - h * 0.36, x + w, b, x + h * 0.01, b - h * 0.025],
      col
    );
  }
}
function stars(c, count, seed = 37, col = '#fff', limit = H) {
  const r = rng(seed);
  for (let i = 0; i < count; i++) {
    const x = r() * W,
      y = r() * limit;
    alpha(c, 0.22 + r() * 0.76, () =>
      i % 15 === 0 ? sparkle(c, x, y, r() * 6 + 3, col) : disk(c, x, y, r() * 1.6 + 0.5, col)
    );
  }
}
design('summit', '日照雪峰', 0, 'f1e6ce 164150 fd5f3b 579098 fff5d6', [2, 1, 2, 0, 1, -1], 'tall', (c, t) => {
  bg(c, '#f6e8c9');
  disk(c, 522, 264, 123, '#ff5a36');
  cap(c, 'ALPINE   /   3,842 M', 198, 69, '#173a46', 15, 4);
  text(c, t, 71, 160, 179, '#153b46', 'tall', -2, 390, 'left');
  poly(
    c,
    [
      0, 390, 117, 285, 164, 315, 207, 290, 281, 337, 372, 224, 402, 244, 470, 169, 526, 252, 548, 230, 664,
      331, 720, 307, 720, 520, 0, 520,
    ],
    '#709c9b'
  );
  poly(
    c,
    [
      108, 392, 255, 312, 280, 335, 325, 295, 360, 246, 369, 267, 390, 230, 411, 239, 470, 169, 509, 243, 479,
      221, 456, 274, 439, 251, 428, 274, 415, 270, 415, 300, 394, 290, 350, 348, 310, 356, 247, 399,
    ],
    '#fff4dc'
  );
  poly(
    c,
    [
      0, 382, 114, 333, 170, 366, 231, 355, 280, 375, 323, 317, 371, 297, 350, 332, 391, 312, 462, 218, 445,
      296, 478, 273, 501, 300, 541, 250, 607, 346, 674, 293, 720, 306, 720, 520, 0, 520,
    ],
    '#327381'
  );
  poly(
    c,
    [0, 418, 92, 376, 205, 419, 310, 410, 400, 370, 501, 385, 650, 322, 720, 346, 720, 520, 0, 520],
    '#204f59'
  );
  const rand = rng(4);
  for (let i = 0; i < 130; i++) {
    const x = rand() * W;
    tree(c, x, 530, 50 + Math.abs(x - X) / 3 + rand() * 74, '#0f3540');
  }
  line(c, 0, 276, 720, 402, '#132e35', 3);
  line(c, 0, 281, 720, 407, '#132e35', 1);
  line(c, 229, 319, 229, 357, '#173841', 5);
  rounded(c, 188, 350, 82, 61, 19, '#fc532d', '#15343f', 4);
  rounded(c, 194, 357, 70, 30, 9, '#ffe6bf');
  [214, 241].forEach((x) => rect(c, x, 355, 4, 36, '#173841'));
  rect(c, 196, 397, 66, 4, '#ffc175');
  grain(c, 0.14);
});
design('tide', '蔚蓝潮汐', 0, 'd1f3f2 137896 095070 fffdeb 7ed5d5', [1, -2, 1, 2, 0, 0], 'roman', (c, t, p) => {
  const rand = rng(223);
  bg(c, vert(c, '#95d7e6', '#eaf6e9', '#3da6ac'));
  for (let i = 0; i < 3; i++)
    skybirds(c, 244 + 85 * i, 86 + (i === 1 ? -20 : i * 5), [0.71, 1, 0.5][i], '#226177');
  text(c, t, X, 185, 114, '#16516c', 'roman', -4);
  cap(c, 'B R E A T H E', X, 267, '#247891', 14, 1);
  ['#7ed3d4', '#53b6c3', '#2d9daf', '#2486a0', '#126480', '#084962'].forEach((col, j) => {
    const wave = (x) => 312 + j * 39 + Math.sin(0.011 * x + j) * 20 + Math.sin(0.016 * x + j * 2) * 10;
    const shape = [0, H];
    for (let x = 0; x <= W; x++) shape.push(x, wave(x));
    shape.push(W, H);
    poly(c, shape, col, '#ffffffbd', 2);
    for (let k = 0; k < 70; k++) {
      const x = rand() * W,
        y = wave(x) + rand() * 30 + 3;
      ellipse(c, x, y, rand() * 9 + 1, 0.5 + rand(), '#ffffff57', null, 1, (wave(x + 1) - wave(x)) * 0.8);
    }
  });
  const x = 427 + 150 * p;
  poly(c, [x - 24, 396, x + 20, 396, x + 13, 404, x - 19, 404], '#073b52');
  poly(c, [x - 23, 392, x, 346, x, 392], '#fffce0');
  poly(c, [x + 3, 362, x + 14, 392, x + 3, 392], '#ff926d');
  grain(c, 0.06);
});
design(
  'orbit',
  '月海漫步',
  0,
  '11132a 5d68ae c6d1ff edcdaa 32305c',
  [-2, -2, 2, 1, 0, 1],
  'slim',
  (c, t, p) => {
    bg(c, vert(c, '#07091d', '#202453', '#7673b0'));
    stars(c, 190, 67, '#fff7dd');
    for (let i = 0; i < 4; i++) {
      const u = [40, 455, 200, 560][i],
        v = [125, 80, 342, 300][i];
      line(c, u, v, u + 136, v - 70, lin(c, u, v, u + 136, v - 70, '#feffef', '#9aa9ff00'), 1.8);
      disk(c, u, v, 2, 'white');
    }
    disk(c, 239, 113, 47, lin(c, 220, 60, 256, 168, '#feecbd', '#db94aa', '#85519b'));
    ellipse(c, 239, 113, 87, 13, null, '#f8deb8b0', 3, -0.32);
    text(c, t, X, 244, 118, '#fffbef', 'slim', 1, 450);
    cap(c, 'L U N A R   T I M E', X, 329, '#c2c9f7', 15, 1.5);
    disk(c, 356, 1245, 848, lin(c, 360, 397, 360, 520, '#ffffda', '#8987b8', '#434175'), '#fff3d2', 3);
    const rand = rng(73);
    for (let i = 0; i < 38; i++) {
      const x = rand() * W,
        y = 1245 - Math.sqrt(848 ** 2 - (x - X) ** 2) + rand() * 102 + 20,
        r = rand() * 40 + 5;
      ellipse(c, x, y, r, r * 0.23, '#51477b5c', '#e4dafa80', 2, (x - X) * 0.0012);
    }
    sparkle(c, 180 + p * 360, 373, 8, '#fff9c8');
    grain(c, 0.038);
  }
);
function ridge(c, n, h, range, col, seed, pines = false) {
  const rand = rng(seed),
    pts = [0, H];
  for (let x = 0; x <= W; x += 2) {
    const y =
      h +
      Math.sin(x * 0.008 + seed) * range +
      Math.sin(x * 0.022 + seed * 3) * range * 0.2 +
      Math.sin(x * 0.005 + seed * 2) * range * 0.5 +
      rand() * 3;
    pts.push(x, y);
    if (pines && rand() < 0.3) tree(c, x, y + 8, range * (rand() + 0.18), col);
  }
  pts.push(W, H);
  poly(c, pts, col);
}
design('grove', '雾色松林', 0, '123c3a 85a795 e2ebd2 4d786a 153c3a', [1, -1, 1, 2, -2, 0], 'modern', (c, t) => {
  bg(c, vert(c, '#abc6bc', '#f1eedb', '#dfddbf'));
  disk(c, 543, 115, 62, '#fff9dd8a');
  text(c, t, X, 181, 141, '#174540', 'modern', -4);
  cap(c, 'M O R N I N G   M I S T', X, 73, '#36625a', 14, 0.4);
  ['#b9cbb6', '#a1baab', '#779b8e', '#49776c', '#29564e', '#143c38'].forEach((color, i) => {
    ridge(c, 60, 305 + i * 34, 25 + 6 * i, color, 2 + i * 2, i > 0);
  });
  const rand = rng(93);
  for (let i = 0; i < 22; i++) {
    let x = rand() * W;
    tree(c, x, 555, Math.abs(X - x) * 0.56 + rand() * 65, '#103631');
  }
  skybirds(c, 140, 84, 0.5, '#45665b');
  skybirds(c, 180, 62, 0.3, '#45665b');
  grain(c, 0.09);
});
design(
  'desert',
  '沙丘来信',
  0,
  'fbd58f ed9957 d96640 73342f fff5d1',
  [1, 2, 1, 2, 1, -1],
  'soft',
  (c, t, p) => {
    bg(c, vert(c, '#e88353', '#ffdfa2', '#ffeabd'));
    disk(c, X, 296, 196, '#fff1b9');
    text(c, t, X, 222, 120, '#833933', 'soft', -3, 349);
    cap(c, 'MIRAGE', X, 142, '#ce703b', 17, 6);
    path(c, 'M0 236 Q138 235 288 314 Q401 371 720 249 V520 H0Z', '#e17b42');
    path(c, 'M0 252 Q184 235 302 328 Q175 295 0 365Z', '#ffb65c');
    path(c, 'M0 427 C204 378 435 290 720 270 V520 H0Z', '#ba5235');
    path(c, 'M0 427 Q287 321 720 270 C550 293 452 324 425 369 Q379 447 0 455Z', '#f89b46');
    path(c, 'M0 354 Q159 302 720 458 V520 H0Z', '#913731');
    path(c, 'M0 354 Q198 315 482 412 Q242 366 191 412 Q124 457 0 464Z', '#d96935');
    path(c, 'M277 520 Q451 403 720 357 V520Z', '#602635');
    const x = 80 + 130 * p;
    for (let i = 0; i < 3; i++) skybirds(c, x - 45 * i, 90 + 11 * (i % 2), i === 1 ? 0.65 : 0.4, '#8d4538');
    grain(c, 0.119);
  }
);
design('rain', '雨夜车窗', 0, '111831 657cde fb8196 3b496e fcf2fa', [-2, -2, 2, 2, 1, 1], 'light', (c, t) => {
  c.drawImage(
    layer('bokeh', (g) => {
      const rand = rng(80);
      bg(g, vert(g, '#171239', '#514070', '#162642'));
      const hue = ['#b9e4ff', '#ff835b', '#f54371', '#ffa5c3', '#708eff', '#686dff'];
      for (let j = 0; j < 125; j++) {
        const x = rand() * W,
          y = rand() * H,
          r = 6 + rand() ** 2 * 73,
          col = hue[j % hue.length];
        alpha(g, j % 4 === 0 ? 0.56 : 0.32, () =>
          disk(g, x, y, r, radial(g, x, y, r, col + '7a', col + '77', col + 'dc', col + '02'))
        );
      }
      bg(g, radial(g, X, Y, 340, '#13192de8', '#101735b0', '#12173600'));
      for (let i = 0; i < 650; i++) {
        const x = rand() * W,
          y = rand() * H,
          r = rand() ** 3 * 6 + 1,
          h = r * (1 + rand() ** 4 * 2);
        if (Math.abs(x - X) < 202 && Math.abs(y - Y) < 90) continue;
        ellipse(
          g,
          x,
          y,
          r,
          h,
          lin(g, x, y - h, x, y + h, '#17112f9b', '#f9dcf72b', '#cac3f39a'),
          '#0b124452',
          1,
          0.14
        );
        ellipse(g, x - r * 0.22, y + h * 0.6, r * 0.5, r * 0.15, '#fffafa97');
      }
    }),
    0,
    0
  );
  text(c, t, X, Y, 140, 'white', 'light', -5);
  cap(c, 'AFTER   MIDNIGHT', X, 365, '#ffdfeb', 14, 5);
  grain(c, 0.05);
});
design('garden', '远山茶室', 0, 'efe9d9 292e29 8c978d c34934 cdcabc', [2, 0, 1, 2, -2, -2], 'roman', (c, t) => {
  bg(c, '#f5f0e4');
  disk(c, 486, 143, 43, '#cb563e');
  for (let i = 0; i < 4; i++)
    ridge(c, 28, 356 + 53 * i, 35 + 8 * i, ['#d2d0c4', '#a3aba0', '#6f786e', '#343d39'][i], i * 4 + 2, i >= 2);
  text(c, t, X, 242, 129, '#292d2a', 'modern', -6);
  for (let i = 0; i < 4; i++) text(c, '山间一刻'[i], 70, 85 + i * 31, 23, '#35332c', 'song');
  rect(c, 57, 202, 26, 31, '#b63624');
  text(c, '茶', 70, 217, 19, '#fff7df', 'song');
  skybirds(c, 581, 175, 0.43, '#35332c');
  skybirds(c, 605, 157, 0.29, '#35332c');
  grain(c, 0.132);
});
