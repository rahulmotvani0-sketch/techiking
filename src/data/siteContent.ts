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
    tools: ["AWS", "Azure", "Kubernetes", "Terraform", "Argo CD", "Grafana"],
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
