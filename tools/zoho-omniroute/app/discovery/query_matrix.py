"""Rotating multi-angle B2B partnership & contract query matrix for Serper.dev."""

from __future__ import annotations

B2B_QUERIES: list[str] = [
    # Cloud & Kubernetes Platforms
    "kubernetes partner program -india",
    "managed kubernetes MSP partners europe -india",
    "platform engineering consulting partner usa -india",
    "aws cloud migration services partner singapore -india",
    "azure devops consulting partner uk -india",
    # DevSecOps, CNAPP & Compliance
    "devsecops partner program systems integrator -india",
    "cloud security CNAPP MSP partner program -india",
    "vulnerability management MSSP partner program -india",
    "SOC 2 ISO 27001 compliance automation partner program -india",
    # AI & GPU Infrastructure
    "GPU cloud partner program alliances -india",
    "AI infrastructure kubernetes partner program -india",
    "MLOps platform implementation partner -india",
    # Observability & SRE
    "observability OpenTelemetry partner program MSP -india",
    "SRE incident management partner program -india",
    # MSPs & Cloud Consultancies
    "managed service provider kubernetes terraform uk -india",
    "cloud consultancy devops aws partner australia -india",
]

CONTRACT_QUERIES: list[str] = [
    "remote contract devops engineer worldwide",
    "remote freelance kubernetes terraform B2B contract",
    "remote contract platform engineer SRE international",
    "remote contract MLOps AI infrastructure engineer global",
]


def pick_queries(offset: int, count: int = 3) -> list[str]:
    total = len(B2B_QUERIES)
    return [B2B_QUERIES[(offset + i) % total] for i in range(min(count, total))]
