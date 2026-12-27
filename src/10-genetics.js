// Evolution is local. Each new dial inherits a palette and typeface from two
// finalists. We vary composition and detail, while keeping foreground contrast.
const seedDeck = [...catalog.values()];
function shuffled(array, rand) {
  const out = [...array];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
function rgb(hex) {
  return hex
    .substring(1)
    .match(/../g)
    .map((x) => parseInt(x, 16));
}
function hex(values) {
  return '#' + values.map((n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0')).join('');
}
function mix(a, b, t) {
  const end = rgb(b);
  return hex(rgb(a).map((n, i) => n * (1 - t) + end[i] * t));
}
function lum(color) {
  const channels = rgb(color).map((v) => (v > 10 ? ((v / 255 + 0.055) / 1.055) ** 2.4 : v / 3294.6));
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}
function contrast(a, b) {
  return (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
}
function readable(ink, paper, ratio = 4.5) {
  const target = contrast('#ffffff', paper) > contrast('#080813', paper) ? '#ffffff' : '#080813';
  for (let i = 0; i <= 10; i++) {
    const x = mix(ink, target, i / 10);
    if (contrast(x, paper) >= ratio) return x;
  }
  return target;
}
function chroma(color) {
  const channels = rgb(color);
  return Math.max(...channels) - Math.min(...channels);
}
function hueName(col) {
  let [r, g, b] = rgb(col),
    delta = chroma(col),
    lo = Math.min(r, g, b);
  if (delta < 24) return lum(col) > 0.5 ? '月白' : '墨黑';
  r = (r - lo) / delta;
  g = (g - lo) / delta;
  b = (b - lo) / delta;
  const h = (r === 1 ? (g - b + 6) % 6 : g === 1 ? b - r + 2 : r - g + 4) * 60;
  return ['绯红', '橙光', '金黄', '青柠', '松绿', '薄荷', '碧波', '海蓝', '靛蓝', '雾紫', '兰紫', '玫红'][
    Math.round(h / 30) % 12
  ];
}
const variants = [
  [
    '年轮',
    -1,
    0,
    (c, t, p, [base, ink, spot, a, b], font, rand, rich) => {
      for (let k = 0; k < (rich ? 21 : 9); k++) {
        const n = k / (rich ? 21 : 9);
        ellipse(c, 360, 260, 159 + n * 115, 164 + n * 7, null, mix(spot, base, n * 0.73), 1.4, n * PI);
      }
      disk(c, ...pos(X, Y, 151, -PI / 2 + TAU * p), 9, spot, base, 3);
      text(c, t, X, Y, 109, ink, font, -3, 272);
    },
  ],
  [
    '传单',
    -2,
    2,
    (c, t, p, [base, ink, spot, a, b], font) => {
      for (let i = 0; i < 8; i++) line(c, 0, 26 * i + 183, W, 26 * i - 15, spot, 5);
      center(c, X, Y, -0.11, () => {
        rect(c, -366, -128, 732, 256, ink);
        text(c, t, 0, -3, 213, base, font, -8, 610);
        rect(c, -285, 99, 570 * p, 3, mix(ink, base, 0.66));
      });
      star(c, 148, 437, 73, 18, spot, -0.5, 0.74);
      text(c, 'GO', 148, 438, 30, readable(ink, spot), 'black', -1, 90);
      cap(c, 'EDITION   No.  01', 536, 434, ink, 15, 2);
    },
  ],
  [
    '视窗',
    -2,
    0,
    (c, t, p, [base, ink, spot, a, b], font, rand, rich) => {
      bg(c, lin(c, 0, 0, W, H, base, mix(base, spot, 0.18)));
      if (rich) grid(c, 28, mix(base, ink, 0.13));
      shade(c, mix(ink, '#121217', 0.8) + '66', 27, 3, 16, () =>
        rounded(c, 79, 86, 562, 346, 21, base, ink, 5)
      );
      rounded(c, 79, 86, 562, 62, [21, 21, 0, 0], spot, ink, 5);
      for (let i = 0; i < 3; i++) disk(c, 117 + i * 25, 117, 7, readable(base, spot, 2.25));
      text(c, t, X, 263, 166, ink, font, -4, 448);
      progress(c, p, 167, 372, 386, 12, mix(base, ink, 0.18), spot);
    },
  ],
  [
    '山海',
    2,
    1,
    (c, t, p, [base, ink, spot, a, b], font, rand, rich) => {
      disk(c, 492, 144, 104, mix(base, spot, 0.25));
      text(c, t, X, 186, 156, ink, font, -2, 481);
      for (let j = 0; j < 6; j++)
        ridge(
          c,
          10,
          327 + j * 35,
          35 + j * 2,
          mix(base, j % 2 === 0 ? spot : ink, 0.23 + j * 0.14),
          rand() * 87,
          rich && j > 2
        );
      for (let i = 0; i < 3; i++) skybirds(c, 135 + i * 34, 99 - (i % 2) * 20, 0.43, ink);
    },
  ],
  [
    '拼图',
    -2,
    2,
    (c, t, p, [base, ink, spot, a, b], font, rand) => {
      const cols = [base, spot, ink, a, b];
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 5; i++) {
          const x = i * 144,
            y = j * 174,
            col = cols[Math.floor(rand() * 5)];
          rect(c, x, y, 144, 174, col);
          const fg = contrast(col, ink) > contrast(col, base) ? ink : base;
          if (rand() < 0.5) disk(c, x + 72, y + 87, 59, fg);
          else poly(c, [x, y, x + 144, y + 174, x, y + 174], fg);
        }
      rounded(c, 42, 132, 636, 256, 24, base, ink, 5);
      text(c, t, X, Y, 189, ink, font, -6, 554);
    },
  ],
  [
    '星舰',
    -1,
    1,
    (c, t, p, [base, ink, spot, a, b], font, rand, rich) => {
      const faint = mix(ink, base, 0.72);
      stars(c, 123, 700 * rand(), ink);
      planet(c, 121, 118, 62, spot, a, -0.2);
      planet(c, 617, 403, 69, b, spot, -0.7);
      ellipse(c, X, Y, 279, 122, null, faint, 1.5, -0.4);
      disk(c, 569, 123, 10, ink);
      rounded(c, 129, 177, 462, 166, 83, base, faint, 2);
      text(c, t, X, Y, 135, ink, font, -3, 397);
    },
  ],
  [
    '轴线',
    -2,
    -2,
    (c, t, p, [base, ink, spot, a, b], font) => {
      disk(c, 109, 101, 47, spot);
      line(c, 194, 101, 660, 101, ink, 1.7);
      text(c, t, 52, 273, 216, ink, font, -9, 612, 'left');
      cap(c, 'FOCUS', 547, 445, ink, 20, 8);
      for (let i = 0; i < 28; i++) rect(c, 61 + 13 * i, 430, 6, 31, i < 28 * p ? spot : mix(base, ink, 0.1));
    },
  ],
  [
    '折页',
    -2,
    -1,
    (c, t, p, [base, ink, spot, a, b], font) => {
      t.split(':').forEach((s, i) => {
        const x = i ? 524 : 196;
        shade(c, '#0003', 17, 0, 14, () => rounded(c, x - 141, 100, 282, 311, 30, ink));
        text(c, s, x, Y, 223, base, font, -6, 244);
        rect(c, x - 142, 256, 284, 7, base);
      });
      [232, 285].forEach((y) => disk(c, X, y, 9, spot));
    },
  ],
  [
    '镜面',
    0,
    -1,
    (c, t, p, [base, ink, spot, a, b], font, rand) => {
      aurora(c, [base, mix(spot, base, 0.32), mix(base, a, 0.4), mix(base, b, 0.39)], rand() * TAU);
      const s = rand() * 40 + 22;
      rounded(c, 91, 117, 538, 286, s, base + 'c8', mix(base, ink, 0.16), 2);
      text(c, t, X, 248, 171, ink, font, -7, 450);
      for (let i = -1; i <= 1; i++) sparkle(c, X + i * 42, 355, i === 0 ? 15 : 8, spot);
    },
  ],
  [
    '唱片',
    -1,
    1,
    (c, t, p, [base, ink, spot, a, b], font, rand) => {
      const col = mix(base, ink, 0.2);
      for (let i = 0; i < 22; i++) arc(c, 586, 252, 90 + i * 11, 0.7 * PI, 1.7 * PI, col, 4);
      disk(c, 586, 252, 94, spot);
      disk(c, 586, 252, 12, base);
      line(c, 44, 78, 347, 78, ink, 5);
      rounded(c, 32, 149, 433, 207, 12, base);
      text(c, t, 45, 249, 162, ink, font, -4, 388, 'left');
      cap(c, 'STUDIO   /   45', 152, 435, ink, 18, 2.1);
    },
  ],
  [
    '心跳',
    -1,
    0,
    (c, t, p, [base, ink, spot, a, b], font, rand) => {
      const shift = rand() * TAU;
      for (let i = 0; i < 160; i++) {
        const angle = (i / 160) * TAU,
          r = 162 + Math.pow(Math.cos(angle * 7 + shift), 2) * 33 + rand() * 22;
        line(
          c,
          ...pos(X, Y, 153, angle),
          ...pos(X, Y, r, angle),
          i / 160 < p ? spot : mix(ink, base, 0.7),
          3.7,
          'round'
        );
      }
      text(c, t, X, Y, 109, ink, font, -3, 260);
      line(c, 337, 349, 383, 349, spot, 4, 'round');
    },
  ],
  [
    '波纹',
    2,
    1,
    (c, t, p, [base, ink, spot, a, b], font, rand, rich) => {
      for (let i = 0; i < 14; i++)
        for (let j = 0; j < 2; j++)
          center(c, j ? W : 0, j ? H : 0, j ? PI : 0, () => {
            const points = [0, 0];
            for (let x = 0; x <= W; x += 3) points.push(x, 118 + Math.sin(x * 0.015 + 0.3 * i) * 32 - i * 10);
            points.push(W, 0);
            poly(c, points, i % 2 ? base : spot);
          });
      text(c, t, X, Y, 164, ink, font, -3, 510);
    },
  ],
  [
    '繁花',
    2,
    2,
    (c, t, p, [base, ink, spot, a, b], font, rand) => {
      for (let j = 0; j < 21; j++) {
        const x = 360 + 314 * Math.cos((j * TAU) / 21),
          y = 260 + 206 * Math.sin((j * TAU) / 21);
        daisy(c, x, y, 48 + rand() * 36, [spot, a, b][j % 3], j % 2 ? base : ink, 5 + Math.floor(rand() * 6));
      }
      text(c, t, X, Y, 156, ink, font, -3, 448);
    },
  ],
  [
    '格点',
    -2,
    -1,
    (c, t, p, [base, ink, spot, a, b], font, rand) => {
      dots(c, 23, mix(ink, base, 0.24), 1.8);
      rounded(c, 91, 102, 538, 316, 4, base, ink, 2);
      for (let x of [91, 629]) for (let y of [102, 418]) disk(c, x, y, 8, spot, base, 2);
      text(c, t, X, Y, 162, ink, font, -4, 455);
    },
  ],
  [
    '月影',
    1,
    -1,
    (c, t, p, [base, ink, spot, a, b], font, rand, rich) => {
      disk(c, 470, 200, 152, mix(spot, base, 0.32));
      disk(c, 444, 169, 136, base);
      sparkle(c, 129, 159, 20, spot);
      if (rich) {
        sparkle(c, 581, 351, 12, spot);
        sparkle(c, 243, 82, 13, a);
      }
      text(c, t, X, Y, 162, ink, font, -5, 486);
      ellipse(c, X, 413, 169, 14, mix(base, spot, 0.28));
    },
  ],
];
function breed(parents, gen, seed) {
  const r = rng(seed),
    pick = (a) => a[Math.floor(r() * a.length)];
  const layouts = shuffled(variants, r);
  return [
    parents[0],
    ...layouts.map(([title, style, detail], i) => {
      const a = parents[i < 4 || i % 3 === 0 ? 0 : Math.floor(r() * parents.length)];
      const b = pick(parents.filter((d) => d.id !== a.id));
      const traits = a.traits.map((v, k) => Math.round((v * 2 + b.traits[k]) / 3));
      traits[2] = detail;
      traits[3] = style;
      const all = [...a.pal, ...b.pal];
      const bright = [...all].sort((c, d) => lum(d) - lum(c));
      const high = traits[0] === 0 ? r() > 0.5 : traits[0] > 0;
      const bg0 = high ? bright[0] : bright.at(-1);
      const fg0 = high ? bright.at(-1) : bright[0];
      const bg = mix(bg0, pick(a.pal), 0.03 + 0.24 * r());
      const ink = readable(mix(fg0, pick(b.pal), 0.17), bg);
      const accents = all.filter((c) => contrast(c, bg) > 1.65).sort((c, d) => chroma(d) - chroma(c));
      const vibe = pick(accents.slice(0, 3)) || ink;
      const spot = readable(vibe, bg, 1.85);
      const colors = [bg, ink, spot, mix(bg, pick(b.pal), 0.75), mix(pick(a.pal), ink, 0.34)];
      const font =
        i % 5 === 4
          ? pick(['compact', 'soft', 'round', 'techno', 'modern', 'broad', 'slim', 'sans'])
          : i % 3 === 1
            ? a.font
            : b.font;
      const id = 'v' + gen + '_' + i;
      const key = Math.floor(r() * 4294967295);
      return variantFrom({
        id,
        name: hueName(vibe) + title,
        group: '衍生',
        font,
        pal: colors,
        traits,
        parents: [a.id, b.id],
        gen,
        layout: title,
        key,
      });
    }),
  ];
}

function variantFrom(data) {
  const paintStyle = variants.find((x) => x[0] === data.layout)[3];
  return {
    ...data,
    draw(c, t, p, pal) {
      rect(c, 0, 0, W, H, pal[0]);
      paintStyle(c, t, p, pal, data.font, rng(data.key), data.traits[2] > 0);
      if (data.traits[5] < 0) grain(c, 0.045);
    },
  };
}
