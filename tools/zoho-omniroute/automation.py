#!/usr/bin/env python3
"""
Hourly Partnership Prospecting, Outreach & Master Tracker Automation for Techiking.

Uses:
- Public web search (DuckDuckGo HTML) + official company pages (no paid lead DBs)
- OmniRoute (http://localhost:20128/v1) for HQ/fit qualification & personalized copy
- Zoho Mail India SMTP (smtp.zoho.in:465) with authentic AL Technovations Brochure.pdf
- Local SQLite + CSV Master Tracker (tracker.db + master_tracker.csv)
"""

from __future__ import annotations

import argparse
import html
import json
import os
import re
import smtplib
import ssl
import sys
import time
import urllib.parse
import urllib.request
from email.message import EmailMessage
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from app.config import ConfigurationError, load_config  # noqa: E402
from app.discovery.network_policy import UnsafeUrlError, validate_public_url  # noqa: E402
from app.qualification.schemas import QualificationError, parse_qualification  # noqa: E402
import mail_assistant as ma  # noqa: E402
import tracker as tr  # noqa: E402
from app.discovery.query_matrix import pick_queries  # noqa: E402
from app.discovery.serper_hunter import hunter_domain_search, hunter_verify_email, serper_search_domains  # noqa: E402

REPO_ROOT = Path(__file__).resolve().parents[2]
BROCHURE_PATH = REPO_ROOT / "AL Technovations Brochure.pdf"

SEARCH_QUERIES = [
    "type:org kubernetes",
    "type:org devops",
    "type:org cloud native",
    "type:org terraform",
    "type:org devsecops",
]

EMAIL_RE = re.compile(r"\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b")
LINK_RE = re.compile(r'href=["\'](https?://[^"\']+)["\']', re.I)
SKIP_DOMAINS = {
    "duckduckgo.com", "google.com", "linkedin.com", "github.com", "youtube.com",
    "facebook.com", "twitter.com", "x.com", "reddit.com", "wikipedia.org",
    "medium.com", "clutch.co", "g2.com", "crunchbase.com", "indeed.com",
    "glassdoor.com", "amazon.com", "microsoft.com", "aws.amazon.com",
}
BAD_EMAIL_PREFIXES = (
    "noreply", "no-reply", "donotreply", "privacy", "abuse", "dmca", "legal",
    "security@", "conduct", "coc@", "press@", "media@", "careers@", "jobs@",
    "hr@", "support@", "help@", "billing@",
)


def fetch_url(url: str, timeout: int = 12) -> str:
    try:
        safe_url = validate_public_url(url, resolve_dns=True)
    except UnsafeUrlError as exc:
        raise RuntimeError(f"unsafe fetch target: {exc}") from exc
    class SafeRedirectHandler(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, req, fp, code, msg, headers, newurl):  # type: ignore[no-untyped-def]
            validate_public_url(newurl, resolve_dns=True)
            return super().redirect_request(req, fp, code, msg, headers, newurl)

    req = urllib.request.Request(
        safe_url,
        headers={
            "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124.0 Safari/537.36",
            "Accept": "text/html,application/xhtml+xml",
        },
    )
    opener = urllib.request.build_opener(SafeRedirectHandler())
    with opener.open(req, timeout=timeout) as resp:
        ctype = resp.headers.get("Content-Type", "")
        if "text" not in ctype and "html" not in ctype and "json" not in ctype:
            return ""
        return resp.read(250_000).decode("utf-8", errors="replace")


def strip_html(raw: str) -> str:
    text = re.sub(r"<script[\s\S]*?</script>", " ", raw, flags=re.I)
    text = re.sub(r"<style[\s\S]*?</style>", " ", text, flags=re.I)
    text = re.sub(r"<[^>]+>", " ", text)
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def search_public_candidates(query: str, limit: int = 8) -> list[str]:
    serper_key = os.environ.get("SERPER_API_KEY", "").strip()
    if serper_key:
        b2b_query = query.replace("type:org", "").strip()
        if "partner" not in b2b_query.lower():
            b2b_query = f"{b2b_query} managed services partner program -india"
        try:
            hits = serper_search_domains(b2b_query, api_key=serper_key, limit=limit)
            if hits:
                return [h["url"] for h in hits]
        except Exception:  # noqa: BLE001
            pass
    encoded = urllib.parse.urlencode({"q": query, "per_page": str(min(limit * 2, 20))})
    search_url = validate_public_url(f"https://api.github.com/search/users?{encoded}", resolve_dns=True)
    req = urllib.request.Request(
        search_url,
        headers={"User-Agent": "techiking-prospect-research", "Accept": "application/vnd.github+json"},
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    urls: list[str] = []
    seen_domains: set[str] = set()
    for item in data.get("items") or []:
        api_url = item.get("url")
        if not api_url:
            continue
        try:
            org_req = urllib.request.Request(
                api_url,
                headers={"User-Agent": "techiking-prospect-research", "Accept": "application/vnd.github+json"},
            )
            with urllib.request.urlopen(org_req, timeout=10) as org_resp:
                org = json.loads(org_resp.read().decode("utf-8"))
        except Exception:  # noqa: BLE001
            continue
        blog = (org.get("blog") or "").strip()
        if not blog:
            continue
        if not blog.startswith("http"):
            blog = f"https://{blog}"
        dom = tr.normalize_domain(blog)
        if not dom or "." not in dom or any(dom == s or dom.endswith("." + s) for s in SKIP_DOMAINS):
            continue
        if dom not in seen_domains:
            seen_domains.add(dom)
            urls.append(f"https://{dom}")
        if len(urls) >= limit:
            break
    return urls


def extract_official_route(base_url: str) -> tuple[str, str, str]:
    """Return (page_text, verified_email, route_source_url)."""
    domain = tr.normalize_domain(base_url)
    candidate_paths = ["", "/partners", "/partner-program", "/alliances", "/msp", "/channel", "/contact", "/contact-us", "/about"]
    combined_text = []
    for suffix in candidate_paths:
        target = f"{base_url.rstrip('/')}{suffix}"
        try:
            raw = fetch_url(target, timeout=10)
        except Exception:  # noqa: BLE001
            continue
        if not raw:
            continue
        plain = strip_html(raw)
        combined_text.append(plain[:2500])

        # Look for explicit emails on this official domain (or mailto:)
        emails = EMAIL_RE.findall(raw)
        preferred = []
        fallback = []
        for addr in emails:
            low = addr.lower()
            if any(low.startswith(p) for p in BAD_EMAIL_PREFIXES):
                continue
            if low.endswith(".png") or low.endswith(".jpg") or low.endswith(".svg"):
                continue
            email_dom = low.split("@", 1)[1]
            if email_dom == domain or email_dom.endswith("." + domain):
                if any(k in low for k in ("partner", "sales", "bd@", "business", "hello", "contact", "info")):
                    preferred.append(low)
                else:
                    fallback.append(low)
        if preferred:
            return " ".join(combined_text)[:5000], preferred[0], target
        if fallback:
            return " ".join(combined_text)[:5000], fallback[0], target
    hunter_key = os.environ.get("HUNTER_API_KEY", "").strip()
    if hunter_key:
        try:
            h_contacts = hunter_domain_search(domain, api_key=hunter_key, limit=5)
            if h_contacts:
                return " ".join(combined_text)[:5000], str(h_contacts[0]["email"]), f"https://hunter.io/search/{domain}"
        except Exception:  # noqa: BLE001
            pass
    return " ".join(combined_text)[:5000], "", base_url


def qualify_with_omniroute(cfg: dict[str, str], website: str, page_text: str, email_addr: str) -> dict:
    prompt = f"""Evaluate this company for a B2B engineering & DevOps/Cloud/Security/AI partnership with Techiking (https://techiking.com) and ALTechnovations (https://altechnovations.com).

Website: {website}
Official published email: {email_addr or "NONE"}
Website text excerpt:
{page_text[:3000]}

Rules:
1. Exclude South Asia-headquartered companies (India, Pakistan, Bangladesh, Sri Lanka, Nepal) unless global HQ is clearly outside South Asia.
2. Focus on Cloud/Kubernetes, DevOps/Platform Engineering, SRE/Observability, DevSecOps/AI Security, GPU/AI Infra, IaC, CI/CD, Compliance, MSPs, SaaS vendors, or Consultancies.
3. Return STRICT JSON only (no markdown fences):
{{
  "qualified": true/false,
  "company": "Company Name",
  "hq_region": "US / UK / EU / UAE / SG / AU / CA / South Asia / Unknown",
  "focus_area": "short 3-6 word category",
  "reason": "1 sentence reason",
  "subject": "short partnership email subject (<9 words)",
  "body": "concise personalized initial email (<120 words, mention Techiking + ALTechnovations brochure attached, offer 15-min call, include polite opt-out line)"
}}"""
    raw = ma.ask_omniroute(cfg, prompt)
    cleaned = raw.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```[a-zA-Z]*\s*|\s*```$", "", cleaned).strip()
    match = re.search(r"\{[\s\S]*\}", cleaned)
    if not match:
        raise RuntimeError(f"OmniRoute returned non-JSON qualification: {cleaned[:200]}")
    try:
        result = parse_qualification(match.group(0))
        return {
            "qualified": result.qualified,
            "company": result.company,
            "hq_region": result.hq_region,
            "focus_area": result.focus_area,
            "reason": result.reason,
            "subject": result.subject,
            "body": result.body,
        }
    except QualificationError as exc:
        raise RuntimeError(f"OmniRoute qualification failed validation: {exc}") from exc


def verify_brochure() -> bytes:
    if not BROCHURE_PATH.exists():
        raise RuntimeError(f"Missing required brochure: {BROCHURE_PATH}")
    data = BROCHURE_PATH.read_bytes()
    if len(data) < 10_000:
        raise RuntimeError(f"Brochure appears empty or corrupt ({len(data)} bytes)")
    return data


def send_with_brochure(cfg: dict[str, str], to_email: str, subject: str, body: str, brochure_bytes: bytes) -> None:
    if not cfg["zoho_password"]:
        raise RuntimeError("ZOHO_APP_PASSWORD is missing in tools/zoho-omniroute/.env")
    msg = EmailMessage()
    msg["From"] = f"Techiking <{cfg['zoho_email']}>"
    msg["To"] = to_email
    msg["Subject"] = subject
    msg.set_content(body)
    msg.add_attachment(
        brochure_bytes,
        maintype="application",
        subtype="pdf",
        filename=BROCHURE_PATH.name,
    )
    ctx = ssl.create_default_context()
    with smtplib.SMTP_SSL(cfg["smtp_host"], int(cfg["smtp_port"]), context=ctx) as server:
        server.login(cfg["zoho_email"], cfg["zoho_password"])
        server.send_message(msg)


def cmd_run(max_new: int, max_send: int, dry_run: bool) -> int:
    ma.load_dotenv()
    if not dry_run:
        try:
            config = load_config()
        except ConfigurationError as exc:
            print(f"[BLOCKED] Unsafe configuration: {exc}")
            return 2
        if not config.live_send_enabled or config.dry_run or not config.legacy_direct_send_allowed:
            print("[BLOCKED] Legacy direct sending is disabled; use the new approved worker path.")
            return 2
    cfg = ma.get_config()
    daily_lead_target = int(os.environ.get("DAILY_LEAD_TARGET", "10"))
    daily_send_limit = int(os.environ.get("DAILY_SEND_LIMIT", "15"))

    conn = tr.get_conn()
    try:
        paused = tr.get_flag(conn, "SEND_PAUSED", "0") == "1"
        pause_reason = tr.get_flag(conn, "PAUSE_REASON", "")

        try:
            brochure_bytes = verify_brochure()
            brochure_ok = True
        except Exception as exc:  # noqa: BLE001
            brochure_bytes = b""
            brochure_ok = False
            print(f"[BLOCKER] Brochure check failed: {exc}")

        qualified_today = tr.count_qualified_today(conn)
        sent_today = tr.count_sent_today(conn)
        new_added = 0
        sent_this_run = 0
        errors: list[str] = []

        # Continue prospecting up to max_new per run using rotating B2B query matrix
        query_offset = int(tr.get_flag(conn, "QUERY_OFFSET", "0"))
        active_queries = pick_queries(query_offset, count=3) if os.environ.get("SERPER_API_KEY", "").strip() else SEARCH_QUERIES
        if os.environ.get("SERPER_API_KEY", "").strip():
            tr.set_flag(conn, "QUERY_OFFSET", str((query_offset + 3) % 15))
        if qualified_today < daily_lead_target or new_added < max_new:
            for query in active_queries:
                if new_added >= max_new:
                    break
                try:
                    candidates = search_public_candidates(query, limit=6)
                except Exception as exc:  # noqa: BLE001
                    errors.append(f"Search error: {exc}")
                    continue

                for site_url in candidates:
                    if new_added >= max_new:
                        break
                    if tr.prospect_exists(conn, site_url):
                        continue
                    page_text, verified_email, route_url = extract_official_route(site_url)
                    if not page_text:
                        continue
                    if verified_email and tr.is_suppressed(conn, verified_email):
                        continue
                    if verified_email and tr.prospect_exists(conn, site_url, verified_email):
                        continue

                    try:
                        q = qualify_with_omniroute(cfg, site_url, page_text, verified_email)
                    except Exception as exc:  # noqa: BLE001
                        errors.append(f"Qualify error ({site_url}): {exc}")
                        continue

                    if not q.get("qualified"):
                        continue
                    hq = str(q.get("hq_region", "")).lower()
                    if "south asia" in hq or "india" in hq or "pakistan" in hq:
                        continue

                    company = str(q.get("company") or tr.normalize_domain(site_url))
                    focus_area = str(q.get("focus_area") or "Cloud / DevOps")
                    subject = str(q.get("subject") or f"Engineering partnership with {company}")
                    body = str(q.get("body") or "")
                    status = "QUALIFIED" if verified_email else "RESEARCH_NO_EMAIL"
                    next_action = "Initial outreach" if verified_email else "Verify official partner email"

                    conn.execute(
                        """
                        INSERT INTO prospects (
                            discovered_date, company, website, hq_region, focus_area,
                            contact_email, route_source_url, status, draft_subject,
                            draft_body, notes, next_action, updated_at
                        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (
                            tr.utc_today(),
                            company,
                            site_url,
                            str(q.get("hq_region", "Global")),
                            focus_area,
                            verified_email,
                            route_url,
                            status,
                            subject,
                            body,
                            str(q.get("reason", "")),
                            next_action,
                            tr.utc_now_iso(),
                        ),
                    )
                    conn.commit()
                    new_added += 1
                    qualified_today += 1

                    # Controlled one-at-a-time initial send
                    if (
                        verified_email
                        and not dry_run
                        and not paused
                        and brochure_ok
                        and sent_this_run < max_send
                        and sent_today < daily_send_limit
                    ):
                        # Pre-send Hunter.io verification when configured
                        hunter_key = os.environ.get("HUNTER_API_KEY", "").strip()
                        if hunter_key:
                            try:
                                ver = hunter_verify_email(verified_email, api_key=hunter_key)
                                if not ver["safe_to_send"]:
                                    conn.execute(
                                        "UPDATE prospects SET status = 'UNVERIFIED_EMAIL', notes = ?, updated_at = ? WHERE website = ?",
                                        (f"Hunter verify: {ver['status']} (score {ver['score']})", tr.utc_now_iso(), site_url),
                                    )
                                    conn.commit()
                                    continue
                            except Exception as exc:  # noqa: BLE001
                                errors.append(f"Hunter verify error ({verified_email}): {exc}")
                        try:
                            send_with_brochure(cfg, verified_email, subject, body, brochure_bytes)
                            now_iso = tr.utc_now_iso()
                            conn.execute(
                                "UPDATE prospects SET status = 'SENT_INITIAL', brochure_attached = 1, "
                                "sent_at = ?, next_action = 'Await reply (4-7d)', updated_at = ? "
                                "WHERE website = ?",
                                (now_iso, now_iso, site_url),
                            )
                            conn.commit()
                            sent_this_run += 1
                            sent_today += 1
                        except smtplib.SMTPResponseException as exc:
                            err_msg = f"SMTP {exc.smtp_code}: {exc.smtp_error}"
                            if exc.smtp_code in (550, 554) and ("5.7.233" in str(exc.smtp_error) or "restrict" in str(exc.smtp_error).lower()):
                                tr.set_flag(conn, "SEND_PAUSED", "1")
                                tr.set_flag(conn, "PAUSE_REASON", err_msg)
                                paused = True
                                pause_reason = err_msg
                            conn.execute(
                                "UPDATE prospects SET status = 'SEND_FAILED', notes = ?, updated_at = ? WHERE website = ?",
                                (err_msg, tr.utc_now_iso(), site_url),
                            )
                            conn.commit()
                            errors.append(err_msg)
                        except Exception as exc:  # noqa: BLE001
                            errors.append(f"Send error ({verified_email}): {exc}")

        total_rows = tr.sync_csv(conn)
        summary = (
            f"new_qualified={new_added}, qualified_today={qualified_today}/{daily_lead_target}, "
            f"sent_this_run={sent_this_run}, sent_today={sent_today}/{daily_send_limit}, "
            f"brochure_ok={brochure_ok}, send_paused={paused}, tracker_rows={total_rows}"
        )
        conn.execute(
            "INSERT INTO run_logs (ran_at, qualified_today, sent_this_run, summary) VALUES (?, ?, ?, ?)",
            (tr.utc_now_iso(), qualified_today, sent_this_run, summary),
        )
        conn.commit()

        print("=== Techiking Hourly Automation Run ===")
        print(summary)
        if paused:
            print(f"[PAUSED] {pause_reason}")
        if errors:
            for e in errors[:5]:
                print(f"[WARN] {e}")
        return 0
    finally:
        conn.close()


def cmd_status() -> int:
    conn = tr.get_conn()
    try:
        total = tr.sync_csv(conn)
        print(f"Tracker rows:      {total}")
        print(f"Qualified today:   {tr.count_qualified_today(conn)}")
        print(f"Sent today:        {tr.count_sent_today(conn)}")
        print(f"Send paused:       {tr.get_flag(conn, 'SEND_PAUSED', '0')}")
        reason = tr.get_flag(conn, "PAUSE_REASON", "")
        if reason:
            print(f"Pause reason:      {reason}")
        print(f"Brochure exists:   {BROCHURE_PATH.exists()} ({BROCHURE_PATH.name})")
        print(f"CSV tracker path:  {tr.CSV_PATH}")
        return 0
    finally:
        conn.close()


def main() -> int:
    parser = argparse.ArgumentParser(description="Techiking Hourly Prospecting & Outreach Automation")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_run = sub.add_parser("run", help="Execute one hourly iteration")
    p_run.add_argument("--max-new", type=int, default=4, help="Max new qualified leads per hourly run")
    p_run.add_argument("--max-send", type=int, default=3, help="Max initial emails sent per hourly run")
    p_run.add_argument("--dry-run", action="store_true", help="Discover & draft only without SMTP send")

    p_daemon = sub.add_parser("daemon", help="Run hourly in a local loop (no crontab needed)")
    p_daemon.add_argument("--interval", type=int, default=3600, help="Seconds between runs (default 3600)")
    p_daemon.add_argument("--max-new", type=int, default=4)
    p_daemon.add_argument("--max-send", type=int, default=3)
    p_daemon.add_argument("--dry-run", action="store_true")

    sub.add_parser("status", help="Show current daily tally and tracker status")
    sub.add_parser("resume", help="Clear SEND_PAUSED lock after admin revalidation")

    p_sup = sub.add_parser("suppress", help="Add email to suppression/opt-out list")
    p_sup.add_argument("--email", required=True)
    p_sup.add_argument("--reason", default="opt-out")

    args = parser.parse_args()
    if args.cmd == "run":
        return cmd_run(max_new=args.max_new, max_send=args.max_send, dry_run=args.dry_run)
    if args.cmd == "daemon":
        print(f"Starting Techiking local hourly loop (every {args.interval}s). Press Ctrl+C to stop.")
        while True:
            try:
                cmd_run(max_new=args.max_new, max_send=args.max_send, dry_run=args.dry_run)
            except KeyboardInterrupt:
                print("\nStopped.")
                return 0
            except Exception as exc:  # noqa: BLE001
                print(f"[ERROR] Run failed: {exc}", file=sys.stderr)
            try:
                time.sleep(args.interval)
            except KeyboardInterrupt:
                print("\nStopped.")
                return 0
    if args.cmd == "status":
        return cmd_status()
    if args.cmd == "resume":
        conn = tr.get_conn()
        tr.set_flag(conn, "SEND_PAUSED", "0")
        tr.set_flag(conn, "PAUSE_REASON", "")
        conn.close()
        print("SEND_PAUSED cleared.")
        return 0
    if args.cmd == "suppress":
        conn = tr.get_conn()
        tr.add_suppression(conn, args.email, args.reason)
        conn.close()
        print(f"Suppressed {args.email} ({args.reason}).")
        return 0
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
