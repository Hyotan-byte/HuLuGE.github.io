design(
  'opus',
  '欧普隧道',
  7,
  'eeeeec 141415 ceec36 626262 323232',
  [0, 0, 2, -2, -2, 0],
  'black',
  (c, t, p) => {
    bg(c, '#161612');
    const ink = '#141414';
    for (let i = 0; i < 23; i++) {
      center(c, X, Y, i * 0.065, () => {
        const k = 1 - i * 0.031;
        rounded(c, -450 * k, -348 * k, 900 * k, 696 * k, 120 * k, i % 2 === 0 ? '#f2efe6' : ink);
      });
    }
    ellipse(c, X, Y, 245, 112, '#def938', ink, 8);
    text(c, t, X, Y, 152, ink, 'black', -8.5, 409);
  }
);
function daisy(c, x, y, r, col, mid, n = 10) {
  for (let i = 0; i < n; i++)
    ellipse(c, ...pos(x, y, r * 0.58, (TAU * i) / n), r * 0.48, r * 0.22, col, null, 1, (TAU * i) / n);
  disk(c, x, y, r * 0.31, mid);
}
design(
  'bloom',
  '满庭花开',
  7,
  'f7c8ce e14117 f7be32 304a2a fff3c9',
  [1, 2, 2, 2, 2, -1],
  'round',
  (c, t, p) => {
    const red = '#e84123',
      pale = '#ffeabd',
      gold = '#ffbf32',
      green = '#2d5e46',
      pink = '#e888ae';
    bg(c, green);
    const palette = [pink, pale, gold, red],
      rand = rng(511);
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 5; j++) {
        const x = i * 143 + rand() * 67 - 29,
          y = j * 129 + rand() * 53 - 26;
        daisy(
          c,
          x,
          y,
          74 + rand() * 51,
          palette[(i + j * 3) % 4],
          i % 3 ? green : pale,
          6 + Math.floor(rand() * 5)
        );
      }
    }
    for (let i = 0; i < 18; i++) {
      const a = (TAU * i) / 18;
      disk(c, X + 215 * Math.cos(a), Y + 80 * Math.sin(a), 71, pale);
    }
    ellipse(c, X, Y, 240, 110, pale);
    text(c, t, X, Y, 164, red, 'round', -5, 452);
    grain(c, 0.057);
  }
);
design(
  'quilt',
  '彩色拼布',
  7,
  'e6b150 1a5753 e47661 f8e5c4 593945',
  [1, 2, 2, -2, 1, -1],
  'soft',
  (c, t, p) => {
    bg(c, '#fff3d9');
    const colors = ['#e5ae53', '#367a74', '#c95740', '#f1daaa', '#483245'];
    for (let j = 0; j < 6; j++)
      for (let i = 0; i < 8; i++) {
        const x = i * 90,
          y = j * 90 - 10,
          k = (i * 3 + j * 4) % 5;
        rect(c, x, y, 90, 90, colors[k]);
        if ((i + j) % 3 === 0) disk(c, x + 45, y + 45, 39, colors[(k + 2) % 5]);
        else
          for (let q = 0; q < 2; q++)
            poly(c, [x, y + 45 * q, x + 45, y + 45 + 45 * q, x + 90, y + 45 * q], colors[(k + 3) % 5]);
        c.save();
        c.setLineDash([4, 4]);
        rounded(c, x + 4, y + 4, 82, 82, 0, null, '#fffbe4a1', 1.6);
        c.restore();
      }
    rounded(c, 88, 146, 544, 228, 28, '#f8e5c4', '#4b3037', 6);
    c.save();
    c.setLineDash([8, 6]);
    rounded(c, 101, 159, 518, 202, 21, null, '#c25c44', 3);
    c.restore();
    text(c, t, X, Y, 165, '#1f544d', 'soft', -6, 460);
    grain(c, 0.14);
  }
);
design('aura', '弥散日晕', 7, 'fcb1cd e3edfb f85d3b ffe656 56243c', [2, 1, -1, 2, 1, 1], 'light', (c, t, p) => {
  bg(c, lin(c, 0, 0, W, H, '#fff4d7', '#f5d7e5', '#9fa9ea'));
  bg(c, radial(c, X, 314, 281, '#ffc65b', '#ff673d', '#f347584c', '#de385600'));
  bg(c, radial(c, 70, 95, 427, '#faedcf', '#fceeab00'));
  text(c, t, X, Y, 158, '#fffee4', 'light', -8, 469);
  grain(c, 0.104);
});
design(
  'motion',
  '声波干涉',
  7,
  '111321 b8bbff 7484ff f6eeff a24ad8',
  [-2, -2, 1, 1, 1, 2],
  'geometric',
  (c, t, p) => {
    bg(c, '#101222');
    for (let i = 0; i < 72; i++)
      for (let side of [0, 1]) {
        center(c, side ? 0 : W, side ? 0 : H, side ? 0 : PI, () => {
          c.beginPath();
          c.moveTo(-50, 237 - i);
          c.bezierCurveTo(84, -119 + i * 3.5, 486, 361 - i * 5, 775, 48 + i * 2);
          stroke(c, lin(c, 0, 0, 720, 0, '#5fe6f3', '#8d86ff', '#ce83ff'), 1.1);
        });
      }
    text(c, t, X, Y, 164, '#f3f1ff', 'geometric', -8, 530);
  }
);
design(
  'polka',
  '波普圆点',
  7,
  'ff6b85 6029b7 321566 ffea5f fff5e7',
  [1, 1, 2, 1, 2, -1],
  'broad',
  (c, t, p) => {
    const ink = '#25134e';
    bg(c, '#ff667d');
    dots(c, 26, '#b9397d', 6);
    center(c, X, Y, -0.12, () => {
      c.scale(1.44, 1);
      star(c, -2, 18, 241, 17, ink, -0.08, 0.69);
      star(c, 0, 0, 242, 17, '#ffde35', -0.08, 0.69);
    });
    c.lineJoin = 'round';
    center(c, X, Y, -0.07, () => {
      for (let i = 7; i >= 0; i--)
        text(c, t, i * 1.6, 3 * i, 145, i ? '#9c64ee' : '#fff6e3', 'broad', -7, 510, 'center', ink, 10);
    });
    grain(c, 0.067);
  }
);
design('topo', '等高线', 7, '183c2f b8c98d f0e6b2 719275 1f4339', [-2, -1, 1, 2, -1, 0], 'mono', (c, t, p) => {
  bg(c, '#1a3b30');
  const col = '#dbe8a9';
  for (let i = 0; i < 42; i++) {
    const pts = [];
    for (let j = 0; j < 180; j++) {
      const a = (TAU * j) / 180,
        r =
          134 +
          i * 9 +
          19 * Math.sin(a * 4 + i * 0.23) +
          8 * Math.cos(i * 0.15 + a * 7) +
          Math.sin(a * 2 + 0.22 * i) * 21;
      pts.push(360 + r * 1.77 * Math.cos(a), 260 + r * Math.sin(a));
    }
    poly(c, pts, null, i % 4 ? '#668b68' : '#b7c88b', i % 4 ? 1 : 1.6);
  }
  text(c, t, X, Y, 119, col, 'mono', -6, 329);
  disk(c, 360, 161, 5, col);
  grain(c, 0.067);
});
design(
  'memphis',
  '孟菲斯',
  7,
  'ffeccc 0c6bcd f66c89 191c20 fcd447',
  [2, 1, 2, -1, 2, -1],
  'space',
  (c, t, p) => {
    bg(c, '#ffefd5');
    const ink = '#202329',
      blue = '#265ddb',
      red = '#ff758d';
    disk(c, 10, 435, 160, '#f7ca2e', ink, 5);
    poly(c, [221, 491, 413, 373, 477, 540, 183, 548], red, ink, 5);
    disk(c, 597, 106, 84, blue, ink, 5);
    disk(c, 597, 106, 37, '#ffefd5', ink, 5);
    for (let i = 0; i < 6; i++) line(c, 374 + i * 14, 0, 323 + i * 14, 94, ink, 4);
    for (let i = 0; i < 30; i++) disk(c, 525 + (i % 6) * 26, 397 + Math.floor(i / 6) * 26, 5, ink);
    for (const [x, y, a, col] of [
      [33, 125, -0.36, red],
      [640, 255, 0.74, '#f8ce30'],
      [76, 472, -0.6, blue],
    ])
      center(c, x, y, a, () => {
        poly(c, [0, 0, 27, -37, 54, 0, 81, -37, 108, 0, 135, -37, 162, 0], null, ink, 18, false);
        poly(c, [0, 0, 27, -37, 54, 0, 81, -37, 108, 0, 135, -37, 162, 0], null, col, 10, false);
      });
    center(c, X, Y, -0.07, () => {
      rect(c, -250, -102, 536, 243, ink);
      rounded(c, -268, -121, 536, 243, 0, '#fdf9ea', ink, 6);
      text(c, t, 0, 0, 159, ink, 'space', 0, 482);
    });
    grain(c, 0.047);
  }
);
