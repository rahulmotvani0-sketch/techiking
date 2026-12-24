FROM python:3.12.8-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1

WORKDIR /app

# Create dedicated non-root user
RUN groupadd --gid 10001 techiking && \
    useradd --uid 10001 --gid 10001 --create-home --shell /usr/sbin/nologin techiking

# Only third-party runtime dependency needed for multi-tab .xlsx export
RUN pip install --no-cache-dir openpyxl==3.1.5

COPY --chown=techiking:techiking . /app/tools/zoho-omniroute/

USER techiking

WORKDIR /app/tools/zoho-omniroute
EXPOSE 8787

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD python3 -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8787/healthz', timeout=3)" || exit 1

CMD ["python3", "web_ui.py"]
