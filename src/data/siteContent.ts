export interface ServicePillar {
  id: string;
  tag: string;
  title: string;
  summary: string;
  outcomes: string[];
  tools: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface CaseStudy {
  category: string;
  title: string;
  impact: string;
  details: string;
  stack: string[];
}

export interface GroupEntity {
  role: string;
  name: string;
  domain: string;
  url: string;
  description: string;
  highlight?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface EngagementModel {
  id: string;
  tag: string;
  title: string;
  duration: string;
  bestFor: string;
  summary: string;
  deliverables: string[];
}

export interface LeadershipProfile {
  name: string;
  role: string;
  experience: string;
  credentials: string[];
  bio: string;
}

export interface EngineeringFunction {
  id: string;
  title: string;
  focus: string;
  capabilities: string[];
}

export interface SecurityControl {
  id: string;
  tag: string;
  title: string;
  summary: string;
  controls: string[];
  tools: string[];
}

export interface PillarDetail {
  id: string;
  title: string;
  targetBottlenecks: string[];
  deliverables: string[];
  timeline: string;
}

export const SITE_CONTACT = {
  email: "hello@techiking.com",
  groupEmail: "info@altechnovations.com",
  domain: "techiking.com",
  parentUrl: "https://altechnovations.com/",
  aiStudioUrl: "https://aitechnovations.com/",
  saasUrl: "https://clyqforge.ai/",
  portfolioUrl: "https://rahul.techiking.com/",
};

export const TRUST_METRICS = [
  { label: "Delivery Speed", value: "3x Faster", sub: "90-day pipeline transformation" },
  { label: "Cloud FinOps", value: "30–50%", sub: "Infrastructure cost reduction" },
  { label: "Security", value: "ISO 27001", sub: "OWASP VAPT & DevSecOps gates" },
  { label: "Ownership", value: "100% Yours", sub: "Client-owned code & Terraform" },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "devops-cloud",
    tag: "01 // INFRASTRUCTURE & SRE",
    title: "DevOps, Cloud & SRE",
    summary:
      "Production-grade AWS, Azure, and GCP platforms with automated CI/CD, Kubernetes orchestration, and FinOps cost control.",
    outcomes: [
      "90-day CI/CD & release automation transformation",
      "Terraform & Ansible Infrastructure as Code",
      "Prometheus, Grafana & OpenTelemetry SLO monitoring",
      "Zero-downtime cloud & database migrations",
    ],
    tools: ["AWS", "Azure", "GCP", "Kubernetes", "Terraform", "Argo CD", "Grafana"],
  },
  {
    id: "devsecops-vapt",
    tag: "02 // SECURITY & COMPLIANCE",
    title: "VAPT, DevSecOps & Compliance",
    summary:
      "Shift-left security embedded into every commit and cluster—plus OWASP-aligned vulnerability assessment and penetration testing.",
    outcomes: [
      "SAST, DAST & SCA gates with SonarQube, Snyk & Trivy",
      "OWASP-aligned web, API & cloud VAPT reports",
      "HashiCorp Vault secrets & least-privilege IAM",
      "ISO 27001-aligned audit readiness & runbooks",
    ],
    tools: ["SonarQube", "Snyk", "Trivy", "Vault", "OWASP", "Kyverno"],
  },
  {
    id: "ai-automation",
    tag: "03 // APPLIED AI & AIOPS",
    title: "AI & Automation Systems",
    summary:
      "Self-learning AI products, RAG pipelines, and AIOps incident automation built with human-in-the-loop guardrails.",
    outcomes: [
      "Predictive ML & self-learning feedback loops",
      "AIOps anomaly detection & automated triage",
      "Production LLM / RAG APIs with audit trails",
      "Backed by our sister AI studio, AITechnovations",
    ],
    tools: ["Python", "FastAPI", "vLLM", "Qdrant", "MLOps", "AIOps"],
  },
  {
    id: "product-engineering",
    tag: "04 // FULL-STACK SOFTWARE",
    title: "Web, Mobile & Product Engineering",
    summary:
      "High-performance web applications, APIs, and SaaS platforms engineered from architecture to production scale.",
    outcomes: [
      "Next.js, React, TypeScript & Node.js / Python APIs",
      "Multi-tenant SaaS architecture & payment integrations",
      "Automated testing, quality gates & release pipelines",
      "Dedicated senior engineers—no junior handoffs",
    ],
    tools: ["Next.js", "TypeScript", "React", "PostgreSQL", "Redis", "Docker"],
  },
];

export const PILLAR_DETAILS: PillarDetail[] = [
  {
    id: "devops-cloud",
    title: "DevOps, Cloud & SRE",
    targetBottlenecks: [
      "Slow, manual deployments and brittle release scripts",
      "Uncontrolled AWS, Azure, or GCP cloud spend",
      "Missing SLO visibility, alerting noise, and slow incident recovery",
    ],
    deliverables: [
      "Modular Terraform & Ansible Infrastructure as Code inside client repositories",
      "Automated CI/CD pipelines across GitHub Actions, Bitbucket, and Argo CD GitOps",
      "Docker & Kubernetes/Helm production hardening with Prometheus, Grafana, and OpenTelemetry",
      "FinOps rightsizing, tagging, and workload optimization targeting 30–50% cost reduction",
    ],
    timeline: "2–4 weeks for foundation audit & FinOps quick wins; 90 days for full pipeline transformation",
  },
  {
    id: "devsecops-vapt",
    title: "VAPT, DevSecOps & Compliance",
    targetBottlenecks: [
      "Security findings discovered late before customer audits or production launches",
      "Hardcoded credentials, broad IAM permissions, and unverified container images",
      "Missing audit evidence for ISO 27001 or enterprise security questionnaires",
    ],
    deliverables: [
      "Enforced SAST, DAST, and SCA CI/CD gates using SonarQube, Snyk, and Trivy",
      "OWASP-aligned web, API, and cloud Vulnerability Assessment & Penetration Testing (VAPT) reports",
      "HashiCorp Vault secrets lifecycle, least-privilege IAM, and Kyverno Kubernetes policy controls",
      "ISO 27001-aligned technical controls, evidence trails, and incident response runbooks",
    ],
    timeline: "1–3 weeks for OWASP VAPT & remediation sprint; 4–8 weeks for DevSecOps & audit readiness",
  },
  {
    id: "ai-automation",
    title: "AI & Automation Systems",
    targetBottlenecks: [
      "AI prototypes that fail reliability, cost, or latency checks in production",
      "High-volume operational alerts and manual exception triage",
      "Lack of model versioning, drift monitoring, and human-in-the-loop oversight",
    ],
    deliverables: [
      "Production RAG and LLM APIs with deterministic policy guardrails and audit trails",
      "MLOps pipelines for model retraining, evaluation, versioning, and drift detection",
      "AIOps anomaly detection, exception classification, and human-approved remediation workflows",
      "Request → policy → execution → status → reconciliation orchestration patterns",
    ],
    timeline: "2–3 weeks for focused workflow pilot; 6–10 weeks for production AI/MLOps release",
  },
  {
    id: "product-engineering",
    title: "Web, Mobile & Product Engineering",
    targetBottlenecks: [
      "Product roadmaps stalled by legacy monoliths or unreliable third-party agencies",
      "Scaling multi-tenant SaaS architectures, partner APIs, and payment flows",
      "Low test coverage and manual QA cycles delaying customer releases",
    ],
    deliverables: [
      "Full-stack web and API platforms in Next.js, React, TypeScript, Node.js, and Python/FastAPI",
      "Relational & caching data layers in PostgreSQL, MySQL, MongoDB, and Redis",
      "Multi-tenant SaaS billing, authentication, and partner webhook integrations",
      "Automated test suites, CI quality gates, and 100% client-owned repositories",
    ],
    timeline: "2–4 weeks for architecture & slice delivery; 6–12 weeks for production SaaS milestones",
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: "focused-workshop",
    tag: "MODEL 01 // RAPID START",
    title: "Focused Workflow Workshop",
    duration: "2–3 Weeks",
    bestFor: "Teams isolating one high-impact bottleneck before scaling",
    summary:
      "A 6-step controlled engagement: select workflow, define boundary, architecture review, solution design, controlled build, and production milestone.",
    deliverables: [
      "Scoped architecture blueprint & risk assessment",
      "Working production or staging slice in your repository",
      "Clear KPI baseline and next-phase roadmap",
    ],
  },
  {
    id: "ninety-day-transformation",
    tag: "MODEL 02 // CORE MODERNIZATION",
    title: "90-Day Transformation",
    duration: "90 Days",
    bestFor: "Engineering orgs modernizing CI/CD, cloud FinOps, and security gates",
    summary:
      "End-to-end delivery across Discover, Architect, Build & Automate, and Run & Scale to ship 3x faster and cut cloud waste 30–50%.",
    deliverables: [
      "Terraform IaC, GitOps CI/CD & automated SAST/DAST/SCA gates",
      "Prometheus, Grafana & OpenTelemetry SLO observability",
      "Documented operational runbooks & team handoff",
    ],
  },
  {
    id: "embedded-pod",
    tag: "MODEL 03 // SENIOR CAPACITY",
    title: "Embedded Engineering Pod",
    duration: "Ongoing Sprint Cadence",
    bestFor: "Startups and enterprises extending senior DevOps, AI, or Full-Stack velocity",
    summary:
      "Senior engineers from the ALTechnovations & AITechnovations bench embedded directly into your Slack, Git, and sprint rituals.",
    deliverables: [
      "Dedicated Cloud/DevOps, AI/MLOps, or Full-Stack engineers",
      "Zero junior handoffs with direct founder/architect oversight",
      "100% client ownership of code, IaC, and cloud accounts",
    ],
  },
  {
    id: "vapt-audit",
    tag: "MODEL 04 // SECURITY ASSURANCE",
    title: "OWASP VAPT & Security Audit",
    duration: "1–3 Weeks",
    bestFor: "Pre-launch hardening, enterprise vendor reviews, and ISO 27001 prep",
    summary:
      "Comprehensive web, API, and cloud penetration testing paired with CI/CD security gating and actionable remediation support.",
    deliverables: [
      "OWASP-aligned vulnerability report with reproducible proof",
      "Prioritized remediation plan & re-test verification",
      "Vault secrets, IAM & Kyverno hardening recommendations",
    ],
  },
];

export const LEADERSHIP_PROFILE: LeadershipProfile = {
  name: "Arpit Christie",
  role: "Founder & DevOps / AI Leader",
  experience: "13+ years in IT · 8+ years in DevOps, cloud & platform engineering",
  credentials: [
    "DevOps Manager & Head of IT",
    "Interim CISO (ISO 27001)",
    "Founder across ALTechnovations, Techiking & AITechnovations",
  ],
  bio: "Arpit Christie leads engineering strategy and security governance across the ALTechnovations group—bridging infrastructure reliability, ISO 27001-aligned DevSecOps, and applied AI systems built to survive real production workloads.",
};

export const ENGINEERING_FUNCTIONS: EngineeringFunction[] = [
  {
    id: "cloud-devops",
    title: "Cloud & DevOps Engineers",
    focus: "Multi-cloud infrastructure, GitOps & SRE reliability",
    capabilities: [
      "AWS, Azure & GCP architecture and migrations",
      "Terraform, Ansible, Docker, Kubernetes & Helm",
      "GitHub Actions, Bitbucket, Argo CD & SLO observability",
    ],
  },
  {
    id: "ai-mlops",
    title: "AI / ML / Data / MLOps Engineers",
    focus: "Applied ML, RAG pipelines & AIOps orchestration",
    capabilities: [
      "Python/FastAPI inference services, vLLM & Qdrant RAG",
      "Model retraining, versioning & drift monitoring",
      "AIOps anomaly detection with human-in-the-loop guardrails",
    ],
  },
  {
    id: "fullstack",
    title: "Full-Stack Developers",
    focus: "Customer-facing SaaS, APIs & data systems",
    capabilities: [
      "Next.js, React, TypeScript & Node.js / Python APIs",
      "PostgreSQL, MySQL, MongoDB & Redis optimization",
      "Multi-tenant SaaS & payment/partner integrations",
    ],
  },
  {
    id: "delivery-qa",
    title: "Delivery & QA",
    focus: "Release governance, security gates & reliability",
    capabilities: [
      "Automated regression & CI/CD quality verification",
      "OWASP-aligned VAPT coordination & audit evidence",
      "Milestone tracking, runbooks & smooth team handoff",
    ],
  },
];

export const SECURITY_CONTROLS: SecurityControl[] = [
  {
    id: "devsecops-gates",
    tag: "01 // SHIFT-LEFT CI/CD",
    title: "Automated DevSecOps Gates",
    summary:
      "Every pull request and container build passes automated static analysis, dependency checks, and image vulnerability scanning before reaching production.",
    controls: [
      "SAST code quality & security rules enforced on every commit",
      "SCA dependency auditing for transitive package vulnerabilities",
      "Container & IaC scanning prior to registry push and cluster deploy",
    ],
    tools: ["SonarQube", "Snyk", "Trivy", "GitHub Actions", "Bitbucket"],
  },
  {
    id: "owasp-vapt",
    tag: "02 // PENETRATION TESTING",
    title: "OWASP Web, API & Cloud VAPT",
    summary:
      "Structured vulnerability assessment and penetration testing aligned with OWASP methodology across web apps, REST/GraphQL APIs, and cloud posture.",
    controls: [
      "Authentication, session, RBAC & multi-tenant isolation testing",
      "API injection, rate-limiting & business-logic abuse checks",
      "Cloud IAM, storage exposure & TLS/DNS posture verification",
    ],
    tools: ["OWASP", "TLS/DNS Hardening", "Cloud Posture Review"],
  },
  {
    id: "secrets-policy",
    tag: "03 // RUNTIME & SECRETS",
    title: "Secrets Management, IAM & Policy Controls",
    summary:
      "Zero-trust cluster and cloud access backed by centralized secret rotation, least-privilege IAM, and Kubernetes admission policies.",
    controls: [
      "Centralized secret storage and dynamic credentials via HashiCorp Vault",
      "Least-privilege IAM roles with zero static secrets in Git",
      "Kubernetes policy enforcement blocking privileged or unsigned workloads",
    ],
    tools: ["HashiCorp Vault", "Kyverno", "Argo CD", "Kubernetes"],
  },
  {
    id: "iso-ownership",
    tag: "04 // GOVERNANCE & OWNERSHIP",
    title: "ISO 27001 Alignment & 100% Client Ownership",
    summary:
      "Audit-ready operational runbooks, AI human-in-the-loop guardrails, and full client custody of every repository and cloud account.",
    controls: [
      "ISO 27001-aligned security controls, change logs & incident runbooks",
      "Human-in-the-loop approval gates and policy engines for AI/AIOps actions",
      "100% client ownership of source code, Terraform state & cloud accounts",
    ],
    tools: ["ISO 27001", "Terraform", "OpenTelemetry", "Audit Trails"],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "Align on one high-impact workflow, system boundary, security constraints, and measurable KPIs in a short discovery call.",
  },
  {
    step: "02",
    title: "Architect",
    description:
      "Design cloud foundations, CI/CD quality gates, observability, and recovery paths before writing production code.",
  },
  {
    step: "03",
    title: "Build & Automate",
    description:
      "Ship iteratively with Terraform IaC, automated security scanning, and full documentation your team owns.",
  },
  {
    step: "04",
    title: "Run & Scale",
    description:
      "Operate with SLO monitoring, incident playbooks, FinOps tuning, and continuous hardening as traffic grows.",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    category: "Cloud & Migration",
    title: "130+ Website Coordinated Cloud Migration",
    impact: "Zero-downtime cutover & unified CI/CD",
    details:
      "Migrated and standardized 130+ production websites with automated deployments, DNS/TLS hardening, and centralized monitoring.",
    stack: ["AWS", "Terraform", "Docker", "CI/CD", "Nginx"],
  },
  {
    category: "Platform & DevSecOps",
    title: "Bitbucket, PostgreSQL & Security Gate Modernization",
    impact: "Automated SAST/SCA before every release",
    details:
      "Executed Bitbucket Data Center and PostgreSQL major-version upgrades while enforcing SonarQube and Snyk quality gates.",
    stack: ["Bitbucket", "PostgreSQL", "SonarQube", "Snyk", "Linux"],
  },
  {
    category: "Kubernetes & SRE",
    title: "Zero-Trust Kubernetes & Observability Stack",
    impact: "99.98% SLO visibility & secret-free GitOps",
    details:
      "Deployed policy-enforced Kubernetes clusters with HashiCorp Vault, Argo CD GitOps, and Prometheus/Grafana/OpenTelemetry.",
    stack: ["Kubernetes", "Argo CD", "Vault", "Prometheus", "OpenTelemetry"],
  },
  {
    category: "Applied AI & SaaS",
    title: "ClyqForge.ai & AIOps Platforms (SARA-II / LeadPulse)",
    impact: "Live self-learning AI in production",
    details:
      "Built and operate ClyqForge.ai (CTR-predicting AI SaaS) plus distributed AIOps and intelligent automation pipelines.",
    stack: ["Python", "FastAPI", "MLOps", "RAG", "Cloud"],
  },
];

export const GROUP_ENTITIES: GroupEntity[] = [
  {
    role: "Parent Engineering Core",
    name: "ALTechnovations",
    domain: "altechnovations.com",
    url: "https://altechnovations.com/",
    description:
      "Senior-led software, cloud, DevOps, and security engineering consultancy with 13+ years of delivery leadership.",
  },
  {
    role: "Outbound & Delivery Brand",
    name: "Techiking",
    domain: "techiking.com",
    url: "https://techiking.com/",
    description:
      "Dedicated client outreach and rapid-delivery arm (hello@techiking.com) connecting startups and enterprises to our engineering bench.",
    highlight: true,
  },
  {
    role: "Sister Applied-AI Studio",
    name: "AITechnovations",
    domain: "aitechnovations.com",
    url: "https://aitechnovations.com/",
    description:
      "Applied-AI studio building self-learning ML systems, AIOps, and production generative AI products.",
  },
  {
    role: "Flagship AI SaaS",
    name: "ClyqForge.ai",
    domain: "clyqforge.ai",
    url: "https://clyqforge.ai/",
    description:
      "Live self-learning AI thumbnail and CTR-prediction SaaS—proof we ship and operate production systems, not just slides.",
  },
];

export const TECH_STACK = [
  "AWS",
  "Azure",
  "GCP",
  "Kubernetes",
  "Terraform",
  "Docker",
  "GitHub Actions",
  "Argo CD",
  "SonarQube",
  "Snyk",
  "HashiCorp Vault",
  "Prometheus",
  "Grafana",
  "OpenTelemetry",
  "Next.js",
  "TypeScript",
  "Python",
  "PostgreSQL",
];

export const FAQS: FaqItem[] = [
  {
    question: "Why did I receive an email from hello@techiking.com?",
    answer:
      "Techiking is the dedicated outbound and client-delivery brand of ALTechnovations. We reach out directly to engineering leaders and founders when we spot opportunities to cut cloud spend, harden DevSecOps, or accelerate product delivery.",
  },
  {
    question: "How does Techiking work with ALTechnovations?",
    answer:
      "Every engagement initiated through hello@techiking.com is backed by the senior DevOps, Cloud, Security, and AI engineering teams across ALTechnovations and AITechnovations.",
  },
  {
    question: "Do we keep ownership of our code, IaC, and cloud accounts?",
    answer:
      "Yes—100%. Everything is built inside your repositories and cloud accounts using standard Terraform, CI/CD, and documented runbooks with zero vendor lock-in.",
  },
  {
    question: "How quickly can we start a discovery or pilot?",
    answer:
      "Reply to our email at hello@techiking.com or submit the form below. We can run a 15–30 minute technical discovery call this week and propose a scoped 90-day or milestone plan.",
  },
];

export interface IndustryVertical {
  id: string;
  tag: string;
  title: string;
  summary: string;
  priorities: string[];
  stack: string[];
}

export interface FeaturedClientWork {
  client: string;
  sector: string;
  title: string;
  outcome: string;
  summary: string;
  stack: string[];
}

export interface ResourceGuide {
  tag: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export const WHY_US_PILLARS = [
  {
    title: "Senior Engineers Only",
    description:
      "No junior handoffs. Every engagement is led by senior DevOps, Cloud, Security, and AI engineers.",
  },
  {
    title: "Security From Day One",
    description:
      "OWASP-aligned VAPT, DevSecOps quality gates, and ISO 27001-aligned practices baked into delivery.",
  },
  {
    title: "Fixed 90-Day Transformation",
    description:
      "Structured Chaos -> Order -> Flow milestones that ship measurable pipeline and reliability gains.",
  },
  {
    title: "Everything as Code",
    description:
      "100% client-owned Terraform, Ansible, CI/CD workflows, and runbooks—zero vendor lock-in.",
  },
];

export const INDUSTRIES: IndustryVertical[] = [
  {
    id: "vc-backed-saas",
    tag: "01 // SAAS & B2B",
    title: "VC-Backed SaaS",
    summary:
      "Ship features 3x faster without breaking multi-tenant production or failing enterprise customer security questionnaires.",
    priorities: [
      "Zero-downtime CI/CD and preview environments per PR",
      "SOC 2 / ISO 27001 readiness and OWASP API hardening",
      "Kubernetes & AWS/Azure FinOps cost optimization (30-50% savings)",
    ],
    stack: ["AWS", "Kubernetes", "Terraform", "GitHub Actions", "SonarQube"],
  },
  {
    id: "fintech-banking",
    tag: "02 // FINTECH & PAYMENTS",
    title: "FinTech & Banking",
    summary:
      "Production-grade cloud, DevSecOps, and observability around payment orchestration, programmable accounts, and partner APIs.",
    priorities: [
      "Strict IAM, HashiCorp Vault secrets, and audit-logged changes",
      "Automated SAST/SCA gates (SonarQube, Snyk, Trivy) before release",
      "Prometheus, Grafana, and OpenTelemetry SLO monitoring & RCA",
    ],
    stack: ["Vault", "Snyk", "Trivy", "PostgreSQL", "OpenTelemetry"],
  },
  {
    id: "ecommerce-retail",
    tag: "03 // COMMERCE & HIGH TRAFFIC",
    title: "E-Commerce & Retail",
    summary:
      "Auto-scaling infrastructure and resilient web platforms built to handle peak traffic spikes and multi-site operations.",
    priorities: [
      "Coordinated multi-site cloud migrations with zero-downtime cutover",
      "CDN, WAF, caching, and database performance tuning",
      "24/7 alerting and automated incident recovery playbooks",
    ],
    stack: ["Cloudflare", "Docker", "Next.js", "Redis", "Grafana"],
  },
  {
    id: "healthcare-regulated",
    tag: "04 // REGULATED SYSTEMS",
    title: "Healthcare & Regulated Industries",
    summary:
      "Encryption, network segmentation, vulnerability management, and human-in-the-loop AI automation for compliance-heavy teams.",
    priorities: [
      "Private VPC networking, TLS hardening, and least-privilege access",
      "Regular VAPT testing with clear remediation verification",
      "Auditable AI/AIOps workflows with deterministic policy guardrails",
    ],
    stack: ["OWASP", "ISO 27001", "Ansible", "Python", "FastAPI"],
  },
];

export const FEATURED_WORK: FeaturedClientWork[] = [
  {
    client: "DataCraft Solutions",
    sector: "Travel & Visa",
    title: "130+ Websites Coordinated Cloud Migration & Management",
    outcome: "Unified CI/CD & zero-downtime cutover",
    summary:
      "Migrated, standardized, and secured over 130 production websites onto repeatable cloud infrastructure with automated deployments and centralized observability.",
    stack: ["AWS", "Terraform", "Docker", "CI/CD", "Nginx"],
  },
  {
    client: "Skyline Career",
    sector: "Ed-Tech",
    title: "Scalable Web Platform & Cloud Delivery Pipeline",
    outcome: "Faster releases & high-availability hosting",
    summary:
      "Delivered modern web engineering and automated release workflows supporting student and counselor traffic reliably.",
    stack: ["Next.js", "TypeScript", "Cloud", "CI/CD"],
  },
  {
    client: "Zenthoris",
    sector: "Cloud Consulting",
    title: "Infrastructure Automation & DevOps Enablement",
    outcome: "Repeatable IaC & hardened environments",
    summary:
      "Partnered on cloud architecture, Terraform automation, and security-first delivery pipelines for enterprise workloads.",
    stack: ["AWS", "Azure", "Terraform", "Kubernetes"],
  },
  {
    client: "Jashom Technologies",
    sector: "Technology",
    title: "Full-Stack Product & DevSecOps Modernization",
    outcome: "Automated quality & security gates",
    summary:
      "Modernized application delivery with SAST/SCA gates, containerized workloads, and production reliability practices.",
    stack: ["Docker", "SonarQube", "Snyk", "PostgreSQL"],
  },
  {
    client: "Indira Foundation",
    sector: "Non-Profit",
    title: "Reliable Digital Presence & Managed Web Operations",
    outcome: "Hardened uptime & low-maintenance ops",
    summary:
      "Built and stabilized a fast, accessible web platform with automated backups, SSL hardening, and low operational overhead.",
    stack: ["Web", "Cloudflare", "TLS/DNS", "CI/CD"],
  },
];

export const RESOURCES_GUIDES: ResourceGuide[] = [
  {
    tag: "PLAYBOOK // 90-DAY DEVOPS",
    title: "Chaos -> Order -> Flow: 90-Day Pipeline Blueprint",
    summary:
      "How ALTechnovations and Techiking take teams from manual deployments to automated CI/CD, IaC, and SLO observability in 90 days.",
    deliverables: [
      "Weeks 1-2: Architecture, cloud spend & security baseline audit",
      "Weeks 3-8: Terraform IaC, CI/CD pipelines & SAST/SCA gates",
      "Weeks 9-12: Observability, runbooks & full team handover",
    ],
  },
  {
    tag: "CHECKLIST // SECURITY & VAPT",
    title: "OWASP VAPT & ISO 27001 Readiness Checklist",
    summary:
      "Practical pre-audit controls for SaaS and FinTech teams preparing for penetration tests or enterprise security reviews.",
    deliverables: [
      "Zero static secrets in Git (HashiCorp Vault + pre-commit checks)",
      "Container & dependency scanning (Trivy, Snyk, SonarQube)",
      "Cloud IAM least-privilege & WAF/TLS posture verification",
    ],
  },
  {
    tag: "FINOPS // COST CONTROL",
    title: "30-50% Cloud Cost Reduction Audit Guide",
    summary:
      "Identify idle compute, oversized databases, unattached storage, and NAT/egress waste without sacrificing reliability.",
    deliverables: [
      "Right-sizing EKS/ECS nodes & Spot/Savings Plan strategy",
      "Non-production environment auto-sleep schedules",
      "Prometheus/Grafana utilization vs. billing correlation",
    ],
  },
  {
    tag: "AIOPS // APPLIED AI",
    title: "Human-in-the-Loop AI & AIOps Architecture",
    summary:
      "Design pattern used across AITechnovations and ClyqForge.ai for production ML, RAG, and automated incident triage.",
    deliverables: [
      "Deterministic policy engine & approval thresholds",
      "Full audit trail for every AI-assisted recommendation",
      "Continuous evaluation and self-learning feedback loops",
    ],
  },
];
