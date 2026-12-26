import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const errors = [];

// 1. Validate vercel.json
const vercelPath = path.join(rootDir, "vercel.json");
if (!fs.existsSync(vercelPath)) {
  errors.push("Missing vercel.json");
} else {
  try {
    const vercel = JSON.parse(fs.readFileSync(vercelPath, "utf8"));
    if (vercel.framework !== "vite") {
      errors.push(`vercel.json: expected framework "vite", got ${JSON.stringify(vercel.framework)}`);
    }
    if (!vercel.buildCommand) {
      errors.push("vercel.json: missing buildCommand");
    }
    if (!vercel.outputDirectory) {
      errors.push("vercel.json: missing outputDirectory");
    }
  } catch (err) {
    errors.push(`vercel.json: invalid JSON (${err.message})`);
  }
}

// 2. Verify all product image paths exist in public/images/
const productsPath = path.join(rootDir, "src", "data", "products.js");
let checkedImages = 0;
if (!fs.existsSync(productsPath)) {
  errors.push("Missing src/data/products.js");
} else {
  const productsSource = fs.readFileSync(productsPath, "utf8");
  const imageRegex = /image:\s*["'](\/images\/[^"']+)["']/g;
  const seen = new Set();
  let match;
  while ((match = imageRegex.exec(productsSource)) !== null) {
    const imgPath = match[1];
    if (seen.has(imgPath)) continue;
    seen.add(imgPath);
    checkedImages += 1;
    const diskPath = path.join(rootDir, "public", imgPath.replace(/^\//, ""));
    if (!fs.existsSync(diskPath)) {
      errors.push(`Missing image asset referenced by src/data/products.js: ${imgPath}`);
    }
  }
  if (checkedImages === 0) {
    errors.push("No image paths found in src/data/products.js");
  }
}

// 3. Scan src/ and index.html for dead href="#" links and em dashes (\u2014)
function collectFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full));
    } else if (/\.(js|jsx|mjs|css|html)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

const sourceFiles = [
  ...collectFiles(path.join(rootDir, "src")),
  path.join(rootDir, "index.html")
];

const deadLinkRegex = /href\s*=\s*["']#["']/g;
const emDashChar = "\u2014";

for (const filePath of sourceFiles) {
  if (!fs.existsSync(filePath)) {
    errors.push(`Missing source file: ${path.relative(rootDir, filePath)}`);
    continue;
  }
  const content = fs.readFileSync(filePath, "utf8");
  const rel = path.relative(rootDir, filePath).replace(/\\/g, "/");

  if (deadLinkRegex.test(content)) {
    errors.push(`Dead placeholder link href="#" found in ${rel}`);
  }
  deadLinkRegex.lastIndex = 0;

  if (content.includes(emDashChar)) {
    errors.push(`Em dash character (U+2014) found in ${rel}`);
  }
}

if (errors.length > 0) {
  console.error("Repository integrity check FAILED:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `PASS: vercel.json valid, ${checkedImages} product image(s) verified, ${sourceFiles.length} source file(s) clean (0 dead links, 0 em dashes).`
);
