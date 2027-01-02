#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const errors = [];

// 1. Check GitHub Pages required files
const cnamePath = path.join(root, 'CNAME');
if (!fs.existsSync(cnamePath) || fs.readFileSync(cnamePath, 'utf8').trim() !== 'fansw.dev') {
  errors.push('CNAME missing or does not equal "fansw.dev"');
}
if (!fs.existsSync(path.join(root, '.nojekyll'))) {
  errors.push('.nojekyll is missing');
}

// 2. Scan all root HTML files
const htmlFiles = fs
  .readdirSync(root)
  .filter((f) => f.endsWith('.html'))
  .sort();

if (htmlFiles.length === 0) {
  errors.push('No HTML files found at repository root');
}

const forbiddenPatterns = [
  { re: /\b(?:TODO|FIXME|TBD)\b/, label: 'placeholder marker (TODO/FIXME/TBD)' },
  { re: /https?:\/\/(?:localhost|127\.0\.0\.1)\b/i, label: 'localhost URL' },
  { re: /<script\b[^>]*src=["']https?:\/\//i, label: 'external third-party script' },
];

for (const file of htmlFiles) {
  const fullPath = path.join(root, file);
  const html = fs.readFileSync(fullPath, 'utf8');

  if (!/<title>[^<]+<\/title>/i.test(html)) {
    errors.push(`${file}: missing <title>`);
  }
  if (!/<meta\s+name=["']description["']\s+content=["'][^"']+["']/i.test(html)) {
    errors.push(`${file}: missing <meta name="description">`);
  }

  for (const { re, label } of forbiddenPatterns) {
    if (re.test(html)) {
      errors.push(`${file}: contains forbidden ${label}`);
    }
  }

  // Verify all local href/src targets exist
  const refRe = /(?:href|src)=["']([^"'#?]+)(?:[?#][^"']*)?["']/gi;
  let match;
  while ((match = refRe.exec(html)) !== null) {
    const ref = match[1].trim();
    if (
      !ref ||
      ref.startsWith('http://') ||
      ref.startsWith('https://') ||
      ref.startsWith('mailto:') ||
      ref.startsWith('tel:') ||
      ref.startsWith('data:') ||
      ref === './'
    ) {
      continue;
    }
    const target = path.resolve(root, ref);
    if (!fs.existsSync(target)) {
      errors.push(`${file}: broken local reference "${ref}"`);
    }
  }

  // Verify every <img> has non-empty alt attribute
  const imgRe = /<img\b[^>]*>/gi;
  while ((match = imgRe.exec(html)) !== null) {
    if (!/\balt=["'][^"']+["']/i.test(match[0])) {
      errors.push(`${file}: <img> missing non-empty alt text: ${match[0].slice(0, 80)}`);
    }
  }
}

if (errors.length > 0) {
  console.error('fansw-site check FAILED:\n');
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(`fansw-site check passed: ${htmlFiles.length} HTML files verified, 0 broken links, 0 forbidden leaks.`);
