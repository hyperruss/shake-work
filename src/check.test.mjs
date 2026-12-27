import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { courses, workshops, reviewSamples } from '../content.js';
import { fileFor } from '../book.js';
import { metadata } from './metadata.js';
import { renderPage } from '../app.js';
import { booklet } from './booklet.js';
import { url } from './shared.js';
const root = new URL('../', import.meta.url);
const file = (name) => fileURLToPath(new URL(name, root));
const html = new Map(
  Object.keys(metadata).map((key) => [key + '.html', readFileSync(file(key + '.html'), 'utf8')]),
);
const ids = (text) => [...text.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);

test('Static markup matches the current templates', () => {
  assert.equal(html.size, 3 + courses.length);
  const titles = new Set();
  for (const [name, text] of html) {
    const index = courses.findIndex((_, i) => url(i) === name);
    assert.equal((text.match(/<h1(?:\s|>)/g) || []).length, 1, name);
    assert.equal(ids(text).length, new Set(ids(text)).size, 'Repeated id in ' + name);
    assert.doesNotMatch(text, /\b(?:undefined|NaN)\b|Пока здесь 18|Тексты и даты вымышлены/);
    const title = text.match(/<title>(.+)<\/title>/)[1];
    assert.ok(!titles.has(title));
    titles.add(title);
    if (name === 'index.html' || index >= 0) {
      // SVG gradient ids are unique per render, including across pages in one process.
      const normalize = (markup) => markup.replace(/art\d+/g, 'art');
      assert.ok(normalize(text).includes(normalize(renderPage(index))), name + ' needs a rebuild');
      assert.ok(text.includes('id="certificate"'));
      if (index >= 0) assert.ok(text.includes('id="program"'));
    } else {
      assert.ok(text.includes('class="watch"'));
      assert.ok(text.includes('class="prints"'));
    }
  }
});
test('Links, anchors and styles resolve locally', () => {
  for (const [name, text] of html) {
    for (const [, value] of text.matchAll(/\s(?:src|href|srcset)="([^"]+)"/g)) {
      if (value.startsWith('https://')) continue;
      const dest = new URL(value, new URL(name, root));
      assert.ok(dest.href.startsWith(root.href));
      const target = dest.pathname.split('/').pop();
      assert.ok(statSync(fileURLToPath(dest)).isFile(), value);
      if (dest.hash) assert.ok(ids(html.get(target)).includes(dest.hash.slice(1)), name + ' ' + value);
    }
  }
  const css = readFileSync(file('site.min.css'), 'utf8');
  for (const [, path] of css.matchAll(/url\(["']?([^)"']+)/g)) {
    if (!path.startsWith('#')) assert.ok(statSync(file(path)).size > 0);
  }
});
test('All active courses have complete lesson plans', () => {
  for (const [i, c] of courses.entries()) {
    assert.ok(html.has(url(i)));
    if (c.pending) {
      assert.equal(c.lessons.length, 0);
      assert.ok(c.overview);
      continue;
    }
    assert.equal(c.lessons.length, 5);
    assert.equal(c.lessons.length, workshops[i].theory.length);
    assert.equal(c.lessons.length, workshops[i].topics.length);
    assert.ok(c.price);
  }
  assert.ok(reviewSamples.every(([, i]) => !courses[i].pending));
});
test('Each course has two printable booklets', () => {
  for (const i of courses.keys())
    for (const gift of [false, true]) {
      const pdf = fileFor(i, gift);
      assert.equal(readFileSync(file(pdf)).subarray(0, 5).toString(), '%PDF-');
      const { screen, print } = booklet(i, gift);
      assert.ok(screen.includes(pdf));
      assert.equal(print.match(/class="spread"/g)?.length, 2);
    }
});
test('Motion and font budgets', () => {
  for (const id of ['counter', ...courses.map((c) => c.id)]) {
    for (const suffix of ['', '-small']) {
      const base = 'motion/' + id + suffix;
      assert.ok(statSync(file(base + '.webp')).size > 0);
      const movie = readFileSync(file(base + '.mp4'));
      assert.ok(movie.length < (suffix ? 750000 : 1500000), base);
      assert.ok(movie.indexOf('moov') > 0 && movie.indexOf('moov') < movie.indexOf('mdat'), base);
    }
  }
  const fonts = ['Oswald', 'Manrope', 'Unbounded'].map(
    (n) => statSync(file('fonts/' + n + '.woff2')).size,
  );
  assert.ok(fonts.reduce((a, b) => a + b) < 180000);
});
