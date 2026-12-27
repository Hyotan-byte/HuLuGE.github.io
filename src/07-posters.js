design('bau', '几何构成', 5, 'f5ecd8 e13922 f2b921 0b4ba4 14161a', [1, 1, 1, -2, 2, -1], 'black', (c, t, p) => {
  const ink = '#141718',
    cream = '#f4ecdc',
    red = '#dd3b26',
    blue = '#124b96',
    yellow = '#f2b91a';
  bg(c, cream);
  rect(c, 0, 0, 174, 174, blue);
  disk(c, 174, 0, 174, red);
  rect(c, 174, 0, 174, 174, cream);
  poly(c, [174, 174, 348, 0, 348, 174], ink);
  disk(c, 435, 87, 87, yellow);
  rect(c, 522, 0, 198, 174, blue);
  for (let i = 0; i < 7; i++) rect(c, 524 + i * 30, 0, 11, 174, cream);
  rect(c, 0, 174, W, 172, cream);
  text(c, t, X, Y, 191, ink, 'black', -11, 611);
  rect(c, 0, 346, 348, 174, yellow);
  disk(c, 174, 520, 174, blue);
  rect(c, 348, 346, 174, 174, ink);
  poly(c, [348, H, 522, 346, 522, H], cream);
  rect(c, 522, 346, 198, 174, red);
  disk(c, 622, 433, 69, ink);
  disk(c, 622, 433, 27, cream);
  grain(c, 0.068);
});
design(
  'news',
  '时间日报',
  5,
  'e8e2cc 25241e 8a3e32 877f70 ccc1ac',
  [1, 1, 2, -2, -2, -2],
  'roman',
  (c, t, p) => {
    bg(c, '#eee8d7');
    const ink = '#28251e';
    text(c, '时间日报', X, 67, 57, ink, 'song', 19, 400);
    [112, 118, 164, 352, 360, 497].forEach((y) => line(c, 44, y, 676, y, ink, y === 118 ? 4 : 1.5));
    text(c, 'THE MORNING EDITION', 47, 142, 15, ink, 'code', 1, 251, 'left');
    text(c, '第 027 期     周日特刊', 667, 142, 15, ink, 'song', 1, 245, 'right');
    text(c, t, X, 253, 189, ink, 'modern', -6, 562);
    const rand = rng(89);
    for (let i = 0; i < 3; i++) {
      const x = 49 + i * 214;
      text(c, ['此刻 · 城市', '留白 · 生活', '今日 · 观察'][i], x, 389, 21, ink, 'song', 1, 200, 'left');
      for (let j = 0; j < 9; j++)
        for (let k = 0; k < 12; k++) {
          rect(c, x + k * 16, 414 + j * 8, 13 * rand() + 4, 2.5, rand() < 0.68 ? '#5c594d' : '#8c8b78');
        }
      if (i !== 2) line(c, x + 197, 374, x + 197, 482, ink);
    }
    grain(c, 0.13);
  }
);
design('club', '午夜传单', 5, 'f83c99 191419 fff165 d4ea38 f8c5e7', [0, 1, 2, -2, 2, 1], 'broad', (c, t, p) => {
  bg(c, '#ff5ca4');
  const ink = '#161419';
  for (let i = 0; i < 5; i++) ellipse(c, 600, 60, 142 + i * 47, 111 + i * 34, null, ink, 2.5, -0.39);
  for (let i = 0; i < 5; i++) ellipse(c, 53, 468, 128 + i * 47, 97 + i * 34, null, ink, 2.5, -0.39);
  center(c, X, Y, -0.15, () => {
    for (let j = -1; j <= 1; j++) {
      text(c, t, 0, 132 * j, 187, j === 0 ? ink : null, 'broad', -10, 698, 'center', ink, 3);
    }
  });
  center(c, 568, 414, -0.13, () => {
    star(c, 0, 0, 111, 18, '#e4fb4a', 0, 0.69);
    text(c, 'LIVE!', 0, 0, 42, ink, 'black', -2, 123);
  });
  cap(c, 'NIGHT SHIFT', 137, 42, ink, 18, 3);
  grain(c, 0.083);
});
design(
  'matchbox',
  '火柴盒',
  5,
  'bd3d22 f5d69b 203334 98321b fff3d6',
  [1, 2, 2, -2, 1, -2],
  'tall',
  (c, t, p) => {
    const paper = '#f6dda8',
      red = '#d34022',
      ink = '#173033';
    bg(c, '#ae341d');
    rounded(c, 30, 28, 660, 464, 12, paper);
    rounded(c, 45, 43, 630, 434, 6, null, ink, 2);
    rounded(c, 52, 50, 616, 420, 4, null, ink, 5);
    for (let i = 0; i < 13; i++) {
      let a = (TAU * i) / 24 + PI;
      line(c, ...pos(X, 211, 125, a), ...pos(X, 211, 151, a), red, 4);
    }
    disk(c, X, 210, 111, red);
    path(c, 'M344 216 C280 175 349 147 338 114 Q383 140 374 172 Q391 165 391 149 Q428 203 365 226Z', paper);
    disk(c, X, 205, 19, ink);
    for (const x of [123, 596]) {
      star(c, x, 144, 36, 5, ink);
      disk(c, x, 144, 47, null, ink, 2);
    }
    rect(c, 60, 218, 600, 161, ink);
    text(c, t, X, 298, 161, paper, 'tall', 6, 525);
    cap(c, 'S A F E T Y    M A T C H E S', X, 422, ink, 21, 0.7);
    grain(c, 0.173);
  }
);
design('paper', '拼贴手帐', 5, 'd8c6a8 f7f5db 413428 fdd851 d85439', [1, 2, 2, 1, 1, -1], 'pen', (c, t, p) => {
  bg(c, '#c9b598');
  grid(c, 36, '#8e81682e');
  center(c, 352, 255, -0.095, () => {
    shade(c, '#5e443954', 15, 3, 6, () => rect(c, -272, -153, 544, 306, '#fffbe9'));
    for (let y = -136; y < 152; y += 37) line(c, -271, y, 271, y, '#7db5c077', 1.3);
    line(c, -216, -152, -216, 152, '#cf705880', 1.5);
    for (let i = 0; i < 8; i++) disk(c, -248, -133 + i * 37, 8, '#bfae94');
    center(c, 175, -144, 0.21, () => rect(c, -70, -24, 140, 48, '#dabe77ab'));
    center(c, -151, 142, 0.13, () => rect(c, -70, -24, 140, 48, '#dabe77d1'));
    text(c, t, 9, -12, 178, '#222c42', 'pen', 3, 413);
    path(c, 'M-172 72 Q-6 47 200 75 M-81 86 Q28 72 150 81', null, '#e85935', 6);
  });
  center(c, 596, 388, 0.24, () => {
    disk(c, 0, 0, 63, '#ffdd3b', '#322f29', 4);
    for (const x of [-17, 17]) ellipse(c, x, -14, 6, 14, '#302a29');
    arc(c, 0, 0, 38, 0.15 * PI, 0.85 * PI, '#302a29', 5, 'round');
  });
  center(c, 126, 107, -0.15, () => star(c, 0, 0, 65, 5, '#ea5339', -1.4, 0.53));
  grain(c, 0.12);
});
design(
  'sale',
  '限时特卖',
  5,
  'ffdf03 f12a23 121212 fffff4 1d3d9a',
  [2, 2, 2, -1, 2, -1],
  'black',
  (c, t, p) => {
    const red = '#eb2721';
    bg(c, '#ffed35');
    for (let j = 0; j < 16; j++)
      poly(c, [X, Y, ...pos(X, Y, 520, (j * TAU) / 16), ...pos(X, Y, 520, ((j + 0.45) * TAU) / 16)], '#ffbf14');
    c.lineJoin = 'miter';
    center(c, X, Y, -0.092, () => {
      c.scale(1.55, 0.89);
      star(c, 6, 19, 241, 19, '#161616', 0, 0.79);
      star(c, 0, 0, 243, 19, '#fffcdf', 0, 0.8);
    });
    center(c, 355, 259, -0.1, () => {
      rounded(c, -145, -141, 290, 60, 4, '#1647a2');
      text(c, '限 时 特 卖', 0, -111, 36, 'white', 'cn', 3, 259);
      text(c, t, 7, 10, 194, '#191814', 'black', -10, 501, 'center', '#191814', 8);
      text(c, t, 0, 0, 194, red, 'black', -10, 501, 'center', 'white', 6);
      cap(c, 'T I M E    S A L E', 0, 112, '#151517', 22, 2);
    });
    grain(c, 0.069);
  }
);
design(
  'track',
  '竞速跑道',
  5,
  'eb4f29 faeaca fbc3ac 823620 172f5a',
  [1, 2, 0, -2, 2, 0],
  'compact',
  (c, t, p) => {
    const paper = '#ffeed2';
    bg(c, '#e84727');
    for (let j = 0; j < 6; j++) {
      arc(c, 255, 420, 60 + j * 53, PI, PI * 1.5, paper, 3);
      line(c, 255, 360 - j * 53, 720, 360 - j * 53, paper, 3);
      line(c, 195 - j * 53, 420, 195 - j * 53, 520, paper, 3);
    }
    rect(c, 171, 111, 484, 232, '#e84727');
    center(c, 380, 229, 0, () => {
      c.transform(1, 0, -0.21, 1, 0, 0);
      text(c, t, 0, 0, 252, paper, 'compact', -4, 464);
    });
    for (let j = 0; j < 4; j++) text(c, '' + (5 - j), 10 + 52 * j, 480, 24, paper, 'sans');
    cap(c, 'TRACK  /  01', 565, 460, paper, 20, 3);
    grain(c, 0.111);
  }
);
design(
  'fashion',
  '时装专刊',
  5,
  'd3d0ca 24201e 8c172f f4f1ec 51433f',
  [1, 1, -1, -1, -2, 0],
  'modern',
  (c, t, p) => {
    bg(c, lin(c, 0, 0, 523, 520, '#efece5', '#bfbdb7'));
    const burgundy = '#701b2a';
    text(c, 'FORME', X, 112, 196, burgundy, 'modern', -8, 639);
    path(
      c,
      'M-10 470 Q124 346 427 118 Q458 82 534 60 Q324 201 394 275 Q536 426 733 399 V558 H-10Z',
      lin(c, 100, 470, 412, 270, '#7f6563', '#e9e0d9', '#fff5e6', '#a5938b', '#e3dbce')
    );
    path(
      c,
      'M-10 498 Q257 360 543 446 Q653 480 740 362 L740 540 H-10Z',
      lin(c, 0, 433, 0, 530, '#c3b9ad', '#f1e9e2')
    );
    text(c, t, X, 297, 186, '#191515', 'modern', -8, 507);
    cap(c, 'ISSUE  NO. 04', 139, 460, burgundy, 16, 2);
    cap(c, 'AUTUMN', 595, 460, burgundy, 16, 3);
    grain(c, 0.07);
  }
);
