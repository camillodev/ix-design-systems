#!/usr/bin/env node

/**
 * Visual validation — takes Playwright screenshots of Storybook pages
 * with a specific theme applied.
 *
 * Usage: node validate-theme.js [--theme spotify] [--port 6006]
 * Requires Storybook already running on the specified port.
 */

const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const STORIES = [
  { id: "theme-switcher--default", name: "theme-switcher" },
  { id: "pages-dashboard--default", name: "dashboard" },
  { id: "pages-login--default", name: "login" },
  { id: "pages-sidebar-menu--default", name: "sidebar-menu" },
  { id: "pages-content-tables--default", name: "content-tables" },
  { id: "primitives-color-palette--default", name: "color-palette" },
  { id: "primitives-typography--default", name: "typography" },
];

function parseArgs() {
  const args = process.argv.slice(2);
  const themeIdx = args.indexOf("--theme");
  const portIdx = args.indexOf("--port");
  return {
    theme: themeIdx !== -1 ? args[themeIdx + 1] : "spotify",
    port: portIdx !== -1 ? args[portIdx + 1] : "6006",
  };
}

async function validate() {
  const { theme, port } = parseArgs();
  const baseUrl = `http://localhost:${port}`;
  const outDir = path.resolve(__dirname, `../validation/${theme}`);
  fs.mkdirSync(outDir, { recursive: true });

  console.log(`\n  Validating theme "${theme}" on ${baseUrl}...\n`);

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  for (const story of STORIES) {
    const url = `${baseUrl}/iframe.html?id=${story.id}&globals=theme:${theme}&viewMode=story`;
    console.log(`  Capturing ${story.name}...`);

    try {
      await page.goto(url, { waitUntil: "networkidle", timeout: 15000 });
      await page.waitForTimeout(1500); // let theme CSS inject + render
      await page.screenshot({
        path: path.join(outDir, `${story.name}.png`),
        fullPage: true,
      });
      console.log(`    Saved ${story.name}.png`);
    } catch (err) {
      console.error(`    Failed: ${err.message}`);
    }
  }

  await browser.close();
  console.log(`\n  Screenshots saved to validation/${theme}/\n`);
}

validate().catch((err) => {
  console.error("Validation failed:", err.message);
  process.exit(1);
});
