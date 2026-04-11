#!/usr/bin/env node

/**
 * Converts Dembrandt DTCG output → shadcn CSS vars (HSL format)
 * Usage: node dtcg-to-shadcn.js <tokens.json> <output-dir> [--name <name>]
 */

const fs = require("fs");
const path = require("path");

function hexToHsl(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  if (max === min) { h = s = 0; }
  else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

function getHex(colorObj) {
  if (!colorObj) return null;
  if (colorObj.$value?.hex) return colorObj.$value.hex;
  if (colorObj.hex) return colorObj.hex;
  return null;
}

function isLight(hex) {
  if (!hex) return true;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 128;
}

function buildShadcnVars(tokens) {
  const semantic = tokens.color?.semantic || {};
  const palette = tokens.color?.palette || {};
  const radius = tokens.radius || {};

  // Sort palette by confidence/count (high first)
  const sortedPalette = Object.values(palette)
    .map(p => ({ hex: getHex(p), desc: p.$description || "" }))
    .filter(p => p.hex)
    .sort((a, b) => {
      const countA = parseInt(a.desc.match(/Count: (\d+)/)?.[1] || "0");
      const countB = parseInt(b.desc.match(/Count: (\d+)/)?.[1] || "0");
      return countB - countA;
    });

  // Primary from semantic
  const primaryHex = getHex(semantic.primary) || sortedPalette.find(p => !isLight(p.hex) && p.hex !== "#000000")?.hex || "#6366f1";

  const darkColors = sortedPalette.filter(p => !isLight(p.hex));
  const lightColors = sortedPalette.filter(p => isLight(p.hex));

  // Detect dark theme: if there are multiple dark palette colors (3+), or
  // if the primary is vibrant and most non-primary non-white colors are dark,
  // it's likely a dark theme. Palette counts include text+bg so we can't rely on them alone.
  const neutralDark = darkColors.filter(p => {
    const hex = p.hex.toLowerCase();
    // Exclude primary and near-primary from the count
    return hex !== primaryHex.toLowerCase() && hex !== "#000000";
  });
  const isDarkTheme = neutralDark.length >= 1 || darkColors.length >= 3;

  let vars = {};

  if (isDarkTheme) {
    // Dark theme
    vars.background = darkColors[0]?.hex || "#000000";
    vars.foreground = lightColors[0]?.hex || "#ffffff";
    vars.card = darkColors[1]?.hex || darkColors[0]?.hex || "#121212";
    vars["card-foreground"] = lightColors[0]?.hex || "#ffffff";
    vars.muted = darkColors[1]?.hex || "#1f1f1f";
    vars["muted-foreground"] = lightColors[1]?.hex || "#b3b3b3";
  } else {
    // Light theme
    vars.background = lightColors[0]?.hex || "#ffffff";
    vars.foreground = darkColors[0]?.hex || "#000000";
    vars.card = lightColors[1]?.hex || lightColors[0]?.hex || "#ffffff";
    vars["card-foreground"] = darkColors[0]?.hex || "#000000";
    vars.muted = lightColors[1]?.hex || "#f5f5f5";
    vars["muted-foreground"] = darkColors[1]?.hex || "#737373";
  }

  vars.primary = primaryHex;
  vars["primary-foreground"] = isLight(primaryHex) ? (darkColors[0]?.hex || "#000000") : (lightColors[0]?.hex || "#ffffff");

  const secondaryHex = getHex(semantic.secondary);
  vars.secondary = secondaryHex && secondaryHex !== "#000000" ? secondaryHex : vars.muted;
  vars["secondary-foreground"] = vars["muted-foreground"];

  vars.accent = getHex(semantic.accent) || primaryHex;
  vars["accent-foreground"] = vars["primary-foreground"];

  vars.destructive = getHex(semantic.destructive) || "#ef4444";
  vars["destructive-foreground"] = "#ffffff";

  vars.popover = vars.card;
  vars["popover-foreground"] = vars["card-foreground"];

  // Border — in dark themes, derive from card (slightly lighter), not from extracted border
  // Extracted border colors are often text colors misidentified as borders
  if (isDarkTheme) {
    // Use a subtle dark border — slightly lighter than card
    const cardHex = vars.card;
    const r = parseInt(cardHex.slice(1, 3), 16);
    const g = parseInt(cardHex.slice(3, 5), 16);
    const b = parseInt(cardHex.slice(5, 7), 16);
    const bump = 20;
    vars.border = `#${Math.min(r + bump, 255).toString(16).padStart(2, "0")}${Math.min(g + bump, 255).toString(16).padStart(2, "0")}${Math.min(b + bump, 255).toString(16).padStart(2, "0")}`;
  } else {
    const borderHex = getHex(tokens.border?.color?.["border-color-1"]);
    vars.border = borderHex || "#e5e5e5";
  }
  vars.input = vars.border;
  vars.ring = primaryHex;

  // Radius — pick middle value
  const radii = Object.values(radius).map(r => r.$value?.value).filter(Boolean).sort((a, b) => a - b);
  const baseRadius = radii.length > 2 ? radii[Math.floor(radii.length / 2)] : radii[0] || 8;

  // Build CSS — NO @layer so theme overrides the default @layer base vars
  const lines = [
    `/* Auto-extracted theme — do not edit manually */`,
    ``,
    `:root {`,
  ];

  for (const [key, hex] of Object.entries(vars)) {
    lines.push(`  --${key}: ${hexToHsl(hex)};`);
  }

  lines.push(`  --radius: ${baseRadius / 16}rem;`);
  lines.push(`}`);

  return { css: lines.join("\n"), vars, isDarkTheme, baseRadius };
}

function main() {
  const args = process.argv.slice(2);
  const inputFile = args[0];
  const outputDir = args[1];
  const nameIdx = args.indexOf("--name");
  const name = nameIdx !== -1 ? args[nameIdx + 1] : path.basename(outputDir);

  if (!inputFile || !outputDir) {
    console.error("Usage: node dtcg-to-shadcn.js <tokens.json> <output-dir> [--name <name>]");
    process.exit(1);
  }

  const tokens = JSON.parse(fs.readFileSync(inputFile, "utf-8"));
  const { css, vars, isDarkTheme } = buildShadcnVars(tokens);

  fs.mkdirSync(outputDir, { recursive: true });

  // Copy original tokens
  fs.writeFileSync(path.join(outputDir, "tokens.json"), JSON.stringify(tokens, null, 2));

  // Write shadcn CSS
  fs.writeFileSync(path.join(outputDir, "globals.css"), css);

  // Write metadata
  const meta = {
    name,
    sourceUrl: tokens.$extensions?.["com.dembrandt"]?.url || "unknown",
    domain: tokens.$extensions?.["com.dembrandt"]?.domain || "unknown",
    extractedAt: tokens.$extensions?.["com.dembrandt"]?.extractedAt || new Date().toISOString(),
    isDarkTheme,
    colorsFound: Object.keys(tokens.color?.palette || {}).length,
    primaryColor: vars.primary,
  };
  fs.writeFileSync(path.join(outputDir, "metadata.json"), JSON.stringify(meta, null, 2));

  console.log(`  Theme "${name}" generated:`);
  console.log(`    ${Object.keys(vars).length} CSS vars`);
  console.log(`    Mode: ${isDarkTheme ? "dark" : "light"}`);
  console.log(`    Primary: ${vars.primary}`);
}

main();
