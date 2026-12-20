#!/usr/bin/env python3
"""
Serper.dev (Google Search JSON API) and Hunter.io (Domain Search + Email Verifier) adapters.
Zero extra dependencies (Python 3 stdlib only). Gracefully skips when API keys are unset.
"""

from __future__ import annotations

import json
import os
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from urllib.parse import urlsplit

BAD_EMAIL_PREFIXES = (
    "noreply", "no-reply", "donotreply", "privacy", "abuse", "dmca", "legal",
    "security@", "conduct", "coc@", "press@", "media@", "careers@", "jobs@",
    "hr@", "support@", "help@", "billing@",
)
SKIP_DOMAINS = {
    "google.com", "linkedin.com", "github.com", "youtube.com", "facebook.com",
    "twitter.com", "x.com", "reddit.com", "wikipedia.org", "medium.com",
    "clutch.co", "g2.com", "crunchbase.com", "indeed.com", "glassdoor.com",
    "amazon.com", "microsoft.com", "aws.amazon.com", "gartner.com",
    "cncf.io", "linuxfoundation.org", "apache.org", "forbes.com",
    "techcrunch.com", "dev.to", "hashnode.com", "infoq.com", "zdnet.com",
    "blumira.com", "reversinglabs.com", "securityscorecard.io", "mend.io",
}


def _normalize_domain(url: str) -> str:
    parsed = urlsplit(url if "://" in url else f"https://{url}")
    host = (parsed.hostname or "").casefold()
    return host.removeprefix("www.")


def serper_search_domains(
    query: str,
    api_key: str | None = None,
    limit: int = 10,
) -> list[dict[str, str]]:
    """Return deduplicated organic results with root official domain URLs."""
    key = (api_key if api_key is not None else os.environ.get("SERPER_API_KEY", "")).strip()
    if not key:
        raise RuntimeError("SERPER_API_KEY is not set in tools/zoho-omniroute/.env")

    payload = json.dumps({"q": query, "num": min(max(limit * 2, 10), 20)}).encode("utf-8")
    req = urllib.request.Request(
        "https://google.serper.dev/search",
        data=payload,
        headers={"X-API-KEY": key, "Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")[:300]
        raise RuntimeError(f"Serper HTTP {exc.code}: {body}") from exc

    results: list[dict[str, str]] = []
    seen: set[str] = set()
    for item in data.get("organic") or []:
        link = (item.get("link") or "").strip()
        dom = _normalize_domain(link)
        if not dom or "." not in dom or any(dom == s or dom.endswith("." + s) for s in SKIP_DOMAINS):
            continue
        if dom in seen:
            continue
        seen.add(dom)
        results.append({
            "domain": dom,
            "url": f"https://{dom}",
            "match_url": link,
            "title": (item.get("title") or "").strip(),
            "snippet": (item.get("snippet") or "").strip(),
        })
        if len(results) >= limit:
            break
    return results


def hunter_domain_search(
    domain: str,
    api_key: str | None = None,
    limit: int = 10,
) -> list[dict[str, object]]:
    """Query Hunter.io domain-search and return prioritized commercial/partner contacts."""
    key = (api_key if api_key is not None else os.environ.get("HUNTER_API_KEY", "")).strip()
    if not key:
        raise RuntimeError("HUNTER_API_KEY is not set in tools/zoho-omniroute/.env")

    clean_dom = _normalize_domain(domain)
    params = urllib.parse.urlencode({"domain": clean_dom, "api_key": key, "limit": str(limit)})
    req = urllib.request.Request(
        f"https://api.hunter.io/v2/domain-search?{params}",
        headers={"Accept": "application/json"},
        method="GET",
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")[:300]
        raise RuntimeError(f"Hunter domain-search HTTP {exc.code}: {body}") from exc

    raw_emails = (data.get("data") or {}).get("emails") or []
    contacts: list[dict[str, object]] = []
    for entry in raw_emails:
        addr = (entry.get("value") or "").strip().lower()
        if not addr or any(addr.startswith(p) for p in BAD_EMAIL_PREFIXES):
            continue
        position = (entry.get("position") or "").strip()
        priority = 1 if any(
            k in (addr + " " + position).lower()
            for k in ("partner", "alliance", "channel", "msp", "sales", "bd", "business dev", "founder", "cto", "vp ")
        ) else 2
        contacts.append({
            "email": addr,
            "first_name": (entry.get("first_name") or "").strip(),
            "last_name": (entry.get("last_name") or "").strip(),
            "position": position,
            "linkedin": (entry.get("linkedin") or "").strip(),
            "confidence": int(entry.get("confidence") or 0),
            "priority": priority,
        })
    contacts.sort(key=lambda c: (int(c["priority"]), -int(c["confidence"])))
    return contacts


def hunter_verify_email(email_addr: str, api_key: str | None = None) -> dict[str, object]:
    """Verify an email address via Hunter.io before SMTP send."""
    key = (api_key if api_key is not None else os.environ.get("HUNTER_API_KEY", "")).strip()
    if not key:
        raise RuntimeError("HUNTER_API_KEY is not set in tools/zoho-omniroute/.env")

    params = urllib.parse.urlencode({"email": email_addr.strip(), "api_key": key})
    req = urllib.request.Request(
        f"https://api.hunter.io/v2/email-verifier?{params}",
        headers={"Accept": "application/json"},
        method="GET",
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")[:300]
        raise RuntimeError(f"Hunter verify HTTP {exc.code}: {body}") from exc

    info = data.get("data") or {}
    status = str(info.get("status") or "unknown")
    return {
        "email": email_addr.strip().lower(),
        "status": status,
        "result": str(info.get("result") or ""),
        "score": int(info.get("score") or 0),
        "safe_to_send": status in {"valid", "accept_all"} and int(info.get("score") or 0) >= 60,
    }


def _load_local_env() -> None:
    env_path = Path(__file__).resolve().parents[2] / ".env"
    if not env_path.exists():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


if __name__ == "__main__":
    import sys

    _load_local_env()
    if len(sys.argv) < 3:
        print("Usage: serper_hunter.py <search|domain|verify> <query_or_domain_or_email>")
        raise SystemExit(2)
    cmd, arg = sys.argv[1], sys.argv[2]
    if cmd == "search":
        print(json.dumps(serper_search_domains(arg), indent=2))
    elif cmd == "domain":
        print(json.dumps(hunter_domain_search(arg), indent=2))
    elif cmd == "verify":
        print(json.dumps(hunter_verify_email(arg), indent=2))
    else:
        raise SystemExit(f"Unknown command: {cmd}")
