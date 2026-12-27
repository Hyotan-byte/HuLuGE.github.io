import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const read = (path) => readFileSync(path, 'utf8');
const files = JSON.parse(read('src/order.json'));
const code = files.map((file) => read('src/' + file)).join('\n;\n');
new Function(code); // verify syntax
const assets = readdirSync('assets').sort();
const faces = assets
  .filter((s) => s.endsWith('.woff2'))
  .map((file) => {
    const [, name, weight] = file.match(/^(.*)-(\d+)\.woff2$/);
    const data = readFileSync('assets/' + file).toString('base64');
    return (
      '@font-face {font-family:"' +
      name +
      '";font-weight:' +
      weight +
      ';font-display:swap;src:url(data:font/woff2;base64,' +
      data +
      ') format("woff2")}'
    );
  })
  .join('\n');
const licenses = assets
  .filter((s) => s.endsWith('.LICENSE'))
  .map((f) => f + '\n' + read('assets/' + f))
  .join('\n\n');
const html = read('src/index.html')
  .replace('/* FONTS */', () => faces)
  .replace('/* STYLES */', () => ['ui', 'sun', 'faces'].map((name) => read('src/' + name + '.css')).join('\n'))
  .replace('/* APP */', () => code)
  .replace('<!-- LICENSES -->', () => licenses);
mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', html);
console.log('dist/index.html', Math.round(Buffer.byteLength(html) / 1024), 'KiB');
