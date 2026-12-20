#!/usr/bin/env python3
"""Run the durable normalized worker without enabling live sending."""

from __future__ import annotations

import argparse
import hashlib
import json
import sys
import uuid
from dataclasses import asdict
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

sys.path.insert(0, str(Path(__file__).resolve().parent))

from app.config import ConfigurationError, load_config  # noqa: E402
from app.db.connection import open_database  # noqa: E402
from app.db.migrations import apply_migrations  # noqa: E402
from app.db.repositories import OutreachRepository  # noqa: E402
from app.delivery.handler import OutboxDeliveryHandler  # noqa: E402
from app.delivery.smtp import ZohoSmtpTransport  # noqa: E402
from app.discovery.providers import GithubCandidateSource, OfficialSiteFetcher  # noqa: E402
from app.domain.models import PolicyContext  # noqa: E402
from app.inbox.classifier import OmniRouteInboxClassifier  # noqa: E402
from app.inbox.zoho import ZohoInboxSource  # noqa: E402
from app.jobs.worker import DurableWorker  # noqa: E402
from app.observability.events import stdout_event_sink  # noqa: E402
from app.qualification.omniroute import OmniRouteQualifier  # noqa: E402
from app.use_cases.prospecting import ProspectingService  # noqa: E402
from app.use_cases.process_inbox import InboxProcessor  # noqa: E402
import mail_assistant as ma  # noqa: E402


def main() -> int:
    """Claim queued jobs once or run until interrupted."""

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--db", type=Path, help="normalized SQLite database path")
    parser.add_argument("--once", action="store_true", help="process one job and exit")
    parser.add_argument("--poll-seconds", type=float, default=1.0)
    args = parser.parse_args()
    try:
        ma.load_dotenv()
        config = load_config()
    except ConfigurationError as exc:
        print(f"[BLOCKED] Unsafe configuration: {exc}", file=sys.stderr)
        return 2
    db_path = args.db or config.db_path
    connection = open_database(db_path)
    try:
        apply_migrations(connection)
        repository = OutreachRepository(connection)
        transport = ZohoSmtpTransport(
            sender=config.zoho_email,
            password=config.zoho_password,
            host=config.smtp_host,
            port=config.smtp_port,
            brochure_path=config.brochure_path if config.brochure_path.exists() else None,
        )

        def context_factory() -> PolicyContext:
            return PolicyContext(
                live_send_enabled=config.live_send_enabled,
                dry_run=config.dry_run,
                approval_mode=config.approval_mode,
                paused=False,
                daily_send_limit=config.daily_send_limit,
                run_send_limit=config.run_send_limit,
                daily_reserved=0,
                run_reserved=0,
            )

        business_date = datetime.now(ZoneInfo(config.business_timezone)).date().isoformat()
        handler = OutboxDeliveryHandler(
            repository,
            transport,
            context_factory,
            business_date=business_date,
            business_timezone=config.business_timezone,
            mailbox=config.zoho_email,
            send_limit=config.daily_send_limit,
        )

        brochure_hash = ""
        if config.brochure_path.exists():
            brochure_hash = hashlib.sha256(config.brochure_path.read_bytes()).hexdigest()
        prospecting_service = ProspectingService(
            repository,
            GithubCandidateSource(),
            OfficialSiteFetcher(),
            OmniRouteQualifier(
                base_url=config.omniroute_url,
                api_key=config.omniroute_key,
                model=config.omniroute_model,
            ),
            attachment_sha256=brochure_hash,
        )
        inbox_processor = InboxProcessor(
            repository,
            ZohoInboxSource(
                email_address=config.zoho_email,
                password=config.zoho_password,
                host=config.imap_host,
                port=config.imap_port,
            ),
            OmniRouteInboxClassifier(
                base_url=config.omniroute_url,
                api_key=config.omniroute_key,
                model=config.omniroute_model,
            ),
        )

        def prospecting_handler(job: object) -> None:
            from app.jobs.worker import parse_job_payload

            payload = parse_job_payload(job)  # type: ignore[arg-type]
            dry_run_value = payload.get("dry_run", True)
            if type(dry_run_value) is not bool:
                raise ValueError("dry_run job field must be boolean")
            if not dry_run_value and (not config.live_send_enabled or config.dry_run):
                raise RuntimeError("non-dry prospecting is disabled by safe configuration")
            max_new_value = payload.get("max_new", 4)
            if type(max_new_value) is not int or not 0 <= max_new_value <= 100:
                raise ValueError("max_new must be an integer from 0 to 100")
            summary = prospecting_service.run(max_new=max_new_value, dry_run=dry_run_value)
            stdout_event_sink({"event": "prospecting_completed", **asdict(summary)})

        def inbox_handler(job: object) -> None:
            from app.jobs.worker import parse_job_payload

            payload = parse_job_payload(job)  # type: ignore[arg-type]
            dry_run_value = payload.get("dry_run", True)
            if type(dry_run_value) is not bool:
                raise ValueError("dry_run job field must be boolean")
            if not dry_run_value and config.dry_run:
                raise RuntimeError("non-dry inbox processing is disabled by safe configuration")
            limit = payload.get("limit", 10)
            if type(limit) is not int or not 1 <= limit <= 50:
                raise ValueError("inbox limit must be an integer from 1 to 50")
            summary = inbox_processor.run(limit=limit, unread_only=True, dry_run=dry_run_value)
            stdout_event_sink({"event": "inbox_completed", **asdict(summary)})

        worker = DurableWorker(
            repository,
            {"OUTBOX_DELIVERY": handler, "PROSPECTING_RUN": prospecting_handler, "PROCESS_INBOX": inbox_handler},
            worker_id=f"worker-{uuid.uuid4().hex[:12]}",
            event_sink=stdout_event_sink,
        )
        if args.once:
            result = worker.run_once()
            print(json.dumps({"claimed": result.claimed, "job_id": result.job_id, "status": result.status}))
            return 0
        from threading import Event

        stop_event = Event()
        try:
            worker.run_forever(stop_event, poll_seconds=args.poll_seconds)
        except KeyboardInterrupt:
            stop_event.set()
            return 0
    finally:
        connection.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
