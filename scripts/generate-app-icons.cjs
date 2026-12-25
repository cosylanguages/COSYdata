#!/usr/bin/env node
/**
 * Renders the per-language home-screen icons.
 *
 * Run manually after adding a language or changing the icon design:
 *   node scripts/generate-app-icons.cjs
 *
 * The generated PNGs are committed because the normal build must not depend on
 * a browser binary.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const DICTIONARIES = JSON.parse(fs.readFileSync(path.join(ROOT, 'templates/dictionaries.json'), 'utf8'));
const OUT = path.join(ROOT, 'images/app-icons');

function iconHtml(entry, size) {
  return `<!doctype html>
<html lang="${entry.code}">
<head>
<meta charset="utf-8">
<style>
  * { box-sizing: border-box; }
  html, body { margin: 0; width: 100%; height: 100%; }
  body {
    display: grid;
    place-items: center;
    background: #efe6d2;
    color: #211b14;
    font-family: Georgia, "Times New Roman", serif;
  }
  .frame {
    width: 86%;
    height: 86%;
    border: ${Math.max(3, Math.round(size * 0.012))}px solid #a63b2b;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: ${Math.round(size * 0.06)}px;
    text-align: center;
  }
  .cosy {
    font-family: system-ui, sans-serif;
    font-weight: 700;
    font-size: ${Math.round(size * 0.058)}px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
  }
  .code {
    font-size: ${Math.round(size * 0.34)}px;
    line-height: 0.86;
    letter-spacing: -0.055em;
    margin-top: ${Math.round(size * 0.025)}px;
  }
  .name {
    font-family: system-ui, sans-serif;
    font-weight: 600;
    font-size: ${Math.round(size * 0.048)}px;
    line-height: 1.2;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    margin-top: ${Math.round(size * 0.04)}px;
  }
</style>
</head>
<body>
  <div class="frame">
    <div class="cosy">COSYdictionary</div>
    <div class="code">${entry.code.toUpperCase()}</div>
    <div class="name">${entry.app_name}</div>
  </div>
</body>
</html>`;
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  try {
    for (const entry of DICTIONARIES) {
      for (const size of [192, 512]) {
        const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
        await page.setContent(iconHtml(entry, size), { waitUntil: 'load' });
        const target = path.join(OUT, `${entry.code}-${size}.png`);
        await page.screenshot({ path: target, type: 'png' });
        await page.close();
        console.log(`wrote ${path.relative(ROOT, target)}`);
      }
    }
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
