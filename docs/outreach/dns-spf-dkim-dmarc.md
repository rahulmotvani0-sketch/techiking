# Email Authentication & Cloudflare DNS Setup (`techiking.com`)

This guide configures **MX, SPF, DKIM, and DMARC** for `hello@techiking.com` on Cloudflare DNS so cold outreach and transactional emails land in primary inboxes and pass strict authentication checks.

---

## 1. Current Live Cloudflare DNS Baseline (Observed 2026-12-15)

Live `dig` checks against `techiking.com` established the following baseline:

| Record | Observed Live State | Action Required |
|---|---|---|
| **NS** | `milan.ns.cloudflare.com.`, `tori.ns.cloudflare.com.` | Managed in Cloudflare DNS (keep as-is) |
| **TXT (Zoho Verification)** | `"zoho-verification=zb86286918.zmverify.zoho.in"` | **MUST PRESERVE — DO NOT DELETE OR OVERWRITE.** Indicates Zoho Mail India (`zoho.in`) domain verification was initiated. |
| **MX** | **Missing** | Add Zoho Mail India MX records (or alternative provider below) |
| **SPF (`v=spf1`)** | **Missing** | Add single consolidated SPF TXT record on `@` |
| **DKIM (`*._domainkey`)** | **Missing** | Generate 2048-bit key in Zoho Mail Admin Console and add TXT record |
| **DMARC (`_dmarc`)** | **Missing** | Add staged `_dmarc.techiking.com` TXT record |

> **CRITICAL WARNING:** When adding the SPF TXT record on root (`@`), **create a new TXT record**—do **not** edit or delete `"zoho-verification=zb86286918.zmverify.zoho.in"`. Multiple distinct TXT records can coexist on `@`, whereas only **one** `v=spf1` TXT record is allowed.

---

## 2. Primary Path: Zoho Mail India (`zoho.in`)

Because `techiking.com` already carries `zoho-verification=zb86286918.zmverify.zoho.in`, **Zoho Mail India (`zoho.in`)** is the primary mailbox configuration.

### 2.1 Cloudflare DNS Records to Add (Zoho Mail India)

In Cloudflare Dashboard → `techiking.com` → **DNS → Records**, add the following records with **Proxy status = `DNS only`** (gray cloud — MX/TXT/DKIM/DMARC records cannot be proxied):

| Type | Name | Content | Priority | TTL | Proxy Status |
|---|---|---|---|---|---|
| `TXT` | `@` | `zoho-verification=zb86286918.zmverify.zoho.in` *(existing — preserve)* | — | Auto | DNS only |
| `MX` | `@` | `mx.zoho.in` | `10` | Auto | DNS only |
| `MX` | `@` | `mx2.zoho.in` | `20` | Auto | DNS only |
| `MX` | `@` | `mx3.zoho.in` | `50` | Auto | DNS only |
| `TXT` | `@` | `v=spf1 include:zoho.in ~all` | — | Auto | DNS only |
| `TXT` | `zmail._domainkey` | `v=DKIM1; k=rsa; p=<2048_BIT_PUBLIC_KEY_FROM_ZOHO_ADMIN>` | — | Auto | DNS only |
| `TXT` | `_dmarc` | `v=DMARC1; p=none; rua=mailto:dmarc@techiking.com; fo=1; adkim=r; aspf=r` | — | Auto | DNS only |

### 2.2 Zoho Mail India Setup Notes
1. **DKIM Selector & Key (`zmail._domainkey`):**
   - Sign in to **Zoho Mail Admin Console** (`mailadmin.zoho.in`) → **Domains** → `techiking.com` → **Email Authentication → DKIM**.
   - Click **Add Selector** (use `zmail` with **2048-bit** key length).
   - Copy the exact TXT host (`zmail._domainkey`) and `v=DKIM1; k=rsa; p=...` value into Cloudflare DNS, wait 2–5 minutes, and click **Verify** in Zoho Admin Console.
2. **Return-Path / Custom Bounce Domain (Optional, if using Zoho Campaigns / ZeptoMail):**
   - If you connect a bulk or transactional sender under Zoho (`zoho.in`), configure its **Custom Bounce / Return-Path** CNAME (e.g., `bounce.techiking.com` → target provided by Zoho) so SPF alignment passes for bounce addresses too.
3. **Provision `hello@techiking.com` & `dmarc@techiking.com`:**
   - Ensure `hello@techiking.com` is created as the primary user mailbox.
   - **Important:** Before setting `rua=mailto:dmarc@techiking.com`, create `dmarc@techiking.com` as an alias or mailbox in Zoho Mail India (or point `rua=mailto:hello@techiking.com`).

---

## 3. Alternative Provider Templates (If Migrating Away from Zoho Mail India)

Only use **one** primary MX + SPF provider on root `@`. Remove Zoho MX/include records only if intentionally switching away from Zoho Mail India.

### 3.1 Google Workspace
| Type | Name | Content | Priority | TTL | Proxy Status |
|---|---|---|---|---|---|
| `MX` | `@` | `smtp.google.com` | `1` | Auto | DNS only |
| `TXT` | `@` | `v=spf1 include:_spf.google.com ~all` | — | Auto | DNS only |
| `TXT` | `google._domainkey` | `v=DKIM1; k=rsa; p=<2048_BIT_KEY_FROM_GOOGLE_ADMIN>` | — | Auto | DNS only |

*(Legacy Google Workspace accounts using 5 MX records may still use `aspmx.l.google.com` priority 1, `alt1/alt2` priority 5, `alt3/alt4` priority 10.)*

### 3.2 Microsoft 365
| Type | Name | Content | Priority | TTL | Proxy Status |
|---|---|---|---|---|---|
| `MX` | `@` | `<tenant-mx-prefix>.mail.protection.outlook.com` | `0` | Auto | DNS only |
| `TXT` | `@` | `v=spf1 include:spf.protection.outlook.com ~all` | — | Auto | DNS only |
| `CNAME` | `selector1._domainkey` | `selector1-<domain-guid>._domainkey.<initial-domain>.onmicrosoft.com` | — | Auto | DNS only |
| `CNAME` | `selector2._domainkey` | `selector2-<domain-guid>._domainkey.<initial-domain>.onmicrosoft.com` | — | Auto | DNS only |

### 3.3 Isolated Cold-Outreach / Transactional Subdomain (`mail.techiking.com`)
To protect the corporate reputation of root `techiking.com` while running higher-volume outbound sequences or transactional form emails (e.g., via Resend or dedicated SMTP), isolate sending onto `mail.techiking.com`:

| Type | Name | Content | Priority | TTL | Proxy Status |
|---|---|---|---|---|---|
| `MX` | `mail` | `<provider-inbound-or-bounce-mx>` (e.g., `feedback-smtp.us-east-1.amazonses.com` for Resend) | `10` | Auto | DNS only |
| `TXT` | `mail` | `v=spf1 include:<provider-spf> ~all` (e.g., `include:amazonses.com`) | — | Auto | DNS only |
| `TXT` | `<selector>._domainkey.mail` | `v=DKIM1; k=rsa; p=<PROVIDER_DKIM_KEY>` | — | Auto | DNS only |
| `TXT` | `_dmarc.mail` | `v=DMARC1; p=none; rua=mailto:dmarc@techiking.com; fo=1; adkim=r; aspf=r` | — | Auto | DNS only |

*(Replace `<provider-spf>`, `<selector>`, and MX target with the exact DNS records generated in your Resend / SMTP provider dashboard.)*

---

## 4. SPF 10-DNS-Lookup Rule & Single-Record Consolidation

RFC 7208 enforces two strict SPF rules:
1. **Only ONE `v=spf1` TXT record** may exist per hostname (`@`). Two separate `v=spf1` TXT records on `@` cause a `PermError` and fail SPF checks.
2. **Maximum 10 DNS-querying mechanisms** (`include`, `a`, `mx`, `ptr`, `exists`, `redirect`) evaluated per SPF check. Exceeding 10 causes a `PermError`.

### Single-Record Consolidation Example
If `techiking.com` sends via **Zoho Mail India** (`include:zoho.in`) AND an additional authorized sender (for example, `include:spf.example-mailer.com`), merge them into **one** TXT record on `@`:

```text
Type: TXT
Name: @
Content: v=spf1 include:zoho.in include:spf.example-mailer.com ~all
```

> **Lookup check:** `include:zoho.in` counts as 1 top-level lookup plus its nested includes. Always verify total nested lookups stay **<= 10** before adding a second `include:` mechanism, or offload secondary senders to `mail.techiking.com` (Section 3.3).

---

## 5. Staged DMARC Rollout (`_dmarc.techiking.com`)

Do not jump straight to `p=reject` on day one—validate legitimate mail alignment first.

> **Prerequisite:** Confirm `dmarc@techiking.com` exists as a mailbox or alias in Zoho Mail India (or replace `rua=mailto:dmarc@techiking.com` with `rua=mailto:hello@techiking.com`) so aggregate XML reports are delivered.

### Stage 1 — Monitoring (Weeks 1–2)
Collect aggregate (`rua`) reports and confirm 100% SPF/DKIM alignment for `hello@techiking.com`:
```text
Type: TXT
Name: _dmarc
Content: v=DMARC1; p=none; rua=mailto:dmarc@techiking.com; fo=1; adkim=r; aspf=r
```

### Stage 2 — Quarantine Ramp (Weeks 3–5)
Once Stage 1 reports show zero legitimate senders failing alignment, move unauthenticated mail to spam/quarantine starting at `pct=25`, then raise to `pct=100`:
```text
# Week 3 (25% enforcement)
v=DMARC1; p=quarantine; pct=25; rua=mailto:dmarc@techiking.com; fo=1; adkim=r; aspf=r

# Week 4–5 (100% enforcement)
v=DMARC1; p=quarantine; pct=100; rua=mailto:dmarc@techiking.com; fo=1; adkim=r; aspf=r
```

### Stage 3 — Reject & Strict Alignment (Week 6+)
Block spoofed emails pretending to come from `techiking.com`:
```text
v=DMARC1; p=reject; pct=100; rua=mailto:dmarc@techiking.com; fo=1; adkim=s; aspf=s
```
*(Use `adkim=r; aspf=r` instead of `s` if any authorized subdomain or third-party tool sends with relaxed domain alignment.)*

---

## 6. DNS Verification Commands (`dig`)

Run these read-only checks after updating Cloudflare DNS (or run `bash scripts/verify-live.sh zmail`):

```bash
# 1. Confirm Cloudflare nameservers
dig +short NS techiking.com

# 2. Confirm Zoho MX records
dig +short MX techiking.com

# 3. Confirm Zoho verification TXT was preserved AND single SPF record exists
dig +short TXT techiking.com

# 4. Confirm DKIM TXT record (replace 'zmail' if you chose another selector)
dig +short TXT zmail._domainkey.techiking.com

# 5. Confirm DMARC record
dig +short TXT _dmarc.techiking.com
```

Expected output for primary Zoho Mail India setup:
- `MX`: `10 mx.zoho.in.`, `20 mx2.zoho.in.`, `50 mx3.zoho.in.`
- `TXT`: `"zoho-verification=zb86286918.zmverify.zoho.in"` and `"v=spf1 include:zoho.in ~all"`
- `zmail._domainkey` `TXT`: `"v=DKIM1; k=rsa; p=..."`
- `_dmarc` `TXT`: `"v=DMARC1; p=none; rua=mailto:dmarc@techiking.com; fo=1; adkim=r; aspf=r"`
