#!/usr/bin/env node
/**
 * Generates clean, branded A4 Tour Itinerary PDFs into `public/docs/` (and `dist/docs/`)
 * directly from the built `/itinerary/<slug>/?pdf=1` pages in `dist/`.
 *
 * Future editing workflow:
 * 1. Edit tour details in `src/data/tours.ts`
 * 2. Run `npm run build:with-pdfs`
 */

import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDocsDir = path.join(rootDir, 'public', 'docs');
const distDocsDir = path.join(distDir, 'docs');

const CHROME_CANDIDATES = [
  process.env.CHROME_BIN,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium-browser',
  '/usr/bin/chromium',
].filter(Boolean);

const TARGET_SLUGS = [
  'goderdzi-green-lake-snowshoe-3-day',
  'mestia-svaneti-winter-adventure',
  'snowshoe-tour-in-georgia',
  'svaneti-ski-touring-expedition',
  'student-beginner-ski-bakuriani',
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
};

function findChromeBinary() {
  for (const bin of CHROME_CANDIDATES) {
    if (bin && fs.existsSync(bin)) return bin;
  }
  throw new Error('Google Chrome / Chromium binary not found. Set CHROME_BIN to generate PDFs.');
}

async function main() {
  if (!fs.existsSync(distDir)) {
    throw new Error('`dist/` not found. Run `npm run build` before `npm run generate:pdfs`.');
  }

  const chromeBin = findChromeBinary();
  fs.mkdirSync(publicDocsDir, { recursive: true });
  fs.mkdirSync(distDocsDir, { recursive: true });

  const tmpProfileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mtg-chrome-pdf-'));

  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    let relPath = decodeURIComponent(reqUrl.pathname);
    if (relPath.endsWith('/')) relPath += 'index.html';

    const filePath = path.join(distDir, relPath);
    if (!filePath.startsWith(distDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  const port = typeof addr === 'object' && addr ? addr.port : 0;

  try {
    for (const slug of TARGET_SLUGS) {
      const url = `http://127.0.0.1:${port}/itinerary/${slug}/?pdf=1`;
      const outName = `${slug}-itinerary.pdf`;
      const publicPdfPath = path.join(publicDocsDir, outName);
      const distPdfPath = path.join(distDocsDir, outName);

      console.log(`Generating A4 PDF: ${outName} ...`);
      await execFileAsync(
        chromeBin,
        [
          '--headless=new',
          `--user-data-dir=${tmpProfileDir}`,
          '--no-first-run',
          '--no-default-browser-check',
          '--disable-gpu',
          '--disable-extensions',
          '--disable-background-networking',
          '--disable-sync',
          '--disable-crash-reporter',
          '--no-pdf-header-footer',
          `--print-to-pdf=${publicPdfPath}`,
          url,
        ],
        { timeout: 25000 }
      );

      fs.copyFileSync(publicPdfPath, distPdfPath);
      const sizeKb = Math.round(fs.statSync(publicPdfPath).size / 1024);
      console.log(`  ✓ Saved ${publicPdfPath} (${sizeKb} KB)`);
    }
  } finally {
    server.close();
    fs.rmSync(tmpProfileDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
