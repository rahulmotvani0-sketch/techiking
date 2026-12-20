"""Bounded discovery providers with no persistence side effects."""

from __future__ import annotations

import hashlib
import html
import json
import os
import re
import urllib.parse
import urllib.request
from dataclasses import dataclass
from typing import Protocol
from urllib.parse import urlsplit

from .network_policy import UnsafeUrlError, validate_public_url
from .serper_hunter import hunter_domain_search, serper_search_domains

EMAIL_RE = re.compile(r"\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b")
BAD_EMAIL_PREFIXES = (
    "noreply", "no-reply", "donotreply", "privacy", "abuse", "dmca", "legal",
    "security@", "conduct", "coc@", "press@", "media@", "careers@", "jobs@",
    "hr@", "support@", "help@", "billing@",
)
SKIP_DOMAINS = {
    "duckduckgo.com", "google.com", "linkedin.com", "github.com", "youtube.com",
    "facebook.com", "twitter.com", "x.com", "reddit.com", "wikipedia.org",
    "medium.com", "clutch.co", "g2.com", "crunchbase.com", "indeed.com",
    "glassdoor.com", "amazon.com", "microsoft.com", "aws.amazon.com",
    "cncf.io", "linuxfoundation.org", "apache.org", "forbes.com",
    "techcrunch.com", "dev.to", "hashnode.com", "infoq.com", "zdnet.com",
    "blumira.com", "reversinglabs.com", "securityscorecard.io", "mend.io",
}


class CandidateSource(Protocol):
    """Provider that returns bounded official website candidates."""

    def discover(self, query: str, limit: int) -> list[str]: ...


class WebsiteFetcher(Protocol):
    """Provider that turns an official website into bounded evidence."""

    def fetch(self, base_url: str) -> "WebEvidence": ...


@dataclass(frozen=True, slots=True)
class WebEvidence:
    """Untrusted website evidence passed to the qualifier as data."""

    website_url: str
    text: str
    verified_email: str
    route_source_url: str
    content_hash: str


def canonical_domain(url: str) -> str:
    """Return a lowercase host identity without a leading www label."""

    candidate = url if "://" in url else f"https://{url}"
    return (urlsplit(candidate).hostname or "").casefold().rstrip(".").removeprefix("www.")


def strip_html(raw: str) -> str:
    """Remove active markup before handing evidence to the model."""

    text = re.sub(r"<script[\s\S]*?</script>", " ", raw, flags=re.IGNORECASE)
    text = re.sub(r"<style[\s\S]*?</style>", " ", text, flags=re.IGNORECASE)
    text = re.sub(r"<[^>]+>", " ", text)
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


class GithubCandidateSource:
    """Discover organization blogs from GitHub's public API."""

    def discover(self, query: str, limit: int) -> list[str]:
        """Return at most ``limit`` distinct HTTPS organization websites."""

        bounded_limit = max(0, min(limit, 20))
        if bounded_limit == 0:
            return []
        serper_key = os.environ.get("SERPER_API_KEY", "").strip()
        if serper_key:
            b2b_query = query.replace("type:org", "").strip()
            if "partner" not in b2b_query.lower():
                b2b_query = f"{b2b_query} managed services partner program -india"
            try:
                hits = serper_search_domains(b2b_query, api_key=serper_key, limit=bounded_limit)
                safe_urls: list[str] = []
                for hit in hits:
                    try:
                        safe_urls.append(validate_public_url(hit["url"], resolve_dns=True))
                    except UnsafeUrlError:
                        continue
                if safe_urls:
                    return safe_urls
            except Exception:  # noqa: BLE001
                pass
        encoded = urllib.parse.urlencode({"q": query, "per_page": str(min(bounded_limit * 2, 20))})
        search_url = validate_public_url(
            f"https://api.github.com/search/users?{encoded}", resolve_dns=True
        )
        request = urllib.request.Request(
            search_url,
            headers={"User-Agent": "techiking-prospect-research", "Accept": "application/vnd.github+json"},
        )
        with urllib.request.urlopen(request, timeout=15) as response:
            data = json.loads(response.read(500_000).decode("utf-8"))
        urls: list[str] = []
        seen: set[str] = set()
        for item in data.get("items") or []:
            if not isinstance(item, dict) or not item.get("url"):
                continue
            api_url = validate_public_url(str(item["url"]), resolve_dns=True)
            try:
                org_request = urllib.request.Request(
                    api_url,
                    headers={"User-Agent": "techiking-prospect-research", "Accept": "application/vnd.github+json"},
                )
                with urllib.request.urlopen(org_request, timeout=10) as response:
                    organization = json.loads(response.read(250_000).decode("utf-8"))
            except (OSError, ValueError, UnsafeUrlError):
                continue
            blog = str(organization.get("blog") or "").strip()
            if not blog:
                continue
            if not blog.startswith(("https://", "http://")):
                blog = f"https://{blog}"
            domain = canonical_domain(blog)
            if not domain or "." not in domain or any(domain == item or domain.endswith("." + item) for item in SKIP_DOMAINS):
                continue
            try:
                safe_blog = validate_public_url(f"https://{domain}", resolve_dns=True)
            except UnsafeUrlError:
                continue
            if domain not in seen:
                seen.add(domain)
                urls.append(safe_blog)
            if len(urls) >= bounded_limit:
                break
        return urls


class OfficialSiteFetcher:
    """Fetch bounded official pages and extract a published route."""

    def fetch(self, base_url: str) -> WebEvidence:
        """Fetch a small fixed set of pages with redirect validation."""

        safe_base = validate_public_url(base_url, resolve_dns=True)
        domain = canonical_domain(safe_base)
        combined: list[str] = []
        selected_email = ""
        selected_route = safe_base
        for suffix in ("", "/partners", "/partner-program", "/alliances", "/msp", "/channel", "/contact", "/contact-us", "/about"):
            target = f"{safe_base.rstrip('/')}{suffix}"
            try:
                raw = self._fetch_text(target)
            except (OSError, UnsafeUrlError, ValueError):
                continue
            if not raw:
                continue
            combined.append(strip_html(raw)[:2500])
            preferred: list[str] = []
            fallback: list[str] = []
            for address in EMAIL_RE.findall(raw):
                normalized = address.casefold()
                if any(normalized.startswith(prefix) for prefix in BAD_EMAIL_PREFIXES):
                    continue
                email_domain = normalized.rsplit("@", 1)[-1]
                if email_domain != domain and not email_domain.endswith("." + domain):
                    continue
                if any(marker in normalized for marker in ("partner", "alliance", "channel", "msp", "sales", "bd@", "business", "hello", "contact", "info")):
                    preferred.append(normalized)
                else:
                    fallback.append(normalized)
            if preferred and not selected_email:
                selected_email, selected_route = preferred[0], target
            elif fallback and not selected_email:
                selected_email, selected_route = fallback[0], target
            # Keep gathering partner-program evidence even after finding an email
            if selected_email and len(combined) >= 4:
                break
        if not selected_email:
            hunter_key = os.environ.get("HUNTER_API_KEY", "").strip()
            if hunter_key:
                try:
                    h_contacts = hunter_domain_search(domain, api_key=hunter_key, limit=5)
                    if h_contacts:
                        selected_email = str(h_contacts[0]["email"])
                        selected_route = f"https://hunter.io/search/{domain}"
                except Exception:  # noqa: BLE001
                    pass
        text = " ".join(part for part in combined if part)[:5000]
        return WebEvidence(
            website_url=safe_base,
            text=text,
            verified_email=selected_email,
            route_source_url=selected_route,
            content_hash=hashlib.sha256(text.encode("utf-8")).hexdigest(),
        )

    @staticmethod
    def _fetch_text(url: str) -> str:
        class SafeRedirectHandler(urllib.request.HTTPRedirectHandler):
            def redirect_request(self, req, fp, code, msg, headers, newurl):  # type: ignore[no-untyped-def]
                validate_public_url(newurl, resolve_dns=True)
                return super().redirect_request(req, fp, code, msg, headers, newurl)

        request = urllib.request.Request(
            validate_public_url(url, resolve_dns=True),
            headers={"User-Agent": "techiking-prospect-research", "Accept": "text/html,application/xhtml+xml"},
        )
        opener = urllib.request.build_opener(SafeRedirectHandler())
        with opener.open(request, timeout=12) as response:
            content_type = response.headers.get("Content-Type", "")
            if not any(kind in content_type for kind in ("text", "html", "json")):
                return ""
            return response.read(250_000).decode("utf-8", errors="replace")
