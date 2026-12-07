import fs from 'node:fs';
import path from 'node:path';

const src = 'support-kb/build/kb/incidents/4471-reassessment.html';
const dir = path.dirname(src);
let html = fs.readFileSync(src, 'utf8');
html = html.replace(/<link\b[^>]*rel="stylesheet"[^>]*>/g, (tag) => {
  const href = tag.match(/href="([^"]+)"/)[1];
  const cssPath = path.resolve(dir, href);
  return '<style>' + fs.readFileSync(cssPath, 'utf8') + '</style>';
});
html = html
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
  .replace(/<link\b[^>]*rel="modulepreload"[^>]*>/g, '');
fs.mkdirSync('rendered', { recursive: true });
fs.writeFileSync('rendered/4471-reassessment.html', html);
console.log('Saved self-contained SSR snapshot');