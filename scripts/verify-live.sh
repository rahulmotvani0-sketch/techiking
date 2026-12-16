#!/usr/bin/env bash
set -uo pipefail

DOMAIN="${DOMAIN:-techiking.com}"
PAGES_DOMAIN="${PAGES_DOMAIN:-techiking.pages.dev}"
DKIM_SELECTOR="${1:-zmail}"

PASS_COUNT=0
FAIL_COUNT=0
WARN_COUNT=0

pass() {
  echo "  [PASS] $1"
  PASS_COUNT=$((PASS_COUNT + 1))
}

fail() {
  echo "  [FAIL] $1"
  FAIL_COUNT=$((FAIL_COUNT + 1))
}

warn() {
  echo "  [WARN] $1"
  WARN_COUNT=$((WARN_COUNT + 1))
}

echo "=== Techiking Live DNS & HTTP Verification ==="
echo "Domain:        ${DOMAIN}"
echo "Pages Domain:  ${PAGES_DOMAIN}"
echo "DKIM Selector: ${DKIM_SELECTOR}"
echo ""

if ! command -v dig >/dev/null 2>&1; then
  echo "Error: 'dig' is required but not installed." >&2
  exit 2
fi

if ! command -v curl >/dev/null 2>&1; then
  echo "Error: 'curl' is required but not installed." >&2
  exit 2
fi

echo "--- 1. DNS Checks (dig) ---"

NS_OUT=$(dig +short NS "${DOMAIN}" | tr '\n' ' ' | sed 's/[[:space:]]*$//')
echo "NS (${DOMAIN}): ${NS_OUT:-<none>}"
if [[ "${NS_OUT}" == *"cloudflare.com"* ]]; then
  pass "Cloudflare nameservers detected"
else
  fail "Expected Cloudflare nameservers on ${DOMAIN}"
fi

A_OUT=$(dig +short A "${DOMAIN}" | tr '\n' ' ' | sed 's/[[:space:]]*$//')
AAAA_OUT=$(dig +short AAAA "${DOMAIN}" | tr '\n' ' ' | sed 's/[[:space:]]*$//')
echo "A (${DOMAIN}): ${A_OUT:-<none>}"
echo "AAAA (${DOMAIN}): ${AAAA_OUT:-<none>}"
if [[ -n "${A_OUT}" || -n "${AAAA_OUT}" ]]; then
  pass "Root A/AAAA record resolves"
else
  fail "No A or AAAA record resolved for ${DOMAIN}"
fi

MX_OUT=$(dig +short MX "${DOMAIN}" | tr '\n' '; ' | sed 's/;[[:space:]]*$//')
echo "MX (${DOMAIN}): ${MX_OUT:-<none>}"
if [[ -n "${MX_OUT}" ]]; then
  pass "MX records present"
else
  fail "Missing MX records for ${DOMAIN}"
fi

TXT_OUT=$(dig +short TXT "${DOMAIN}")
echo "TXT (${DOMAIN}):"
if [[ -n "${TXT_OUT}" ]]; then
  echo "${TXT_OUT}" | sed 's/^/    /'
else
  echo "    <none>"
fi

if echo "${TXT_OUT}" | grep -q "zoho-verification=zb86286918.zmverify.zoho.in"; then
  pass "Preserved Zoho verification TXT record"
else
  warn "Zoho verification TXT record (zb86286918.zmverify.zoho.in) not found"
fi

SPF_COUNT=$(echo "${TXT_OUT}" | grep -c "v=spf1" || true)
if [[ "${SPF_COUNT}" -eq 1 ]]; then
  pass "Single SPF (v=spf1) record present"
elif [[ "${SPF_COUNT}" -gt 1 ]]; then
  fail "Multiple SPF records found (${SPF_COUNT}); RFC 7208 allows only one"
else
  fail "Missing SPF (v=spf1) TXT record on ${DOMAIN}"
fi

DMARC_OUT=$(dig +short TXT "_dmarc.${DOMAIN}" | tr '\n' ' ' | sed 's/[[:space:]]*$//')
echo "DMARC (_dmarc.${DOMAIN}): ${DMARC_OUT:-<none>}"
if [[ "${DMARC_OUT}" == *"v=DMARC1"* ]]; then
  pass "DMARC record present"
else
  fail "Missing DMARC record on _dmarc.${DOMAIN}"
fi

DKIM_HOST="${DKIM_SELECTOR}._domainkey.${DOMAIN}"
DKIM_TXT=$(dig +short TXT "${DKIM_HOST}" | tr '\n' ' ' | sed 's/[[:space:]]*$//')
DKIM_CNAME=$(dig +short CNAME "${DKIM_HOST}" | tr '\n' ' ' | sed 's/[[:space:]]*$//')
echo "DKIM (${DKIM_HOST}): TXT=${DKIM_TXT:-<none>} CNAME=${DKIM_CNAME:-<none>}"
if [[ "${DKIM_TXT}" == *"v=DKIM1"* || -n "${DKIM_CNAME}" ]]; then
  pass "DKIM record found for selector '${DKIM_SELECTOR}'"
else
  fail "Missing DKIM record at ${DKIM_HOST}"
fi

echo ""
echo "--- 2. HTTPS Route Checks (curl -sI) ---"

URLS=(
  "https://${DOMAIN}/"
  "https://${DOMAIN}/services/"
  "https://${DOMAIN}/services/devsecops-services/"
  "https://${DOMAIN}/industries/"
  "https://${DOMAIN}/work/"
  "https://${DOMAIN}/about/"
  "https://${DOMAIN}/resources/"
  "https://${DOMAIN}/contact/"
  "https://${DOMAIN}/privacy/"
  "https://${DOMAIN}/terms/"
  "https://${DOMAIN}/sitemap.xml"
  "https://${DOMAIN}/robots.txt"
)

for url in "${URLS[@]}"; do
  status=$(curl -sI -o /dev/null -w "%{http_code}" --max-time 15 "${url}" || echo "000")
  echo "${url} -> HTTP ${status}"
  if [[ "${status}" == "200" ]]; then
    pass "${url} returned HTTP 200"
  else
    fail "${url} returned HTTP ${status} (expected 200)"
  fi
done

WWW_STATUS=$(curl -sI -o /dev/null -w "%{http_code}" --max-time 15 "https://www.${DOMAIN}/" || echo "000")
echo "https://www.${DOMAIN}/ -> HTTP ${WWW_STATUS}"
if [[ "${WWW_STATUS}" == "200" || "${WWW_STATUS}" == "301" || "${WWW_STATUS}" == "308" ]]; then
  pass "https://www.${DOMAIN}/ responded with HTTP ${WWW_STATUS}"
else
  warn "https://www.${DOMAIN}/ returned HTTP ${WWW_STATUS}"
fi

echo ""
echo "=== Summary: ${PASS_COUNT} passed, ${WARN_COUNT} warnings, ${FAIL_COUNT} failed ==="

if [[ "${FAIL_COUNT}" -gt 0 ]]; then
  exit 1
fi
exit 0
