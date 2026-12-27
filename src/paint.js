// Each face is drawn in its own 720 × 520 artboard. All lengths are logical pixels.
const W = 720,
  H = 520,
  X = W / 2,
  Y = H / 2,
  PI = Math.PI,
  TAU = PI * 2;
const catalog = new Map();
const groupNames = ['风景', '极简', '机械', '复古', '插画', '海报', '未来', '抽象'];
const fonts = {
  sans: '500 "dm-sans"',
  heavy: '700 "dm-sans"',
  light: '300 "dm-sans"',
  space: '700 "space-grotesk"',
  geometric: '500 "space-grotesk"',
  compact: '600 "barlow-condensed"',
  narrow: '500 "oswald"',
  modern: '500 "bodoni-moda"',
  mono: '400 "space-mono"',
  code: '700 "space-mono"',
  soft: '600 "fraunces"',
  techno: '600 "orbitron"',
  black: '400 "archivo-black"',
  round: '600 "fredoka"',
  pen: '700 "caveat"',
  dots: '800 "doto"',
  broad: '800 "unbounded"',
  roman: '400 "prata"',
  slim: '400 "comfortaa"',
  tall: '400 "bebas-neue"',
  grid: '600 "chakra-petch"',
  cn: '600 system-ui',
  song: '500 "Songti SC","Noto Serif CJK SC",serif',
};
function design(id, name, group, colors, traits, font, draw) {
  if (catalog.has(id)) throw Error('Duplicate design ' + id);
  catalog.set(id, {
    id,
    name,
    group: groupNames[group],
    pal: colors.split(' ').map((v) => '#' + v),
    traits,
    font,
    draw,
  });
}
function rng(seed = 123) {
  let s = seed >>> 0;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}
const clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
const pad = (n) => String(n).padStart(2, '0');
const fmt = (secs) => pad(Math.floor(secs / 60)) + ':' + pad(secs % 60);
function pos(x, y, r, a) {
  return [x + r * Math.cos(a), y + r * Math.sin(a)];
}
function center(c, x, y, angle, draw) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  draw();
  c.restore();
}
function alpha(c, v, draw) {
  c.save();
  c.globalAlpha *= clamp(v);
  draw();
  c.restore();
}
function fill(c, col) {
  c.fillStyle = col;
  c.fill();
}
function stroke(c, col, width = 1, cap = 'butt') {
  c.strokeStyle = col;
  c.lineWidth = width;
  c.lineCap = cap;
  c.stroke();
}
function rect(c, x, y, w, h, col) {
  c.fillStyle = col;
  c.fillRect(x, y, w, h);
}
function bg(c, col) {
  rect(c, 0, 0, W, H, col);
}
function rounded(c, x, y, w, h, r, col, s, lw) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (col) fill(c, col);
  if (s) stroke(c, s, lw);
}
function disk(c, x, y, r, col, s, lw) {
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  if (col) fill(c, col);
  if (s) stroke(c, s, lw);
}
function ellipse(c, x, y, rx, ry, col, s, lw, rot = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, TAU);
  if (col) fill(c, col);
  if (s) stroke(c, s, lw);
}
function arc(c, x, y, r, a, b, col, lw, cap) {
  c.beginPath();
  c.arc(x, y, r, a, b);
  stroke(c, col, lw, cap);
}
function line(c, x1, y1, x2, y2, col, lw = 1, cap) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  stroke(c, col, lw, cap);
}
function poly(c, coords, col, s, lw, close = true) {
  c.beginPath();
  for (let i = 0; i < coords.length; i += 2) c.lineTo(coords[i], coords[i + 1]);
  if (close) c.closePath();
  if (col) fill(c, col);
  if (s) stroke(c, s, lw);
}
function path(c, d, col, s, lw) {
  const p = new Path2D(d);
  if (col) {
    c.fillStyle = col;
    c.fill(p);
  }
  if (s) {
    c.strokeStyle = s;
    c.lineWidth = lw;
    c.stroke(p);
  }
}
function grad(g, colors) {
  colors.forEach((v, i) =>
    typeof v === 'string' ? g.addColorStop(i / (colors.length - 1), v) : g.addColorStop(v[0], v[1])
  );
  return g;
}
function lin(c, x1, y1, x2, y2, ...cols) {
  return grad(c.createLinearGradient(x1, y1, x2, y2), cols);
}
function vert(c, ...cols) {
  return lin(c, 0, 0, 0, H, ...cols);
}
function radial(c, x, y, r, ...cols) {
  return grad(c.createRadialGradient(x, y, 0, x, y, r), cols);
}
function conic(c, x, y, ...cols) {
  return grad(c.createConicGradient(-PI / 2, x, y), cols);
}
function shade(c, col, blur, dx, dy, draw) {
  c.save();
  const z = c.getTransform();
  const k = Math.hypot(z.a, z.b);
  c.shadowOffsetX = dx * k;
  c.shadowOffsetY = dy * k;
  c.shadowColor = col;
  c.shadowBlur = blur * k;
  draw();
  c.restore();
}
function setFont(c, key, size, track = 0) {
  const name = fonts[key] || fonts.sans;
  c.font = name.replace(' ', ' ' + size + 'px ');
  if ('letterSpacing' in c) c.letterSpacing = track + 'px';
  c.textAlign = 'left';
  c.textBaseline = 'alphabetic';
}
function text(c, str, x, y, size, col, key = 'sans', track = 0, max = 700, align = 'center', s, lw = 1) {
  c.save();
  setFont(c, key, size, track);
  const m = c.measureText(str),
    w = Math.max(1, m.width - track);
  const sx = Math.min(1, max / w);
  c.translate(x, y);
  c.scale(sx, 1);
  const ox = align === 'left' ? 0 : align === 'right' ? -w : -w / 2;
  const oy = (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
  if (s) {
    c.lineWidth = lw;
    c.strokeStyle = s;
    c.strokeText(str, ox, oy);
  }
  if (col) {
    c.fillStyle = col;
    c.fillText(str, ox, oy);
  }
  c.restore();
}
function cap(c, v, x, y, color, size = 15, ls = 4) {
  text(c, v, x, y, size, color, 'code', ls);
}
function tickRing(c, x, y, r, n, len, col, w = 2, offset = -PI / 2, span = TAU) {
  for (let i = 0; i < n; i++) {
    const a = offset + (span * i) / n,
      l = typeof len === 'function' ? len(i) : len;
    line(
      c,
      ...pos(x, y, r - l, a),
      ...pos(x, y, r, a),
      typeof col === 'function' ? col(i) : col,
      typeof w === 'function' ? w(i) : w
    );
  }
}
function sparkle(c, x, y, r, color, ratio = 0.28) {
  c.beginPath();
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2 - PI / 2;
    c.lineTo(...pos(x, y, r, a));
    c.quadraticCurveTo(...pos(x, y, r * ratio, a + PI / 4), ...pos(x, y, r, a + PI / 2));
  }
  fill(c, color);
}
function star(c, x, y, r, n, col, a = -PI / 2, ratio = 0.55) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) pts.push(...pos(x, y, r * (i % 2 ? ratio : 1), a + (i * PI) / n));
  poly(c, pts, col);
}
function grid(c, size, col, w = 1) {
  for (let x = X % size; x <= W; x += size) line(c, x, 0, x, H, col, w);
  for (let y = Y % size; y <= H; y += size) line(c, 0, y, W, y, col, w);
}
function dots(c, size, col, r = 1) {
  for (let y = Y % size; y < H; y += size) for (let x = X % size; x < W; x += size) disk(c, x, y, r, col);
}
function progress(c, p, x, y, w, h, bg, fg) {
  rounded(c, x, y, w, h, h / 2, bg);
  if (p > 0) rounded(c, x, y, Math.max(h, w * p), h, h / 2, fg);
}
function ring(c, p, x, y, r, width, back, front, cap = 'round', start = -PI / 2, range = TAU) {
  arc(c, x, y, r, start, start + range, back, width, cap);
  if (p > 0) arc(c, x, y, r, start, start + range * p, front, width, cap);
}
function raster(w, h, fn) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  fn(canvas.getContext('2d'));
  return canvas;
}
const layers = new Map();
function layer(key, draw, w = W, h = H) {
  if (!layers.has(key)) {
    if (layers.size > 10) layers.delete(layers.keys().next().value);
    layers.set(key, raster(w, h, draw));
  }
  return layers.get(key);
}
function grain(c, a = 0.06) {
  const noise = layer(
    'noise',
    (g) => {
      const im = g.createImageData(240, 260),
        rand = rng(54);
      for (let i = 0; i < im.data.length; i += 4) {
        let v = rand() < 0.5 ? 0 : 255;
        im.data[i] = im.data[i + 1] = im.data[i + 2] = v;
        im.data[i + 3] = rand() * 255;
      }
      g.putImageData(im, 0, 0);
    },
    240,
    260
  );
  alpha(c, a, () => bg(c, c.createPattern(noise, 'repeat')));
}
function paint(canvas, d, seconds = 1500, total = 1500, maxWidth = 1800) {
  const px = clamp(
    Math.round((canvas.getBoundingClientRect().width || W) * Math.max(1.35, window.devicePixelRatio || 1)),
    360,
    maxWidth
  );
  if (canvas.width !== px) {
    canvas.width = px;
    canvas.height = Math.round((px * H) / W);
  }
  const c = canvas.getContext('2d');
  c.save();
  c.scale(canvas.width / W, canvas.height / H);
  d.draw(c, fmt(seconds), clamp(seconds / Math.max(1, total)), d.pal);
  c.restore();
  canvas.dataset.time = fmt(seconds);
}
const bits = {
  0: ['01110', '11011', '11011', '11011', '11011', '11011', '01110'],
  1: ['00110', '01110', '00110', '00110', '00110', '00110', '01111'],
  2: ['01110', '11011', '00011', '00110', '01100', '11000', '11111'],
  3: ['11110', '00011', '00011', '01110', '00011', '00011', '11110'],
  4: ['00011', '00111', '01011', '11011', '11111', '00011', '00011'],
  5: ['11111', '11000', '11110', '00011', '00011', '11011', '01110'],
  6: ['01110', '11000', '11110', '11011', '11011', '11011', '01110'],
  7: ['11111', '00011', '00110', '00110', '01100', '01100', '01100'],
  8: ['01110', '11011', '11011', '01110', '11011', '11011', '01110'],
  9: ['01110', '11011', '11011', '11011', '01111', '00011', '01110'],
  ':': ['00', '11', '11', '00', '11', '11', '00'],
};
function sprite(c, rows, x, y, k, col) {
  for (let j = 0; j < rows.length; j++)
    for (let i = 0; i < rows[j].length; i++) {
      const v = rows[j][i];
      if (v === '0' || v === '.' || v === ' ') continue;
      const sx = c.canvas.width / W,
        sy = c.canvas.height / H;
      const startX = Math.round((x + i * k) * sx),
        startY = Math.round((y + j * k) * sy);
      const endX = Math.round((x + (i + 1) * k) * sx),
        endY = Math.round((y + (j + 1) * k) * sy);
      rect(
        c,
        startX / sx,
        startY / sy,
        (endX - startX) / sx,
        (endY - startY) / sy,
        typeof col === 'string' ? col : col[v]
      );
    }
}
function pixTime(c, t, x, y, k, col) {
  const glyphs = Array.from(t, (v) => bits[v]);
  let sx = x - ((glyphs.reduce((a, g) => a + g[0].length + 1, 0) - 1) * k) / 2;
  for (const g of glyphs) {
    sprite(c, g, sx, y - 3.5 * k, k, col);
    sx += k * (g[0].length + 1);
  }
}
function heart(c, x, y, k, color) {
  sprite(
    c,
    ['01100110', '11111111', '11111111', '11111111', '01111110', '00111100', '00011000'],
    x - k * 4,
    y - k * 3.5,
    k,
    color
  );
}
function segmented(c, t, x, y, k, col, off) {
  const digits = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg'];
  center(c, x, y, 0, () => {
    c.scale(k, k);
    c.transform(1, 0, -0.06, 1, 0, 0);
    c.translate(-168, -60);
    let ox = 0;
    for (const v of t) {
      if (v === ':') {
        [39, 81].forEach((h) => disk(c, ox + 15, h, 6, col));
        ox += 30;
        continue;
      }
      const seg = (s, j, a, d) =>
        center(c, ox + j, a, d, () =>
          poly(c, [-28, 0, -22, -6, 22, -6, 28, 0, 22, 6, -22, 6], digits[v].includes(s) ? col : off)
        );
      seg('a', 35, 0, 0);
      seg('b', 65, 30, PI / 2);
      seg('c', 65, 90, PI / 2);
      seg('d', 35, 120, 0);
      seg('e', 5, 90, PI / 2);
      seg('f', 5, 30, PI / 2);
      seg('g', 35, 60, 0);
      ox += 76;
    }
  });
}
