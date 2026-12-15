# Deployment & Live Verification Runbook (`techiking.com`)

This runbook documents the current production gap observed on `techiking.com` / `techiking.pages.dev` and gives the step-by-step operator checklist to deploy the static Next.js export (`out/`) to **Cloudflare Pages** and verify DNS + HTTPS + email authentication.

---

## 1. Current Production Gap (Audit Baseline: 2026-12-15)

| Check | Observed State | Root Cause |
|---|---|---|
| `https://techiking.com` | `HTTP/2 526` (Invalid SSL certificate) | Custom domain `techiking.com` is proxied through Cloudflare to an origin with an invalid/unmatched SSL certificate and is **not yet bound** as a Custom Domain on Cloudflare Pages (`techiking`). |
| `https://techiking.pages.dev` | `HTTP/2 502` | Cloudflare Pages project `techiking` has **no active deployment** yet. |
| GitHub Actions (`deploy-cloudflare.yml`) | Failed on `wrangler pages deploy out --project-name=techiking --branch=main` | Repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are **missing** in `rahulmotvani0-sketch/techiking`. |
| Local `wrangler whoami` / env | Unauthenticated; `CLOUDFLARE_API_TOKEN` & `CLOUDFLARE_ACCOUNT_ID` unset | Must be configured by the repository owner / Cloudflare account admin. |
| Email DNS (`techiking.com`) | Zoho verification TXT present (`zoho-verification=zb86286918.zmverify.zoho.in`); MX/SPF/DKIM/DMARC missing | See `docs/outreach/dns-spf-dkim-dmarc.md` to complete Zoho Mail India DNS setup. |

---

## 2. Step-by-Step Operator Checklist

### Step 1 — Create a Scoped Cloudflare API Token & Copy Account ID
1. Log in to the **Cloudflare Dashboard** (`https://dash.cloudflare.com`).
2. Copy your **Account ID** from the right sidebar of the `techiking.com` Overview page (or **Account Home → Workers & Pages**).
3. Go to **My Profile → API Tokens → Create Token → Create Custom Token** with these minimum permissions:
   - **Account → Cloudflare Pages → Edit**
   - **Zone → DNS → Edit** (for `techiking.com`, or **Read** if managing DNS manually)
   - **Zone → Zone Settings → Read** (optional, for SSL mode inspection)
   - Scope **Account Resources** to your account and **Zone Resources** to `techiking.com`.
4. Copy the generated token (shown once).

### Step 2 — Add GitHub Repository Secrets (`rahulmotvani0-sketch/techiking`)
Either use the GitHub CLI (`gh`):
```bash
gh secret set CLOUDFLARE_API_TOKEN --repo rahulmotvani0-sketch/techiking
gh secret set CLOUDFLARE_ACCOUNT_ID --repo rahulmotvani0-sketch/techiking
```
Or add them in the GitHub UI:
- `https://github.com/rahulmotvani0-sketch/techiking/settings/secrets/actions` → **New repository secret**:
  - `CLOUDFLARE_API_TOKEN`
  - `CLOUDFLARE_ACCOUNT_ID`

### Step 3 — Verify Local Build & Static Output Before Deploying
Run the canonical build and verification gate locally:
```bash
npm ci
npm run typecheck
npm run lint
npm run build
node scripts/verify-site.mjs
```
All four commands must exit `0` and confirm `out/` contains `index.html`, `404.html`, `services/index.html`, `security/index.html`, `about/index.html`, `privacy/index.html`, `sitemap.xml`, `robots.txt`, and `icon.svg`.

### Step 4 — Deploy the `techiking` Cloudflare Pages Project
Trigger the **Deploy to Cloudflare Pages** workflow in GitHub Actions (push to `main` or `Actions → Deploy to Cloudflare Pages → Run workflow`), **or** deploy once from a local authenticated shell:
```bash
export CLOUDFLARE_API_TOKEN="<your-token>"
export CLOUDFLARE_ACCOUNT_ID="<your-account-id>"
npx wrangler pages deploy out --project-name=techiking --branch=main
```
*(If the `techiking` Pages project does not exist yet in your Cloudflare account, `wrangler pages deploy` will prompt or create it—or create an empty Direct Upload project named `techiking` in **Workers & Pages → Create → Pages** first so CI succeeds non-interactively.)*

Verify `https://techiking.pages.dev/` now returns **`HTTP/2 200`** instead of `502`.

### Step 5 — Bind `techiking.com` and `www.techiking.com` Custom Domains (Fixes `HTTP/2 526`)
1. In Cloudflare Dashboard → **Workers & Pages → `techiking` → Custom domains → Set up a custom domain**.
2. Add `techiking.com` and confirm Cloudflare updates/creates the proxied CNAME pointing to `techiking.pages.dev` (removing any stale root `A`/`AAAA` records pointing to an old origin that caused `HTTP/2 526`).
3. Add `www.techiking.com` as a second custom domain (or configure a Bulk/Page Redirect from `www.techiking.com/*` → `https://techiking.com/$1`).
4. Wait for SSL certificate status under **Custom domains** to show **Active**.

### Step 6 — Enforce Cloudflare SSL/TLS `Full (strict)`
1. In Cloudflare Dashboard → `techiking.com` → **SSL/TLS → Overview**:
   - Set encryption mode to **Full (strict)** (never `Flexible` and never leave mismatched origin certificates).
2. Under **SSL/TLS → Edge Certificates**:
   - Enable **Always Use HTTPS**.
   - Enable **Automatic HTTPS Rewrites**.

### Step 7 — Apply Email Authentication DNS Records
Follow `docs/outreach/dns-spf-dkim-dmarc.md` to add Zoho Mail India MX, SPF, DKIM, and Stage 1 DMARC records in Cloudflare DNS—making sure `"zoho-verification=zb86286918.zmverify.zoho.in"` is **preserved**.

### Step 8 — Run the Live Verification Script
Execute the read-only live verification suite against DNS and production HTTPS endpoints:
```bash
bash scripts/verify-live.sh zmail
```
*(Pass your actual DKIM selector if different from `zmail`.)*

Expected passing checks:
- `NS`: `milan.ns.cloudflare.com.` and `tori.ns.cloudflare.com.`
- `MX`, `TXT` (`v=spf1` + preserved `zoho-verification=zb86286918.zmverify.zoho.in`), `zmail._domainkey` `TXT`, `_dmarc` `TXT` all resolve cleanly.
- `HTTP 200` on:
  - `https://techiking.com/`
  - `https://techiking.com/services/`
  - `https://techiking.com/security/`
  - `https://techiking.com/about/`
  - `https://techiking.com/privacy/`
  - `https://techiking.com/sitemap.xml`
  - `https://techiking.com/robots.txt`
  - `https://techiking.pages.dev/`
