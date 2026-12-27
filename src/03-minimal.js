design(
  'linen',
  '羊皮纸页',
  1,
  'f3efe2 211e19 a08d78 c3bca6 775641',
  [2, 1, -2, -1, -2, -1],
  'roman',
  (c, t, p) => {
    bg(c, '#f2ede1');
    text(c, 'Vol. 01', 76, 69, 22, '#30291d', 'modern', -0.3, 164, 'left');
    line(c, 76, 101, 644, 101, '#867e6c', 1);
    text(c, t, X, 245, 188, '#211d16', 'roman', -10, 573);
    line(c, 76, 401, 644, 401, '#867e6c', 1);
    disk(c, 76 + 568 * p, 401, 5, '#957350');
    text(c, 'A moment of stillness', 76, 445, 25, '#3e392e', 'modern', -0.35, 390, 'left');
    text(c, 'Nº  I', 644, 445, 23, '#3e392e', 'roman', 0, 90, 'right');
    grain(c, 0.049);
  }
);
design(
  'hush',
  '雾蓝呼吸',
  1,
  'e6edf3 5f748b a4b8d1 ffffff bdcad9',
  [2, -2, -2, 0, -2, 1],
  'light',
  (c, t, p) => {
    bg(c, '#e6edf4');
    for (const s of [-1, 1])
      shade(c, s === 1 ? '#b1c2d3' : 'white', 27, 17 * s, 17 * s, () => disk(c, X, Y, 191, '#e6edf4'));
    disk(c, X, Y, 191, lin(c, 190, 70, 480, 440, '#f6fbff', '#e4ebf3', '#d5e0eb'), '#ffffff8a', 2);
    ring(c, p, X, Y, 165, 3, '#cbd5e3', '#94acc6');
    disk(c, ...pos(X, Y, 165, p * TAU - PI / 2), 7, '#fff', '#92a9c1', 3);
    text(c, t, X, 250, 96, '#526579', 'light', -3, 255);
    cap(c, 'BREATHE', X, 327, '#8291a5', 15, 3.5);
  }
);
design(
  'monolith',
  '玄黑留白',
  1,
  '0c0c0c f3f3f3 757575 353535 d1d1d1',
  [-2, 0, -2, -2, -2, 1],
  'light',
  (c, t, p) => {
    bg(c, '#101010');
    for (const x of [67, 653])
      for (const y of [65, 455]) {
        line(c, x - 8, y, x + 8, y, '#aaa');
        line(c, x, y - 8, x, y + 8, '#aaa');
      }
    text(c, t, X, Y, 203, '#f1f1ed', 'light', -10, 555);
    rect(c, 311, 451, 98, 1, '#434343');
    rect(c, 311, 451, 98 * p, 1, '#bdbdbd');
  }
);
design('dot', '朱红时标', 1, 'f7f7f1 f43520 141417 a3a29c efeae2', [2, 1, -2, -2, 0, 0], 'black', (c, t, p) => {
  bg(c, '#f6f6f0');
  disk(c, 111, 116, 45, '#f53a22');
  text(c, t, 56, 300, 214, '#161616', 'black', -12, 602, 'left');
  line(c, 63, 434, 655, 434, '#cccac3', 2);
  line(c, 63, 434, 63 + 592 * p, 434, '#191919', 3);
});
design('plum', '藤紫轨道', 1, 'e4dcfc 6737a6 9778da f4f2ff 7c68dc', [2, -1, -1, 0, 1, 1], 'slim', (c, t, p) => {
  bg(c, lin(c, 0, 0, 720, 520, '#f8ebff', '#dfdafd'));
  const fg = '#6e4ca9';
  for (let i = 0; i < 3; i++) ellipse(c, X, Y, 254, 135, null, fg + [70, 55, 32][i], 1.55, -0.32 + i * 0.17);
  center(c, X, Y, -0.32, () => disk(c, 254 * Math.cos(p * TAU + 0.32), 135 * Math.sin(p * TAU + 0.32), 12, fg));
  text(c, t, X, Y, 119, fg, 'slim', -6, 365);
  sparkle(c, 190, 146, 17, fg);
  sparkle(c, 500, 364, 9, fg);
});
design(
  'scroll',
  '滚动标尺',
  1,
  'ffffff 151a1c e0e2e3 0069e4 74787f',
  [2, -1, -1, -2, -2, 1],
  'geometric',
  (c, t, p) => {
    bg(c, '#fdfdfd');
    const a = '#116af3';
    rounded(c, 97, 189, 526, 142, 22, '#eff3f8');
    for (let j = 0; j < 2; j++) {
      const x = j ? 477 : 243,
        v = Number(t.split(':')[j]),
        length = j ? 60 : 100;
      for (let i = -2; i < 3; i++) {
        if (i === 0) continue;
        const y = Y + Math.sign(i) * (Math.abs(i) === 1 ? 133 : 237);
        text(
          c,
          pad((v - i + length) % length),
          x,
          y,
          Math.abs(i) === 1 ? 89 : 62,
          Math.abs(i) === 1 ? '#c5c9ce' : '#edeeef',
          'geometric',
          -4
        );
      }
    }
    text(c, t, X, Y, 124, '#111720', 'geometric', -2, 430);
    poly(c, [66, 250, 79, 260, 66, 270], a);
    poly(c, [654, 250, 641, 260, 654, 270], a);
  }
);
design(
  'pond',
  '浮光涟漪',
  1,
  'd6ded1 2f554c 7f9682 f3f6e8 adbfaa',
  [1, -1, -1, 1, -2, 0],
  'soft',
  (c, t, p) => {
    bg(c, vert(c, '#e9eee4', '#c7d4c3'));
    for (let j = 0; j < 13; j++) {
      ellipse(c, X, 368, 46 + j ** 1.6 * 8, 7 + Math.pow(j, 1.5) * 2.34, null, '#ffffff94', 1.2);
      ellipse(c, X, 371, 46 + j ** 1.6 * 8, 7 + Math.pow(j, 1.5) * 2.34, null, '#425e431c', 1);
    }
    disk(c, X, 353 + 13 * (1 - p), 8, '#325847');
    text(c, t, X, 207, 124, '#365547', 'soft', -3, 412);
  }
);
design(
  'index',
  '日历便笺',
  1,
  'efeee9 ffffff 141414 f96843 a3998b',
  [2, 1, -1, -2, -2, -1],
  'space',
  (c, t, p) => {
    bg(c, '#e4e2db');
    shade(c, '#3c291938', 26, 0, 14, () => rounded(c, 112, 67, 496, 404, 18, '#c2c0b9'));
    for (let j = 4; j >= 0; j--)
      rounded(c, 112, 51 + j * 4, 496, 400, 16, j === 0 ? '#fffefa' : '#f5f2ed', '#d5d1ca', 1);
    rect(c, 112, 144, 496, 2, '#eeeae3');
    for (const x of [175, 545]) {
      disk(c, x, 84, 12, '#a4a097');
      rounded(c, x - 6, 34, 12, 55, 6, '#38332e');
    }
    cap(c, 'TODAY', X, 103, '#eb593d', 19, 3.2);
    text(c, t, X, 268, 155, '#20211f', 'space', -8, 417);
    progress(c, p, 265, 392, 190, 5, '#eee', '#f5654c');
    grain(c, 0.03);
  }
);
