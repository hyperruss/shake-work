import { watch } from 'node:fs';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
let busy = false;
let pending = false;
let timer;

function rebuild() {
  if (busy) {
    pending = true;
    return;
  }
  busy = true;
  const task = spawn(process.execPath, ['src/build.mjs'], {
    cwd: root,
    stdio: 'inherit',
    windowsHide: true,
  });
  task.once('exit', (code) => {
    busy = false;
    if (code !== 0) console.error('Сборка остановлена. Исправьте ошибку и сохраните файл.');
    if (pending) {
      pending = false;
      rebuild();
    }
  });
}
for (const dir of ['../', './']) {
  watch(new URL(dir, import.meta.url), (_event, file) => {
    if (!file || !/\.(?:m?js|css)$/.test(file) || file.includes('.min.')) return;
    clearTimeout(timer);
    timer = setTimeout(rebuild, 130);
  });
}
console.log('Отслеживаю изменения исходников. Для выхода нажмите Ctrl+C.');
rebuild();
