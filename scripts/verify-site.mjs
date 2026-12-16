import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out");
const WRANGLER_PATH = path.join(ROOT, "wrangler.jsonc");
const WORKFLOW_PATH = path.join(ROOT, ".github", "workflows", "deploy-cloudflare.yml");

const EXPECTED_OUTPUTS = [
  "index.html",
  "404.html",
  "services/index.html",
  "services/devops-implementation/index.html",
  "services/devsecops-services/index.html",
  "industries/index.html",
  "work/index.html",
  "case-studies/index.html",
  "portfolio/index.html",
  "about/index.html",
  "resources/index.html",
  "resources/mastering-ci-cd-pipelines/index.html",
  "contact/index.html",
  "privacy/index.html",
  "terms/index.html",
  "manifest.webmanifest",
  "sitemap.xml",
  "robots.txt",
  "icon.svg",
];

const failures = [];
const warnings = [];

function fail(msg) {
  failures.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

function stripJsonComments(raw) {
  // Strip // line comments and /* */ block comments outside strings
  let out = "";
  let inString = false;
  let escape = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    const next = raw[i + 1];
    if (inString) {
      out += ch;
      if (escape) {
        escape = false;
      } else if (ch === "\\") {
        escape = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
      out += ch;
      continue;
    }
    if (ch === "/" && next === "/") {
      while (i < raw.length && raw[i] !== "\n") i++;
      out += "\n";
      continue;
    }
    if (ch === "/" && next === "*") {
      i += 2;
      while (i < raw.length && !(raw[i] === "*" && raw[i + 1] === "/")) i++;
      i++;
      continue;
    }
    out += ch;
  }
  return out;
}

function checkConfigAlignment() {
  if (!fs.existsSync(WRANGLER_PATH)) {
    fail("Missing wrangler.jsonc");
  } else {
    try {
      const parsed = JSON.parse(stripJsonComments(fs.readFileSync(WRANGLER_PATH, "utf8")));
      if (parsed.name !== "techiking") {
        fail(`wrangler.jsonc "name" must be "techiking", found "${parsed.name}"`);
      }
      if (parsed.pages_build_output_dir !== "./out") {
        fail(
          `wrangler.jsonc "pages_build_output_dir" must be "./out", found "${parsed.pages_build_output_dir}"`
        );
      }
    } catch (err) {
      fail(`Failed to parse wrangler.jsonc: ${err.message}`);
    }
  }

  if (!fs.existsSync(WORKFLOW_PATH)) {
    fail("Missing .github/workflows/deploy-cloudflare.yml");
  } else {
    const wf = fs.readFileSync(WORKFLOW_PATH, "utf8");
    if (!wf.includes("--project-name=techiking")) {
      fail('.github/workflows/deploy-cloudflare.yml must include "--project-name=techiking"');
    }
    if (!wf.includes("pages deploy out")) {
      fail('.github/workflows/deploy-cloudflare.yml must include "pages deploy out"');
    }
  }
}

function checkExpectedFiles() {
  if (!fs.existsSync(OUT_DIR) || !fs.statSync(OUT_DIR).isDirectory()) {
    fail("Missing out/ directory. Run `npm run build` first.");
    return false;
  }

  for (const rel of EXPECTED_OUTPUTS) {
    const full = path.join(OUT_DIR, rel);
    if (!fs.existsSync(full) || !fs.statSync(full).isFile()) {
      fail(`Missing expected build output: out/${rel}`);
    }
  }
  return true;
}

function collectHtmlFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results.sort();
}

function stripNonVisibleBlocks(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
}

function getTitle(headAndBody) {
  const match = headAndBody.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  return match ? match[1].trim() : "";
}

function getMetaDescription(html) {
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of metaTags) {
    const nameMatch = tag.match(/\bname\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    const nameVal = nameMatch ? (nameMatch[1] ?? nameMatch[2] ?? "").toLowerCase() : "";
    if (nameVal === "description") {
      const contentMatch = tag.match(/\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
      return contentMatch ? (contentMatch[1] ?? contentMatch[2] ?? "").trim() : "";
    }
  }
  return "";
}

const idCache = new Map();
function htmlHasId(filePath, targetId) {
  let ids = idCache.get(filePath);
  if (!ids) {
    ids = new Set();
    const content = stripNonVisibleBlocks(fs.readFileSync(filePath, "utf8"));
    const idRegex = /\bid\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
    let m;
    while ((m = idRegex.exec(content)) !== null) {
      const val = m[1] ?? m[2] ?? "";
      if (val) ids.add(val);
    }
    idCache.set(filePath, ids);
  }
  return ids.has(targetId);
}

function resolveInternalPath(rawPath) {
  let decoded = rawPath;
  try {
    decoded = decodeURIComponent(rawPath);
  } catch {
    // keep rawPath if malformed percent-encoding
  }
  const stripped = decoded.replace(/^\/+/, "");
  const candidate = path.resolve(OUT_DIR, stripped);
  if (candidate !== OUT_DIR && !candidate.startsWith(OUT_DIR + path.sep)) {
    return null;
  }
  if (!stripped) {
    const rootIndex = path.join(OUT_DIR, "index.html");
    return fs.existsSync(rootIndex) ? rootIndex : null;
  }
  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    return candidate;
  }
  const nestedIndex = path.join(candidate, "index.html");
  if (fs.existsSync(nestedIndex) && fs.statSync(nestedIndex).isFile()) {
    return nestedIndex;
  }
  return null;
}

function shouldIgnoreUrl(url) {
  const trimmed = url.trim();
  if (!trimmed || trimmed === "#") return true;
  if (/^(https?:|mailto:|tel:|data:|javascript:|blob:)/i.test(trimmed)) return true;
  return false;
}

function checkHtmlFiles() {
  const htmlFiles = collectHtmlFiles(OUT_DIR);
  if (htmlFiles.length === 0) {
    fail("No HTML files found under out/");
    return { htmlCount: 0, checkedRefs: 0 };
  }

  let checkedRefs = 0;

  for (const filePath of htmlFiles) {
    const relFile = path.relative(ROOT, filePath);
    const rawHtml = fs.readFileSync(filePath, "utf8");
    const visibleHtml = stripNonVisibleBlocks(rawHtml);

    // Check title & meta description on routed pages (skip internal Next _not-found duplicate if empty, though usually present)
    const title = getTitle(visibleHtml);
    if (!title) {
      fail(`${relFile}: missing or empty <title>`);
    } else if (/\bundefined\b/i.test(title) || /\[object Object\]/.test(title)) {
      fail(`${relFile}: invalid template value in <title>: "${title}"`);
    }

    const description = getMetaDescription(visibleHtml);
    if (!description) {
      fail(`${relFile}: missing or empty <meta name="description">`);
    } else if (/\bundefined\b/i.test(description) || /\[object Object\]/.test(description)) {
      fail(`${relFile}: invalid template value in meta description: "${description}"`);
    }

    // Check rendered text nodes (outside <script>/<style>) for template leakage
    const textOnly = visibleHtml
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ")
      .replace(/\s+/g, " ");
    if (/\bundefined\b/.test(textOnly) || /\[object Object\]/.test(textOnly)) {
      fail(`${relFile}: detected leftover "undefined" or "[object Object]" in rendered text`);
    }

    // Extract href and src attributes from visible HTML
    const attrRegex = /\b(href|src)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
    let match;
    while ((match = attrRegex.exec(visibleHtml)) !== null) {
      const attr = match[1].toLowerCase();
      const rawUrl = (match[2] ?? match[3] ?? "").trim();
      if (shouldIgnoreUrl(rawUrl)) continue;

      // In-page non-empty fragment link (#section)
      if (rawUrl.startsWith("#")) {
        checkedRefs++;
        const frag = rawUrl.slice(1);
        if (frag && !htmlHasId(filePath, frag)) {
          fail(`${relFile}: broken in-page fragment "${rawUrl}" (missing id="${frag}")`);
        }
        continue;
      }

      if (!rawUrl.startsWith("/")) {
        // Relative paths inside static export are discouraged; warn if present unless standard
        warn(`${relFile}: non-root relative ${attr}="${rawUrl}"`);
        continue;
      }

      checkedRefs++;
      const [beforeHash, rawFrag = ""] = rawUrl.split("#", 2);
      const [cleanPath] = beforeHash.split("?", 2);

      const resolved = resolveInternalPath(cleanPath);
      if (!resolved) {
        fail(`${relFile}: broken internal ${attr}="${rawUrl}" (not found in out/)`);
        continue;
      }

      if (attr === "href" && rawFrag) {
        if (!resolved.endsWith(".html")) {
          fail(`${relFile}: fragment "#${rawFrag}" points to non-HTML target "${rawUrl}"`);
        } else if (!htmlHasId(resolved, rawFrag)) {
          const resolvedRel = path.relative(ROOT, resolved);
          fail(
            `${relFile}: broken fragment "${rawUrl}" (id="${rawFrag}" not found in ${resolvedRel})`
          );
        }
      }
    }
  }

  return { htmlCount: htmlFiles.length, checkedRefs };
}

checkConfigAlignment();
const hasOut = checkExpectedFiles();
const stats = hasOut ? checkHtmlFiles() : { htmlCount: 0, checkedRefs: 0 };

console.log("=== Techiking Static Export Verification ===");
console.log(`Checked HTML files: ${stats.htmlCount}`);
console.log(`Checked internal links/assets: ${stats.checkedRefs}`);

if (warnings.length > 0) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const w of warnings) console.log(`  [WARN] ${w}`);
}

if (failures.length > 0) {
  console.error(`\nFailures (${failures.length}):`);
  for (const f of failures) console.error(`  [FAIL] ${f}`);
  process.exit(1);
}

console.log("\n[PASS] All config, route, link, fragment, asset, and metadata checks passed.");
