"""Rotating multi-angle B2B partnership & contract query matrix for Serper.dev."""

from __future__ import annotations

B2B_QUERIES: list[str] = [
    # Cloud & Kubernetes Platforms
    '"kubernetes" "partner program" OR "channel partner" ("United States" OR "UK" OR "Europe") -india',
    '"managed kubernetes" "MSP" "partners" ("Germany" OR "Netherlands" OR "France" OR "Switzerland") -india',
    '"platform engineering" "consulting partner" OR "implementation partner" ("US" OR "Canada") -india',
    '"cloud migration" "aws" OR "azure" "services partner" ("Singapore" OR "Australia" OR "UAE") -india',
    # DevSecOps, CNAPP & Compliance
    '"devsecops" "partner program" OR "systems integrator" -india',
    '"cloud security" "CNAPP" "MSP partner" OR "channel partner" -india',
    '"vulnerability management" "technology partner" OR "MSSP partner" -india',
    '"compliance automation" "SOC 2" OR "ISO 27001" "partner program" -india',
    # AI & GPU Infrastructure
    '"GPU cloud" "partner program" OR "alliances" OR "channel" -india',
    '"LLM inference" OR "AI infrastructure" "kubernetes" "partners" -india',
    '"MLOps" "platform" "implementation partner" OR "consulting partner" -india',
    # Observability & SRE
    '"observability" "OpenTelemetry" "partner program" OR "MSP" -india',
    '"SRE" "incident management" "partner" "integrations" -india',
    # MSPs & Cloud Consultancies
    '"managed service provider" "kubernetes" "terraform" ("UK" OR "Ireland" OR "Netherlands") -india',
    '"cloud consultancy" "devops" "aws partner" ("Australia" OR "Singapore" OR "Canada") -india',
]

CONTRACT_QUERIES: list[str] = [
    '"remote" "contract" "devops engineer" "worldwide" OR "anywhere" -US-only',
    '"remote" "freelance" "kubernetes" "terraform" "B2B contract"',
    '"remote" "contract" "platform engineer" OR "SRE" "international"',
    '"remote" "contract" "MLOps" OR "AI infrastructure engineer" "global"',
]


def pick_queries(offset: int, count: int = 3) -> list[str]:
    total = len(B2B_QUERIES)
    return [B2B_QUERIES[(offset + i) % total] for i in range(min(count, total))]
