#!/usr/bin/env node

/**
 * Design System Extractor — orchestrator
 * Uses Dembrandt for extraction + dtcg-to-shadcn.js for conversion
 *
 * Usage: node extract-design-system.js <url> --name <name> [--dark-mode]
 */

const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const glob = require("path");

const THEMES_DIR = path.resolve(__dirname, "../src/themes");

function parseArgs() {
  const args = process.argv.slice(2);
  const url = args.find((a) => a.startsWith("http"));
  const nameIdx = args.indexOf("--name");
  const name = nameIdx !== -1 && args[nameIdx + 1]
    ? args[nameIdx + 1]
    : url ? new URL(url).hostname.replace(/^www\./, "").split(".")[0] : null;
  const darkMode = args.includes("--dark-mode");

  if (!url || !name) {
    console.error("Usage: node extract-design-system.js <url> --name <name> [--dark-mode]");
    process.exit(1);
  }
  return { url, name, darkMode };
}

function findLatestDembrandt(domain) {
  const outputDir = path.resolve(__dirname, "../output", domain);
  if (!fs.existsSync(outputDir)) return null;
  const files = fs.readdirSync(outputDir)
    .filter(f => f.endsWith(".tokens.json"))
    .sort()
    .reverse();
  return files[0] ? path.join(outputDir, files[0]) : null;
}

function main() {
  const { url, name, darkMode } = parseArgs();
  const domain = new URL(url).hostname;

  console.log(`\n  Extracting design system from ${url} as "${name}"...\n`);

  // Step 1: Run dembrandt
  const dembrandtArgs = [url, "--dtcg", "--save-output", "--json-only"];
  if (darkMode) dembrandtArgs.push("--dark-mode");

  console.log("  Step 1: Running dembrandt...");
  execSync(`npx dembrandt ${dembrandtArgs.join(" ")}`, {
    cwd: path.resolve(__dirname, ".."),
    stdio: "inherit",
    timeout: 120000,
  });

  // Step 2: Find the output file
  const tokensFile = findLatestDembrandt(domain);
  if (!tokensFile) {
    console.error("  Error: Dembrandt output not found");
    process.exit(1);
  }
  console.log(`\n  Step 2: Converting DTCG → shadcn CSS vars...`);

  // Step 3: Convert to shadcn
  const themeDir = path.join(THEMES_DIR, name);
  execSync(
    `node ${path.resolve(__dirname, "dtcg-to-shadcn.js")} "${tokensFile}" "${themeDir}" --name "${name}"`,
    { stdio: "inherit" }
  );

  console.log(`\n  Done! Theme saved to src/themes/${name}/`);
  console.log(`  Run "npm run storybook" to preview.\n`);
}

main();
