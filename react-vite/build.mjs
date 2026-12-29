import fs from 'node:fs';

fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist', { recursive: true });
if (fs.existsSync('public')) {
  fs.cpSync('public', 'dist', { recursive: true });
}
fs.copyFileSync('index.html', 'dist/index.html');
console.log('Built static portfolio -> dist/index.html');
