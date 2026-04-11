#!/usr/bin/env node

const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const THEMES_DIR = path.resolve(__dirname, "../src/themes");

function parseArgs() {
  const args = process.argv.slice(2);
  const url = args.find((a) => a.startsWith("http"));
  const nameIdx = args.indexOf("--name");
  const name =
    nameIdx !== -1 && args[nameIdx + 1]
      ? args[nameIdx + 1]
      : url
        ? new URL(url).hostname.replace(/^www\./, "").split(".")[0]
        : null;

  if (!url || !name) {
    console.error(
      "Usage: node extract-design-system.js <url> [--name <name>]"
    );
    process.exit(1);
  }
  return { url, name };
}

const EXTRACTION_SCRIPT = `() => {
  const result = { colors: {}, typography: {}, radius: {}, shadows: {}, spacing: {}, rawVars: {} };

  // 1. Extract all CSS custom properties from stylesheets
  for (const sheet of document.styleSheets) {
    try {
      for (const rule of sheet.cssRules) {
        if (rule.selectorText === ':root' || rule.selectorText === ':root, :host' || (rule.selectorText && rule.selectorText.includes('[data-theme'))) {
          for (const prop of rule.style) {
            if (prop.startsWith('--')) {
              result.rawVars[prop] = rule.style.getPropertyValue(prop).trim();
            }
          }
        }
      }
    } catch (e) { /* cross-origin stylesheet, skip */ }
  }

  // 2. Extract computed styles from key elements
  const body = document.body;
  const bodyStyles = getComputedStyle(body);

  // Background & foreground
  result.colors.background = bodyStyles.backgroundColor;
  result.colors.foreground = bodyStyles.color;

  // Typography from body
  result.typography.fontFamily = bodyStyles.fontFamily;
  result.typography.fontSize = bodyStyles.fontSize;
  result.typography.fontWeight = bodyStyles.fontWeight;
  result.typography.lineHeight = bodyStyles.lineHeight;
  result.typography.letterSpacing = bodyStyles.letterSpacing;

  // Font size scale from headings
  result.typography.scale = {};
  for (const tag of ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'small']) {
    const el = document.querySelector(tag);
    if (el) {
      const s = getComputedStyle(el);
      result.typography.scale[tag] = {
        fontSize: s.fontSize,
        fontWeight: s.fontWeight,
        lineHeight: s.lineHeight,
        letterSpacing: s.letterSpacing,
        fontFamily: s.fontFamily !== bodyStyles.fontFamily ? s.fontFamily : undefined
      };
    }
  }

  // 3. Extract colors from interactive elements
  const selectors = {
    primary: 'a, button, [class*="primary"], [class*="btn-primary"], [class*="cta"]',
    secondary: '[class*="secondary"], [class*="btn-secondary"]',
    muted: '[class*="muted"], [class*="subtle"], [class*="gray"], [class*="text-secondary"]',
    accent: '[class*="accent"], [class*="highlight"]',
    destructive: '[class*="danger"], [class*="destructive"], [class*="error"], [class*="delete"]',
    card: '[class*="card"], [class*="panel"], [class*="container"]',
    input: 'input, textarea, select',
    border: '[class*="border"], [class*="divider"], hr'
  };

  for (const [role, selector] of Object.entries(selectors)) {
    const el = document.querySelector(selector);
    if (el) {
      const s = getComputedStyle(el);
      result.colors[role] = s.backgroundColor !== 'rgba(0, 0, 0, 0)' ? s.backgroundColor : s.color;
      result.colors[role + '-foreground'] = s.color;
      if (role === 'input') {
        result.colors.ring = s.outlineColor || s.borderColor;
        result.colors['input-border'] = s.borderColor;
      }
      if (role === 'border') {
        result.colors.border = s.borderColor || s.backgroundColor;
      }
      if (role === 'card') {
        result.colors.card = s.backgroundColor;
        result.colors['card-foreground'] = s.color;
        result.radius.card = s.borderRadius;
        result.shadows.card = s.boxShadow;
      }
    }
  }

  // 4. Extract border-radius patterns
  const buttons = document.querySelectorAll('button, a[class*="btn"], [class*="button"]');
  const radii = new Set();
  buttons.forEach(b => {
    const r = getComputedStyle(b).borderRadius;
    if (r && r !== '0px') radii.add(r);
  });
  result.radius.values = [...radii].sort();

  // 5. Extract shadow patterns
  const shadowEls = document.querySelectorAll('[class*="shadow"], [class*="card"], [class*="modal"], [class*="dropdown"]');
  const shadowSet = new Set();
  shadowEls.forEach(el => {
    const s = getComputedStyle(el).boxShadow;
    if (s && s !== 'none') shadowSet.add(s);
  });
  result.shadows.values = [...shadowSet];

  return result;
}`;

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h,
    s,
    l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }
  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

function cssColorToHsl(color) {
  if (!color || color === "transparent" || color === "rgba(0, 0, 0, 0)")
    return null;

  // Handle rgb/rgba
  const rgbMatch = color.match(
    /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)/
  );
  if (rgbMatch) {
    return rgbToHsl(+rgbMatch[1], +rgbMatch[2], +rgbMatch[3]);
  }

  // Handle hex
  const hexMatch = color.match(/^#([0-9a-f]{6})$/i);
  if (hexMatch) {
    const hex = hexMatch[1];
    return rgbToHsl(
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16)
    );
  }

  return null;
}

function buildShadcnCss(tokens, name) {
  const colorMap = {};
  const shadcnKeys = [
    "background",
    "foreground",
    "card",
    "card-foreground",
    "popover",
    "popover-foreground",
    "primary",
    "primary-foreground",
    "secondary",
    "secondary-foreground",
    "muted",
    "muted-foreground",
    "accent",
    "accent-foreground",
    "destructive",
    "destructive-foreground",
    "border",
    "input",
    "ring",
  ];

  for (const key of shadcnKeys) {
    const raw = tokens.colors[key];
    const hsl = cssColorToHsl(raw);
    if (hsl) {
      colorMap[key] = hsl;
    }
  }

  // Fallbacks
  if (!colorMap.popover) colorMap.popover = colorMap.card || colorMap.background;
  if (!colorMap["popover-foreground"])
    colorMap["popover-foreground"] =
      colorMap["card-foreground"] || colorMap.foreground;
  if (!colorMap["destructive-foreground"])
    colorMap["destructive-foreground"] = "0 0% 100%";
  if (!colorMap.secondary)
    colorMap.secondary = colorMap.muted || colorMap.background;
  if (!colorMap["secondary-foreground"])
    colorMap["secondary-foreground"] =
      colorMap["muted-foreground"] || colorMap.foreground;
  if (!colorMap["accent-foreground"])
    colorMap["accent-foreground"] = colorMap.foreground;

  // Radius
  const radii = tokens.radius.values || [];
  const baseRadius = radii[0] || "0.5rem";

  const lines = [`/* Design System: ${name} */`, `/* Auto-extracted — do not edit manually */`, "", "@layer base {", "  :root {"];

  for (const [key, value] of Object.entries(colorMap)) {
    lines.push(`    --${key}: ${value};`);
  }

  lines.push(`    --radius: ${baseRadius};`);
  lines.push("  }");
  lines.push("}");

  return lines.join("\n");
}

async function extract(url, name) {
  console.log(`Extracting design system from ${url} as "${name}"...`);

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });

  await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(2000); // let animations settle

  const tokens = await page.evaluate(EXTRACTION_SCRIPT);

  await browser.close();

  // Save outputs
  const themeDir = path.join(THEMES_DIR, name);
  fs.mkdirSync(themeDir, { recursive: true });

  // tokens.json
  fs.writeFileSync(
    path.join(themeDir, "tokens.json"),
    JSON.stringify(tokens, null, 2)
  );
  console.log(`  Saved tokens.json`);

  // globals.css
  const css = buildShadcnCss(tokens, name);
  fs.writeFileSync(path.join(themeDir, "globals.css"), css);
  console.log(`  Saved globals.css`);

  // metadata.json
  const metadata = {
    name,
    sourceUrl: url,
    extractedAt: new Date().toISOString(),
    version: "1.0.0",
    tokenCount: Object.keys(tokens.rawVars).length,
    colorsFound: Object.keys(tokens.colors).length,
  };
  fs.writeFileSync(
    path.join(themeDir, "metadata.json"),
    JSON.stringify(metadata, null, 2)
  );
  console.log(`  Saved metadata.json`);

  console.log(`\nDone! Theme saved to design-systems/src/themes/${name}/`);
  console.log(`  Colors found: ${metadata.colorsFound}`);
  console.log(`  CSS vars found: ${metadata.tokenCount}`);
}

const { url, name } = parseArgs();
extract(url, name).catch((err) => {
  console.error("Extraction failed:", err.message);
  process.exit(1);
});
