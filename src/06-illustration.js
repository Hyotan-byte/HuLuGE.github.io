function face(c, x, y, w, col, blush, wide = 1) {
  for (const v of [-1, 1]) {
    ellipse(c, x + v * w * 1.7 * wide, y - 2, w * 0.32, w * 0.43, col);
    if (blush) ellipse(c, x + v * w * 2.5 * wide, y + w * 0.63, w * 0.75, w * 0.38, blush);
  }
  arc(c, x, y + 0.14 * w, 0.68 * w, 0.06 * PI, 0.94 * PI, col, w * 0.18, 'round');
}
design('toast', '黄油吐司', 4, 'ffb25e fce7b0 b4622c f78b68 642d18', [1, 2, 1, 2, 1, 0], 'round', (c, t) => {
  const ink = '#713420';
  bg(c, '#ffc16f');
  for (let i = 0; i < 13; i++) {
    rect(c, i * 58, 0, 28, H, '#fff5b842');
    rect(c, 0, i * 58, W, 28, '#fff5b842');
  }
  center(c, X, Y, 0, () => {
    const bread =
      'M-196 -40C-285 -174 -149 -224 0 -224C149 -224 285 -174 196 -40L196 156Q196 192 158 192H-158Q-196 192 -196 156Z';
    center(c, 3, 20, 0, () => path(c, bread, '#bb5929', ink, 9));
    c.lineJoin = 'round';
    path(c, bread, '#ed8938', ink, 9);
    c.save();
    c.scale(0.91, 0.91);
    path(c, bread, '#ffe8ab', '#ffc06a', 6);
    c.restore();
    const rand = rng(601);
    for (let i = 0; i < 86; i++) {
      let x = rand() * 325 - 162,
        y = rand() * 310 - 152;
      if (Math.abs(x) > 116 || y > 130 || y < -93) disk(c, x, y, rand() * 4 + 1, '#f7c878');
    }
    center(c, 0, -120, -0.14, () => {
      rounded(c, -55, -32, 110, 75, 16, '#f4b836', ink, 5);
      rounded(c, -55, -40, 110, 72, 16, '#ffdc4d', ink, 5);
      line(c, -37, -24, -12, -24, '#fff7b1', 6, 'round');
    });
    text(c, t, 0, 11, 117, ink, 'round', -3, 319);
    face(c, 0, 107, 17, ink, '#ffa577', 1.45);
  });
  for (const [x, y, r] of [
    [83, 233, 26],
    [610, 344, 27],
    [617, 155, 14],
    [122, 381, 14],
  ])
    sparkle(c, x, y, r, '#fffee5');
  grain(c, 0.038);
});
design('cat', '橘猫午睡', 4, 'b6d6c3 f89e51 fff0cf 693b32 f59e8f', [1, 2, 1, 2, 1, 0], 'round', (c, t) => {
  const ink = '#613429',
    fur = '#ffb362',
    stripe = '#ed7e40';
  bg(c, '#b7d5c0');
  ellipse(c, X, 433, 272, 43, '#9fc5ae');
  // Curled tail, then the back and white belly.
  c.lineJoin = 'round';
  c.lineCap = 'round';
  path(c, 'M540 397 Q680 382 635 240 Q618 205 635 175', null, ink, 65);
  path(c, 'M540 397 Q680 382 635 240 Q618 205 635 175', null, fur, 50);
  for (const p of [
    [605, 212, 645, 213],
    [618, 263, 657, 253],
    [620, 316, 658, 317],
  ])
    line(c, ...p, stripe, 16, 'round');
  const body =
    'M113 305 Q113 260 144 212 L126 99 Q122 65 151 85 L253 130 Q308 109 369 125 Q534 138 595 297 Q630 437 502 441 H222 Q91 434 113 305 Z';
  path(c, body, fur, ink, 9);
  poly(c, [151, 119, 161, 185, 213, 146], '#f99785');
  poly(c, [302, 153, 383, 72, 410, 174], fur, ink, 8);
  poly(c, [331, 147, 371, 110, 386, 162], '#f99785');
  for (let i = 0; i < 3; i++) ellipse(c, 227 + i * 23, 152, 7, 16, stripe);
  for (let i = 0; i < 3; i++) ellipse(c, 469 + i * 27, 188 + i * 21, 13, 35, stripe, null, 0, 0.56);
  arc(c, 184, 210, 18, 0.08 * PI, 0.92 * PI, ink, 6, 'round');
  arc(c, 297, 210, 18, 0.08 * PI, 0.92 * PI, ink, 6, 'round');
  poly(c, [230, 218, 250, 218, 240, 228], ink, ink, 3);
  arc(c, 229, 227, 10, 0, PI, ink, 4);
  arc(c, 249, 227, 10, 0, PI, ink, 4);
  for (let j = 0; j < 2; j++)
    for (let v of [-1, 1]) line(c, 240 + v * 97, 226 + j * 12, 240 + v * 138, 220 + j * 21, ink, 4, 'round');
  rounded(c, 145, 266, 424, 146, 69, '#fff2d6');
  text(c, t, 357, 337, 128, ink, 'round', -2, 342);
  for (const x of [174, 471]) {
    ellipse(c, x, 421, 49, 26, '#fff2d6', ink, 7);
    for (let i = 0; i < 2; i++) line(c, x - 7 + i * 15, 433, x - 7 + i * 15, 445, ink, 3);
  }
  for (let i = 0; i < 3; i++) text(c, 'z', 446 + i * 39, 107 - i * 23, 29 + i * 8, '#457960', 'round');
  grain(c, 0.044);
});
function lemon(c, x, y, r, angle) {
  center(c, x, y, angle, () => {
    disk(c, 0, 0, r, '#ffde36', '#285d4b', 5);
    disk(c, 0, 0, r * 0.88, '#fffbdf');
    for (let i = 0; i < 9; i++) {
      c.beginPath();
      c.moveTo(0, 0);
      c.arc(0, 0, r * 0.82, (i * TAU) / 9 + 0.05, ((i + 1) * TAU) / 9 - 0.05);
      fill(c, i % 2 ? '#ffd52c' : '#ffdf4e');
    }
    disk(c, 0, 0, r * 0.13, '#fffde9');
    for (let i = 0; i < 3; i++)
      ellipse(c, ...pos(0, 0, r * 0.48, i * 2 + 0.3), r * 0.12, r * 0.045, '#fffde9', null, 1, i * 2 + 0.3);
  });
}
function leaf(c, x, y, k, angle, green = '#217052') {
  center(c, x, y, angle, () => {
    c.scale(k, k);
    path(c, 'M0 0 Q3 -68 106 -34 Q77 26 0 0', green);
    path(c, 'M5 -2 Q57 -24 90 -30', null, '#d0e487', 1.8);
  });
}
design('lemon', '柠檬汽水', 4, 'c1e1b3 ffd836 226047 fffbd4 66aa80', [2, 1, 2, 2, 2, -1], 'soft', (c, t, p) => {
  bg(c, '#c3e7bf');
  const rand = rng(525);
  for (let i = 0; i < 130; i++) disk(c, rand() * W, rand() * H, rand() * 7 + 1, null, '#ffffe0bb', 1.5);
  for (const a of [
    [100, 80, 1.5, 0.2],
    [610, 440, 1.35, -2.65],
    [676, 138, 1.2, 1.6],
    [96, 370, 1.1, -1.4],
    [430, 60, 1.35, -0.3],
    [180, 430, 1.2, 1.3],
  ])
    leaf(c, ...a);
  lemon(c, 46, 66, 109, 0.11);
  lemon(c, 666, 432, 123, 0.36);
  lemon(c, 682, 92, 56, 0.33);
  lemon(c, 62, 462, 79, 0.21);
  for (let i = 0; i < 24; i++)
    disk(
      c,
      ...pos(360, 260, 1, 0).map(
        (v, j) => v + (j ? Math.sin((i * TAU) / 24) * 147 : Math.cos((i * TAU) / 24) * 227)
      ),
      56,
      '#fffce3'
    );
  ellipse(c, X, Y, 236, 157, '#fffce3', '#6ca582', 2);
  text(c, t, X, 253, 138, '#165844', 'soft', -7, 403);
  cap(c, 'FRESHLY   SQUEEZED', X, 356, '#2a805c', 14, 2.6);
  leaf(c, 360, 161, 0.46, -0.13);
  leaf(c, 360, 161, 0.34, 3.9);
  grain(c, 0.065);
});
design(
  'panda',
  '竹林熊猫',
  4,
  '91b677 212c29 f5f3e8 abc87a f6afa0',
  [1, 0, 1, 2, -1, 0],
  'black',
  (c, t, p) => {
    bg(c, '#adc98b');
    for (let i = 0; i < 9; i++) {
      center(c, 80 * i + 12, 230, ((i % 3) - 1) * 0.12, () => {
        for (let y = -372; y < 360; y += 113) rounded(c, -13, y, 26, 111, 7, i % 2 ? '#85b175' : '#9fc182');
        leaf(c, 0, -97 + (i % 3) * 98, 0.84, i % 2 ? -0.15 : 3.76, '#6a9a60');
      });
    }
    const ink = '#26312c',
      white = '#fffdf4';
    for (const x of [234, 486]) disk(c, x, 113, 57, ink);
    ellipse(c, X, 209, 187, 151, white, ink, 6);
    for (let i = 0; i < 2; i++) {
      const x = 282 + i * 156;
      ellipse(c, x, 185, 34, 49, ink, null, 0, i ? -0.63 : 0.63);
      disk(c, x, 182, 8, white);
      ellipse(c, x - 15 + i * 30, 236, 22, 9, '#f5aca1');
    }
    ellipse(c, X, 217, 16, 11, ink);
    arc(c, X, 226, 21, 0, PI, ink, 5);
    rounded(c, 94, 287, 532, 167, 70, '#213a2e');
    text(c, t, X, 372, 137, '#fff9ec', 'black', -6, 412);
    for (const x of [210, 510]) {
      ellipse(c, x, 284, 52, 37, ink);
      for (let i = 0; i < 3; i++) line(c, x - 17 + i * 16, 295, x - 16 + i * 16, 306, '#60665e', 4, 'round');
    }
    grain(c, 0.053);
  }
);
function planet(c, x, y, r, base, band, a) {
  center(c, x, y, a, () => {
    ellipse(c, 0, 0, r * 1.73, r * 0.31, null, band, r * 0.15);
    disk(c, 0, 0, r, base);
    c.beginPath();
    c.ellipse(0, 0, r * 1.73, r * 0.31, 0, 0, PI);
    stroke(c, band, r * 0.15);
    ellipse(c, -r * 0.32, -r * 0.5, r * 0.27, r * 0.11, '#ffffff91', null, 0, -0.34);
  });
}
design(
  'astro',
  '太空漫游',
  4,
  '1c235e b096fb fff6de ffc559 746ad0',
  [-2, -2, 2, 1, 2, 1],
  'round',
  (c, t, p) => {
    bg(c, vert(c, '#151752', '#3c3584'));
    stars(c, 115, 46, '#fff8c0');
    planet(c, 104, 95, 54, '#9d8afa', '#ffd167', -0.4);
    disk(c, 643, 336, 44, '#ed896c');
    disk(c, 633, 316, 10, '#fcac77');
    disk(c, 666, 337, 12, '#d27367');
    text(c, t, 360, 214, 149, '#171841', 'round', 1, 425, 'center', '#17183f', 19);
    text(c, t, 360, 206, 149, '#fff2d5', 'round', 1, 425);
    const white = '#fff5dc',
      border = '#151842';
    center(c, 366, 387, 0.31, () => {
      path(c, 'M-51 29 Q-264 150 -299 5 T-448 -36', null, '#f1ad65', 10);
      rounded(c, -62, -4, 124, 87, 23, '#af9fe5', border, 8);
      for (const i of [-1, 1]) {
        line(c, i * 34, 39, i * 81, 19, white, 23, 'round');
        line(c, i * 23, 77, i * 32, 103, white, 29, 'round');
        disk(c, i * 85, 18, 16, '#f8ba61', border, 5);
        ellipse(c, i * 33, 108, 18, 10, '#9e90eb', border, 4);
      }
      rounded(c, -43, -10, 86, 100, 16, white, border, 6);
      rounded(c, -22, 43, 44, 29, 4, '#9182dd', border, 4);
      [0, 1, 2].forEach((i) => disk(c, -12 + i * 12, 56, 4, i === 0 ? '#ffee97' : 'white'));
      disk(c, 0, -23, 65, white, border, 7);
      rounded(
        c,
        -52,
        -56,
        104,
        79,
        [33, 33, 39, 39],
        lin(c, -50, -70, 40, 30, '#8dd9fc', '#5047bd', '#211957'),
        border,
        6
      );
      line(c, -32, -30, -17, -43, 'white', 7, 'round');
      line(c, -11, -23, -1, -32, 'white', 4, 'round');
    });
    sparkle(c, 560, 106, 21, '#ffda72');
    sparkle(c, 184, 338, 18, '#ffda72');
    grain(c, 0.046);
  }
);
function blossom(c, x, y, r, col, rot = 0) {
  center(c, x, y, rot, () => {
    for (let i = 0; i < 5; i++)
      ellipse(c, ...pos(0, 0, r * 0.53, (i * TAU) / 5), r * 0.58, r * 0.39, col, null, 0, (i * TAU) / 5);
    for (let i = 0; i < 6; i++) disk(c, ...pos(0, 0, r * 0.24, (i * PI) / 3), r * 0.065, '#ce5374');
    disk(c, 0, 0, r * 0.14, '#e9a452');
  });
}
design(
  'sakura',
  '春日枝头',
  4,
  'fbebde cb7585 efb9b9 723d50 ffffed',
  [2, 2, 1, 2, -1, -1],
  'modern',
  (c, t, p) => {
    bg(c, vert(c, '#f8d7ce', '#fff4e4', '#ffdede'));
    disk(c, 360, 260, 198, '#fffdef7c');
    const rand = rng(32);
    const pink = ['#fbb7ba', '#ffe8dd', '#fff5e6', '#f8a3b1', '#f8c3c9'];
    for (let i = 0; i < 2; i++)
      center(c, i * W, i * H, i * PI, () => {
        path(
          c,
          'M-10 264 Q58 65 318 22 M95 104 Q126 34 140 -30 M24 179 Q134 130 169 137',
          null,
          '#7a4550',
          i ? 6 : 9
        );
        for (let j = 0; j < 53; j++) {
          const a = rand() * 1.57,
            x = 280 - 268 * Math.cos(a) + rand() * 81 - 45,
            y = 226 - 194 * Math.sin(a) + rand() * 77 - 28;
          blossom(c, x, y, 10 + rand() * 25, pink[j % 5], rand() * 2);
        }
      });
    for (let i = 0; i < 33; i++) {
      const x = rand() * W,
        y = rand() * H;
      if (Math.abs(x - X) < 218 && Math.abs(y - Y) < 85) continue;
      ellipse(c, x, y, 3 + rand() * 5, 11, '#ed91a687', null, 1, rand() * PI);
    }
    text(c, t, X, Y, 145, '#713349', 'modern', -7, 404);
    blossom(c, 360, 142, 23, '#f9abb9');
    grain(c, 0.073);
  }
);
design('duck', '泡澡小鸭', 4, '7cd2dc ffd445 fffff1 216285 ff8433', [2, -1, 2, 2, 1, 0], 'round', (c, t, p) => {
  bg(c, vert(c, '#d3f9ef', '#68c5e5'));
  const rand = rng(118);
  for (let i = 0; i < 69; i++) {
    const x = rand() * 720,
      y = rand() * 520,
      r = rand() * 27 + 6;
    disk(c, x, y, r, '#d2faff65', '#fff9', 2);
    arc(c, x, y, r * 0.78, 3.67, 4.54, '#fff', 3, 'round');
  }
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.moveTo(0, 520);
    for (let x = 0; x <= 720; x += 2) c.lineTo(x, 340 + i * 66 + 12 * Math.sin(0.024 * x + i * 5));
    c.lineTo(720, 520);
    fill(c, ['#4cb1d1', '#41a2ce', '#2484bb'][i]);
    stroke(c, '#c7f9ff', 4);
  }
  const ink = '#683616',
    yellow = '#ffdf43';
  center(c, 360, 135, 0.05, () => {
    path(c, 'M43 -10 Q93 46 124 2 Q131 112 12 91 Q-51 88 -42 7Z', yellow, ink, 6);
    disk(c, -22, -16, 64, yellow, ink, 6);
    ellipse(c, -80, -6, 33, 14, '#ff8e36', ink, 6);
    disk(c, -39, -26, 7, ink);
    ellipse(c, -7, -5, 15, 8, '#f9a351');
    path(c, 'M13 36 Q42 49 74 42 Q60 81 15 66', null, '#ce8122', 5);
  });
  text(c, t, X, 303, 151, '#fffef0', 'round', 1, 470, 'center', '#18517e', 13);
  for (let i = 0; i < 30; i++) {
    const x = rand() * 760 - 20;
    disk(c, x, 533 - rand() * 22, rand() * 42 + 12, '#e3faff', '#fff', 3);
  }
});
design('camp', '篝火之夜', 4, '103947 1e5963 ffbe67 e76947 132c36', [-2, -1, 2, 1, 1, -1], 'pen', (c, t, p) => {
  const r = rng(152);
  bg(c, vert(c, '#0d243e', '#206163', '#ffe59c'));
  stars(c, 119, 232, '#fcffd5', 277);
  disk(c, 540, 74, 32, '#fff0c0');
  disk(c, 555, 61, 30, '#16394a');
  poly(c, [0, 387, 120, 233, 257, 330, 370, 262, 424, 309, 571, 203, 720, 351, 720, 520, 0, 520], '#235055');
  poly(c, [482, 290, 571, 203, 648, 279, 591, 251, 582, 268, 557, 244, 532, 269, 532, 265], '#719597');
  for (let i = 0; i < 122; i++) {
    let x = r() * W;
    tree(c, x, 445, 45 + r() * 111, '#14393c');
  }
  ellipse(c, 360, 515, 550, 120, '#102e32');
  for (const x of [27, 93, 644, 710]) tree(c, x, 496, 200 + r() * 220, '#0b252b');
  poly(c, [151, 434, 236, 316, 354, 309, 418, 423, 289, 436], '#ef7147');
  poly(c, [151, 434, 236, 316, 289, 436], '#ffcb6e');
  poly(c, [184, 434, 231, 352, 253, 433], '#863d33');
  for (let k = 0; k < 5; k++) line(c, 264 + k * 18, 330, 282 + k * 18, 357, '#ffad5f', 2);
  ellipse(c, 491, 457, 82, 13, '#ff914f44');
  for (let d of [-1, 1]) line(c, 491 + d * 24, 464, 491 - d * 24, 445, '#8c5237', 10, 'round');
  path(c, 'M491 453 C468 449 461 430 476 412 Q486 437 489 389 C497 414 538 441 491 453Z', '#f65d31');
  disk(c, 490, 440, 11, '#ffda68');
  text(c, t, 350, 157, 196, '#fff9da', 'pen', -4, 401);
  grain(c, 0.09);
});
