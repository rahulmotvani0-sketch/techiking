import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");

function readRepoFile(relPath) {
  const fullPath = path.join(ROOT, relPath);
  assert.ok(fs.existsSync(fullPath), `Expected file to exist: ${relPath}`);
  return fs.readFileSync(fullPath, "utf8");
}

function walkHtmlFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtmlFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      results.push(fullPath);
    }
  }
  return results;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function resolveOutTarget(outDir, urlPath) {
  const clean = decodeURIComponent(urlPath.replace(/^\/+/, ""));
  const direct = path.join(outDir, clean);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) {
    return direct;
  }
  const indexTarget = path.join(outDir, clean, "index.html");
  if (fs.existsSync(indexTarget) && fs.statSync(indexTarget).isFile()) {
    return indexTarget;
  }
  const htmlTarget = `${direct}.html`;
  if (fs.existsSync(htmlTarget) && fs.statSync(htmlTarget).isFile()) {
    return htmlTarget;
  }
  return null;
}

test("R1: cold-email outreach sequences cover brand links, 4 pillars, multi-touch, and compliance", () => {
  const content = readRepoFile("docs/outreach/cold-email-sequences.md");

  for (const token of [
    "hello@techiking.com",
    "techiking.com",
    "ALTechnovations",
    "AITechnovations",
    "ClyqForge.ai",
    "rahul.techiking.com",
  ]) {
    assert.ok(
      content.includes(token),
      `cold-email-sequences.md missing expected brand reference: ${token}`,
    );
  }

  for (const [label, pattern] of [
    ["DevOps/Cloud/SRE pillar", /DevOps.*Cloud.*SRE|DevOps,\s*Cloud/i],
    ["VAPT/DevSecOps/Compliance pillar", /VAPT.*DevSecOps|DevSecOps.*Compliance/i],
    ["AI & Automation pillar", /AI\s*(&|and)\s*Automation/i],
    ["Web/Mobile/Full-Stack pillar", /Web,\s*Mobile|Full-Stack/i],
    ["Multi-touch cadence", /Touch\s*1[\s\S]*Touch\s*2[\s\S]*Touch\s*3[\s\S]*Touch\s*4/i],
    ["Opt-out / compliance hygiene", /opt[- ]out|unsubscribe|CAN-SPAM|GDPR/i],
  ]) {
    assert.match(content, pattern, `cold-email-sequences.md missing ${label}`);
  }
});

test("R1: DNS SPF/DKIM/DMARC doc preserves Zoho India verification and defines complete email auth", () => {
  const content = readRepoFile("docs/outreach/dns-spf-dkim-dmarc.md");

  for (const token of [
    "zoho-verification=zb86286918.zmverify.zoho.in",
    "zoho.in",
    "v=spf1",
    "_domainkey",
    "_dmarc",
    "p=none",
    "p=quarantine",
    "p=reject",
    "dig ",
  ]) {
    assert.ok(
      content.includes(token),
      `dns-spf-dkim-dmarc.md missing required DNS token: ${token}`,
    );
  }
});

test("R3: deployment docs, scripts, wrangler.jsonc, package.json, and workflow are present and aligned", () => {
  const deployDoc = readRepoFile("docs/deployment-verification.md");
  assert.ok(deployDoc.trim().length > 100, "deployment-verification.md should not be empty");
  assert.ok(deployDoc.includes("techiking.com"), "deployment-verification.md should reference techiking.com");

  const verifySitePath = path.join(ROOT, "scripts/verify-site.mjs");
  assert.ok(fs.existsSync(verifySitePath), "scripts/verify-site.mjs must exist");
  execFileSync(process.execPath, ["--check", verifySitePath], { stdio: "pipe" });

  const verifyLivePath = path.join(ROOT, "scripts/verify-live.sh");
  assert.ok(fs.existsSync(verifyLivePath), "scripts/verify-live.sh must exist");
  fs.accessSync(verifyLivePath, fs.constants.X_OK);
  execFileSync("bash", ["-n", verifyLivePath], { stdio: "pipe" });

  const wrangler = JSON.parse(readRepoFile("wrangler.jsonc"));
  assert.equal(wrangler.name, "techiking");
  assert.equal(wrangler.pages_build_output_dir, "./out");

  const pkg = JSON.parse(readRepoFile("package.json"));
  for (const scriptName of ["typecheck", "lint", "build", "verify:out"]) {
    assert.ok(
      typeof pkg.scripts?.[scriptName] === "string" && pkg.scripts[scriptName].length > 0,
      `package.json missing script: ${scriptName}`,
    );
  }

  const workflow = readRepoFile(".github/workflows/deploy-cloudflare.yml");
  for (const expected of [
    "--project-name=techiking",
    "pages deploy out",
    "typecheck",
    "lint",
    "build",
    "verify:out",
  ]) {
    assert.ok(
      workflow.includes(expected),
      `deploy-cloudflare.yml missing expected step/flag: ${expected}`,
    );
  }
});

test("R2 + R3: static export out/ contains required routes, SEO artifacts, and valid internal links/fragments", () => {
  const outDir = path.join(ROOT, "out");
  assert.ok(fs.existsSync(outDir), "out/ directory must exist");

  const requiredFiles = [
    "index.html",
    "404.html",
    "services/index.html",
    "services/devops-implementation/index.html",
    "industries/index.html",
    "work/index.html",
    "about/index.html",
    "resources/index.html",
    "contact/index.html",
    "privacy/index.html",
    "terms/index.html",
    "sitemap.xml",
    "robots.txt",
    "icon.svg",
  ];
  for (const rel of requiredFiles) {
    assert.ok(fs.existsSync(path.join(outDir, rel)), `Missing out/ artifact: ${rel}`);
  }

  const sitemap = fs.readFileSync(path.join(outDir, "sitemap.xml"), "utf8");
  for (const urlPath of ["/", "/services/", "/industries/", "/work/", "/about/", "/resources/", "/contact/", "/privacy/", "/terms/"]) {
    const expectedUrl = `https://techiking.com${urlPath}`;
    assert.ok(
      sitemap.includes(`<loc>${expectedUrl}</loc>`),
      `sitemap.xml missing trailing-slash URL: ${expectedUrl}`,
    );
  }

  const robots = fs.readFileSync(path.join(outDir, "robots.txt"), "utf8");
  assert.match(robots, /sitemap\.xml/i, "robots.txt must reference sitemap.xml");

  const subpages = [
    "services/index.html",
    "industries/index.html",
    "work/index.html",
    "about/index.html",
    "privacy/index.html",
    "404.html",
  ];
  for (const rel of subpages) {
    const html = fs.readFileSync(path.join(outDir, rel), "utf8");
    const bareHashes = html.match(/href=(["'])#[^"']*\1/gi) ?? [];
    assert.equal(
      bareHashes.length,
      0,
      `Subpage ${rel} contains bare hash anchors: ${bareHashes.join(", ")}`,
    );
  }

  const allHtml = walkHtmlFiles(outDir);
  assert.ok(allHtml.length >= requiredFiles.filter((f) => f.endsWith(".html")).length);

  const htmlCache = new Map();
  const readHtmlCached = (filePath) => {
    if (!htmlCache.has(filePath)) {
      htmlCache.set(filePath, fs.readFileSync(filePath, "utf8"));
    }
    return htmlCache.get(filePath);
  };

  const attrPattern = /\b(?:href|src)=(["'])(\/[^"']*)\1/g;

  for (const htmlFile of allHtml) {
    const relHtml = path.relative(outDir, htmlFile);
    const html = readHtmlCached(htmlFile);

    assert.match(html, /<title>[^<]+<\/title>/i, `${relHtml} missing non-empty <title>`);
    assert.match(
      html,
      /<meta[^>]+name=(["'])description\1[^>]+content=(["'])[^"']+\2/i,
      `${relHtml} missing meta description`,
    );

    for (const match of html.matchAll(attrPattern)) {
      const rawUrl = match[2];
      if (rawUrl.startsWith("//")) {
        continue;
      }

      const [withoutHash, fragment = ""] = rawUrl.split("#");
      const [pathname] = withoutHash.split("?");
      const resolved = resolveOutTarget(outDir, pathname || "/");
      assert.ok(resolved, `Broken internal target "${rawUrl}" referenced from ${relHtml}`);

      if (fragment.length > 0 && resolved.endsWith(".html")) {
        const targetHtml = readHtmlCached(resolved);
        const idPattern = new RegExp(`\\bid=(["'])${escapeRegExp(fragment)}\\1`);
        assert.match(
          targetHtml,
          idPattern,
          `Missing fragment "#${fragment}" in ${path.relative(outDir, resolved)} (linked from ${relHtml})`,
        );
      }
    }
  }
});

test("R2: ContactForm guards double-submit, supports NEXT_PUBLIC_CONTACT_ENDPOINT, and provides copyable/mailto fallback", () => {
  const site = readRepoFile("src/lib/site.ts");
  assert.ok(
    site.includes("hello@techiking.com"),
    "src/lib/site.ts must define hello@techiking.com",
  );

  const contactForm = readRepoFile("src/components/contact-form.tsx");
  assert.match(contactForm, /status === "sending"/, "contact-form.tsx must track sending state");
  assert.match(
    contactForm,
    /disabled=\{status === "sending"\}/,
    "contact-form.tsx must disable submission while sending",
  );
  assert.ok(
    contactForm.includes("NEXT_PUBLIC_CONTACT_ENDPOINT"),
    "contact-form.tsx must support NEXT_PUBLIC_CONTACT_ENDPOINT",
  );
  assert.match(
    contactForm,
    /mailto:hello@techiking\.com/,
    "contact-form.tsx must provide mailto:hello@techiking.com fallback",
  );
  assert.match(
    contactForm,
    /Copy Inquiry Brief|clipboard\.writeText/i,
    "contact-form.tsx must provide a copyable inquiry brief fallback",
  );
  assert.match(
    contactForm,
    /error|!response\.ok/i,
    "contact-form.tsx must handle endpoint error responses",
  );
});

test("R3: scripts/verify-site.mjs exits 0 on built static export", () => {
  const output = execFileSync(process.execPath, [path.join(ROOT, "scripts/verify-site.mjs")], {
    cwd: ROOT,
    encoding: "utf8",
    stdio: "pipe",
  });
  assert.ok(typeof output === "string");
});
