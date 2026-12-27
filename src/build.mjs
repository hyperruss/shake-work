import { build, transform } from 'esbuild';
import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { renderPage } from '../app.js';
import { courses } from '../content.js';
import { metadata } from './metadata.js';
import { booklet } from './booklet.js';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const target = ['es2020', 'safari15.4', 'chrome105', 'firefox121'];
const assets = new Map();
async function save(name, bytes) {
  const version = createHash('sha256').update(bytes).digest('hex').slice(0, 10);
  assets.set(name, name + '?v=' + version);
  await writeFile(name, bytes);
}
async function script(input, name) {
  const { outputFiles } = await build({
    entryPoints: [input],
    bundle: true,
    format: 'iife',
    charset: 'utf8',
    target,
    minify: true,
    write: false,
  });
  await save(name, outputFiles[0].contents);
}
async function styles() {
  const files = ['style.css', 'winter.css', 'book.css', 'motion.css'];
  const css = await Promise.all(files.map((file) => readFile(file, 'utf8')));
  const { code } = await transform(css.join('\n'), {
    loader: 'css',
    target,
    minify: true,
    charset: 'utf8',
  });
  await save('site.min.css', code);
}
await Promise.all([
  styles(),
  script('interactions.js', 'site.min.js'),
  script('viewer.js', 'booklet.min.js'),
]);

function page(name) {
  const [title, desc] = metadata[name];
  const viewer = name === 'gift' || name === 'certificate';
  const index = courses.findIndex((course) => course.id + '-orange' === name);
  if (!viewer && name !== 'index' && index === -1) throw Error('Unknown course ' + name);
  const { screen, print } = viewer ? booklet(0, name === 'gift') : {};
  return `<!doctype html>
<html lang="ru" data-theme="amber"${viewer ? '' : ` data-page="${index}"`}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta name="robots" content="noindex,nofollow">
  <meta name="theme-color" content="${viewer ? '#eae7e2' : '#100c0b'}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="ru_RU">
  <meta property="og:site_name" content="Шейк&amp;Ворк">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <link rel="icon" type="image/svg+xml" href="mark.svg">
  <link rel="stylesheet" href="${assets.get('site.min.css')}">
  <noscript><style>button,.sampleChoices,.watchTools,.watchFoot,.pager,.fold{display:none!important}.hero .tag a, .doc{pointer-events:auto}.hero .tag{display:flex}</style></noscript>
  <script defer src="${assets.get(viewer ? 'booklet.min.js' : 'site.min.js')}"></script>
</head>
<body${viewer ? ` class="previewPage" data-kind="${name}"` : ''}>
${viewer ? `<main class="watch">${screen}</main><div class="prints" aria-hidden="true">${print}</div>` : renderPage(index)}
</body>
</html>
`;
}
const pages = Object.keys(metadata);
for (const name of pages) await writeFile(name + '.html', page(name));
// Optional local export contains only files the browser needs.
if (process.argv.includes('--export')) {
  await mkdir('dist', { recursive: true });
  for (const name of [
    ...pages.map((name) => name + '.html'),
    ...assets.keys(),
    'mark.svg',
    'booklets',
    'cast',
    'fonts',
    'motion',
  ]) {
    await cp(name, 'dist/' + name, { recursive: true, filter: (path) => !/\.(ttf|gif)$/i.test(path) });
  }
}
console.log('Готово страниц: ' + pages.length);
