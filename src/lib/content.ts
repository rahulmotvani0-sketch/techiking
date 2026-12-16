export type Project = {
  slug: string;
  name: string;
  sector: string;
  tagline: string;
  url?: string;
  image: string;
  logoScale?: "compact";
  challenge: string;
  approach: string;
  outcomes: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "skyline-career",
    name: "Skyline Career",
    sector: "ED-TECH",
    tagline: "Ed-Tech Career Platform",
    url: "https://skylinecareer.com",
    image: "https://altechnovations.com/creations/skyline-career.png",
    challenge: "Building a scalable platform to connect students with career opportunities while supporting demanding concurrent usage.",
    approach: "A full-stack application with microservices architecture, automated CI/CD pipelines, and cloud-native infrastructure.",
    outcomes: ["10K+ users", "99.9% uptime", "+300% performance", "-40% infrastructure cost"],
    stack: ["React", "Node.js", "AWS", "MongoDB"],
  },
  {
    slug: "zenthoris",
    name: "Zenthoris",
    sector: "CLOUD CONSULTING",
    tagline: "Cloud & DevSecOps Solutions",
    url: "https://zenthoris.com",
    image: "https://altechnovations.com/creations/zenthoris.png",
    challenge: "Enterprise cloud transformation requiring zero-downtime migration and comprehensive security compliance.",
    approach: "Multi-cloud strategy with automated infrastructure, DevSecOps pipelines, and continuous monitoring.",
    outcomes: ["+400% deployment speed", "A+ security score", "-50% cost reduction", "95% automation"],
    stack: ["AWS", "Kubernetes", "Terraform", "GitLab CI/CD"],
  },
  {
    slug: "indira-foundation",
    name: "Indira Foundation",
    sector: "NON-PROFIT",
    tagline: "Philanthropy & CSR Portal",
    url: "https://indirafoundation.org.in",
    image: "https://altechnovations.com/creations/indira.png",
    challenge: "Creating a transparent donation platform with real-time tracking and multi-language support for global reach.",
    approach: "Responsive web platform with secure payment integration, donation tracking, and a comprehensive administration dashboard.",
    outcomes: ["$500K+ donations", "5K+ users", "<2s page load", "99.8% uptime"],
    stack: ["React", "PHP", "MySQL", "AWS"],
  },
  {
    slug: "jashom-technologies",
    name: "Jashom Technologies",
    sector: "TECHNOLOGY",
    tagline: "DevOps & Cloud Engineering Partnership",
    image: "https://altechnovations.com/creations/jashom.png",
    logoScale: "compact",
    challenge: "Maturing delivery infrastructure end to end: manual deployments, unaudited cloud spend, and no unified production visibility.",
    approach: "An ongoing DevOps partnership covering cloud migration, CI/CD, recurring cost audits, and monitoring across environments.",
    outcomes: ["Cloud migration", "CI/CD pipelines", "Cloud cost audits", "Monitoring & alerting"],
    stack: [],
  },
  {
    slug: "datacraft-solutions",
    name: "DataCraft Solutions",
    sector: "TRAVEL & VISA",
    tagline: "Fleet Operations for 130+ Websites",
    image: "https://altechnovations.com/creations/datacraft.png",
    challenge: "Operating a portfolio of 130+ travel and visa websites where security incidents, downtime, and compliance lapses carry real consequences.",
    approach: "Automated provisioning and deployment across every site, centralized hardening and monitoring, and day-to-day compliance management.",
    outcomes: ["130+ websites managed", "Infrastructure automation", "Security & hardening", "Compliance management"],
    stack: [],
  },
];

export const industries = [
  {
    id: "saas",
    name: "VC-Backed SaaS",
    who: "Engineering teams shipping a web product on AWS, Azure, or GCP that need delivery and infrastructure to keep pace with growth.",
    pains: ["Slow releases blocking growth", "Scaling issues during user growth", "Cloud cost overruns"],
    implement: ["CI/CD pipeline optimization", "Cloud cost optimization and right-sizing", "Auto-scaling infrastructure", "Performance monitoring"],
    services: ["devops-implementation", "cloud-cost-optimization"],
  },
  {
    id: "fintech",
    name: "FinTech & Banking",
    who: "Teams running regulated workloads across cloud and Kubernetes environments under constant security and audit scrutiny.",
    pains: ["Compliance bottlenecks", "Security reviews blocking releases", "Audit readiness challenges"],
    implement: ["DevSecOps pipelines built for regulatory requirements", "Automated compliance checks", "Audit-ready documentation", "Multi-cloud security"],
    services: ["devsecops-services", "vapt-services"],
  },
  {
    id: "ecommerce",
    name: "E-commerce & Retail",
    who: "Teams running customer-facing commerce platforms where traffic spikes and every minute of downtime affect revenue.",
    pains: ["Peak-event failures", "Traffic spike handling", "Downtime during critical sales"],
    implement: ["Peak-traffic readiness and load testing", "Traffic spike handling and auto-scaling", "CDN and checkout optimization", "Uptime monitoring and alerting"],
    services: ["devops-implementation", "cloud-migrations"],
  },
  {
    id: "healthcare",
    name: "Healthcare & Regulated Industries",
    who: "Teams that need sensitive-data infrastructure to be encrypted, access-controlled, observable, and audited by default.",
    pains: ["Compliance complexity", "Data security concerns", "Strict uptime requirements"],
    implement: ["Compliance-aligned infrastructure", "End-to-end encryption", "Audit logging", "Automated compliance monitoring"],
    services: ["devsecops-services", "vapt-services"],
  },
];

export type ArticleSection = { heading: string; paragraphs: string[]; bullets?: string[] };
export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  tags: string[];
  sections: ArticleSection[];
};

export const articles: Article[] = [
  {
    slug: "mastering-ci-cd-pipelines",
    title: "Mastering CI/CD Pipelines: A Complete Guide to DevOps Automation",
    category: "DevOps",
    date: "2026-01-15",
    readTime: "7 min read",
    excerpt: "A practical approach to build, test, deployment, and rollback automation using GitHub Actions, GitLab CI, and Jenkins.",
    tags: ["CI/CD", "Automation", "Docker", "Delivery"],
    sections: [
      { heading: "Start with the delivery system", paragraphs: ["Continuous integration and delivery are not a collection of pipeline YAML files. They are a system for turning a reviewed change into a safe production release. Begin by mapping every manual handoff, approval, test, and environment difference between commit and customer.", "Measure deployment frequency, lead time, change failure rate, and recovery time before changing tools. These measures expose whether the next useful investment is test reliability, smaller changes, deployment automation, or operability."] },
      { heading: "Design fast, trustworthy feedback", paragraphs: ["Run the checks that catch common mistakes on every pull request. Move slower suites to merge queues, scheduled jobs, or pre-release stages when their feedback is not needed immediately.", "Build one immutable artifact and promote it between environments. Rebuilding for production introduces differences exactly when confidence should be highest."], bullets: ["Pin third-party actions and build dependencies", "Use ephemeral credentials and scoped permissions", "Cache dependencies without caching secrets", "Publish test results and failure logs where engineers already work"] },
      { heading: "Make release and recovery routine", paragraphs: ["Choose rolling, blue-green, or canary delivery based on traffic, state, and compatibility requirements. Database changes must remain compatible with both application versions during a rollout.", "A rollback button is not enough. Rehearse application rollback, database recovery, and feature disabling, and monitor service-level indicators while each release progresses."] },
    ],
  },
  {
    slug: "kubernetes-security-best-practices",
    title: "Kubernetes Security Best Practices: Protecting Your Container Infrastructure",
    category: "DevSecOps",
    date: "2026-01-12",
    readTime: "8 min read",
    excerpt: "Essential controls for identity, network policy, workload security, secrets, image provenance, and runtime detection.",
    tags: ["Kubernetes", "Security", "RBAC", "DevSecOps"],
    sections: [
      { heading: "Reduce identity and API risk", paragraphs: ["Kubernetes security begins with who can call the API and what each identity can change. Prefer managed workforce identity and short-lived credentials over shared kubeconfig files.", "Use namespace-scoped roles where possible, separate deployment permissions from cluster administration, and review group membership as carefully as role rules."], bullets: ["Disable unnecessary service-account token mounting", "Audit privileged and wildcard permissions", "Protect etcd and restrict management-network access", "Test emergency access without making it everyday access"] },
      { heading: "Constrain workloads and traffic", paragraphs: ["Apply the restricted Pod Security Standard as a starting point, then handle justified exceptions explicitly. Network policies should default to denying unnecessary east-west and egress traffic.", "Run containers as non-root, use read-only filesystems where practical, drop capabilities, and avoid privileged mode. Admission policy can make these expectations consistent across teams."] },
      { heading: "Secure the software supply chain", paragraphs: ["Use minimal base images, scan dependencies and images, and deploy by immutable digest. Signing and admission verification provide stronger provenance than a registry naming convention.", "Keep secrets out of images and manifests, encrypt etcd, rotate credentials, and send audit and runtime signals to a monitored destination outside the cluster."] },
    ],
  },
  {
    slug: "cloud-cost-optimization-aws",
    title: "Cloud Cost Optimization: Reduce Waste Without Compromising Performance",
    category: "Cloud",
    date: "2026-01-10",
    readTime: "7 min read",
    excerpt: "Practical strategies for allocation, right-sizing, autoscaling, storage, commitments, and durable engineering ownership.",
    tags: ["AWS", "FinOps", "Cloud Computing", "Optimization"],
    sections: [
      { heading: "Make spend attributable", paragraphs: ["Optimization cannot be durable when nobody knows which product or workload owns a cost. Establish account, tag, and shared-cost rules, then combine billing data with actual resource utilization.", "Track unit costs such as cost per active customer, order, or job where possible. A growing bill can be healthy when unit economics improve; a flat bill can still hide substantial waste."] },
      { heading: "Prioritize engineering changes", paragraphs: ["Start with idle and orphaned resources, non-production schedules, storage lifecycles, and clearly oversized compute. Validate every performance-sensitive change against latency, errors, and saturation.", "Autoscaling is not automatically cost optimization. Incorrect requests, metrics, or scale-down behavior can increase both spend and instability."], bullets: ["Match compute family to workload characteristics", "Set object and snapshot lifecycle policies", "Remove unused load balancers, IPs, disks, and replicas", "Include data transfer in architecture decisions"] },
      { heading: "Commit only to stable usage", paragraphs: ["Reservations and savings plans can reduce the price of predictable consumption, but they do not remove waste. Clean up and right-size first, then model coverage using a meaningful usage history.", "Set budget and anomaly alerts with named owners. A regular engineering and finance review turns optimization from an annual emergency into normal operations."] },
    ],
  },
  {
    slug: "terraform-infrastructure-as-code",
    title: "Infrastructure as Code with Terraform: From First Module to Safe Operations",
    category: "DevOps",
    date: "2026-01-08",
    readTime: "8 min read",
    excerpt: "Modules, state, testing, drift detection, and CI/CD patterns for infrastructure that remains understandable at scale.",
    tags: ["Terraform", "IaC", "Infrastructure", "Multi-Cloud"],
    sections: [
      { heading: "Design around ownership", paragraphs: ["Terraform structure should reflect infrastructure lifecycle and ownership, not mirror a cloud console. Separate state when resources have different change frequency, blast radius, or responsible teams.", "Use modules for stable patterns with a clear interface. A module that exposes every possible provider argument often adds indirection without creating a useful abstraction."] },
      { heading: "Protect state and changes", paragraphs: ["Use remote state with encryption, locking, versioning, and restricted access. State contains sensitive infrastructure details even when it does not contain obvious passwords.", "Every change should produce a reviewable plan. CI must use least-privilege read access for planning and tightly controlled write access for approved applies."], bullets: ["Constrain provider and module versions", "Format and validate on every pull request", "Run policy and static security checks", "Detect drift on a schedule and alert its owners"] },
      { heading: "Test the behavior, not just syntax", paragraphs: ["Use unit and contract tests for module logic, then exercise representative infrastructure in an ephemeral environment. Verify DNS, identity, network, logging, and recovery behavior where those are part of the contract.", "Document how to import existing resources, recover state, handle failed applies, and rotate credentials. Operational edge cases belong in the module repository, not in individual memory."] },
    ],
  },
  {
    slug: "vapt-essentials-guide",
    title: "VAPT Essentials: A Complete Guide to Vulnerability Assessment and Penetration Testing",
    category: "Security",
    date: "2026-01-05",
    readTime: "9 min read",
    excerpt: "Scope, methodology, OWASP risks, evidence, remediation, and retesting for a useful security assessment.",
    tags: ["VAPT", "Penetration Testing", "OWASP", "Security"],
    sections: [
      { heading: "Assessment and testing are different", paragraphs: ["Vulnerability assessment uses automated and manual techniques to identify potential weaknesses across a broad surface. Penetration testing validates whether selected weaknesses can be exploited and what an attacker could achieve.", "A useful engagement combines appropriate breadth with deep manual testing of authentication, authorization, business logic, and attack chains."] },
      { heading: "Scope determines value", paragraphs: ["Define target assets, environments, test accounts, prohibited actions, data handling, communication, and stop conditions before testing starts. Include APIs, cloud identity, and third-party trust boundaries when they form realistic attack paths.", "Black-box, grey-box, and white-box approaches answer different questions. Choose based on the assurance needed rather than treating one as universally superior."], bullets: ["Map the external and authenticated attack surface", "Test horizontal and vertical authorization", "Validate input handling and business invariants", "Check logging and detection during authorized exercises"] },
      { heading: "Report for remediation", paragraphs: ["A finding should include affected assets, severity rationale, reproducible evidence, impact, and practical remediation. Avoid screenshots without enough context for an engineer to repeat and fix the issue.", "Retesting verifies the original attack path and likely variants. Remaining exceptions need an owner, compensating controls, and an expiry or review date."] },
    ],
  },
  {
    slug: "scalable-react-applications",
    title: "Building Scalable React Applications: Performance Optimization Techniques",
    category: "Web Development",
    date: "2026-01-03",
    readTime: "7 min read",
    excerpt: "Evidence-led rendering, code splitting, data loading, asset delivery, and measurement techniques for modern React products.",
    tags: ["React", "Performance", "Web Development", "Next.js"],
    sections: [
      { heading: "Measure the user experience", paragraphs: ["Start with real-user Core Web Vitals and profiles of representative devices and routes. A large bundle matters when it delays a task; a component render matters when it affects interaction.", "Record a baseline and optimize one bottleneck at a time. Without traces and before-and-after measurements, memoization and architectural changes often add complexity without improving experience."] },
      { heading: "Send less and do less", paragraphs: ["Split rarely used routes and heavy interactions, compress images and fonts, cache immutable assets, and move appropriate rendering and data work to the server.", "Keep client-side state close to its consumers. Virtualize genuinely long lists and defer off-screen media, but preserve accessible markup and expected browser behavior."], bullets: ["Use route-level code splitting for substantial features", "Size and lazy-load below-the-fold images", "Avoid duplicate server and client data fetching", "Profile before adding memoization everywhere"] },
      { heading: "Prevent performance regressions", paragraphs: ["Set route-level budgets for JavaScript, media, and key user timings. Test previews for major regressions and monitor field data after release.", "Performance is a product requirement shared by design and engineering. Clear loading, empty, and error states often improve perceived reliability as much as a small runtime optimization."] },
    ],
  },
  {
    slug: "ai-powered-devops",
    title: "AI-Powered DevOps: Using Machine Learning for Predictive Operations",
    category: "AI & Automation",
    date: "2026-01-01",
    readTime: "8 min read",
    excerpt: "Where anomaly detection, incident assistance, and automated response help—and where deterministic controls remain essential.",
    tags: ["AI", "AIOps", "Automation", "Observability"],
    sections: [
      { heading: "Begin with an operational decision", paragraphs: ["AI is useful when it improves a specific decision: which signals matter, what changed, which runbook applies, or what capacity will be needed. Adding a model without a clear decision and owner usually creates another dashboard.", "Clean telemetry, service ownership, deployment metadata, and historical incident records are prerequisites. Better context often improves incident response before any machine learning is introduced."] },
      { heading: "Evaluate against real incidents", paragraphs: ["Measure false positives, missed events, time saved, and recommendation quality using representative operational history. An impressive aggregate accuracy number can hide unusable alert volume.", "For incident assistants, require citations to logs, traces, changes, and runbooks. Treat generated root-cause explanations as hypotheses until verified."], bullets: ["Correlate deployments with service-level changes", "Detect anomalies against seasonality and workload", "Rank runbooks using actual service context", "Track model latency, cost, and unavailable-provider behavior"] },
      { heading: "Keep intervention bounded", paragraphs: ["Read-only assistance and reversible, low-risk automations are sensible starting points. High-impact remediation needs deterministic policy, scoped credentials, rate limits, approval, and a tested manual fallback.", "Record inputs, actions, and outcomes so operators can audit automation and improve it. Humans remain responsible for service objectives and risk acceptance."] },
    ],
  },
];

export const articleCategories = Array.from(new Set(articles.map((article) => article.category)));

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export const principles = [
  { title: "Outcomes over activity", body: "Every engagement starts with a measurable operational or product result, not a list of billable tasks." },
  { title: "Security is not a phase", body: "It ships in the first pipeline, not the last sprint. Every system should leave more defensible than we found it." },
  { title: "Everything as code", body: "Infrastructure, pipelines, policies, and documentation stay reviewable, repeatable, and under version control." },
  { title: "Boring reliability", body: "The best deployment is one nobody notices. We optimize for calm operations rather than heroics." },
  { title: "Your team, leveled up", body: "Pairing, training, and handover are deliverables. Your engineers should be stronger when we leave." },
  { title: "Documentation is a feature", body: "Runbooks, diagrams, and decision records ship with every system so future engineers can operate it." },
  { title: "Automate the repetitive", body: "Humans design; machines repeat. Repetitive manual work becomes a tested, observable workflow." },
  { title: "Straight answers", body: "Transparent scope, honest timelines, and a clear no when a tool or approach is the wrong fit." },
];

export const jobs = [
  { id: 1, title: "Senior DevOps Engineer", type: "Full-time", location: "Remote", summary: "Own CI/CD, Kubernetes, observability, and reliability for client delivery systems.", requirements: ["5+ years in DevOps or platform engineering", "Strong Kubernetes and container experience", "Production AWS, Azure, or GCP knowledge", "CI/CD and infrastructure automation"], tags: ["Kubernetes", "Terraform", "Cloud", "CI/CD"] },
  { id: 2, title: "Cloud Architect", type: "Full-time", location: "Remote", summary: "Design secure cloud foundations and lead measured application migration programs.", requirements: ["7+ years in cloud or infrastructure engineering", "Landing zone and network design", "Security and compliance architecture", "Clear technical communication"], tags: ["Well-Architected", "Landing Zone", "Security", "FinOps"] },
  { id: 3, title: "Security Engineer (DevSecOps)", type: "Contract / Full-time", location: "Remote / Hybrid", summary: "Embed security into delivery pipelines, assess applications, and automate control evidence.", requirements: ["DevSecOps or application security experience", "VAPT methodology and manual testing", "SAST, DAST, and supply-chain tooling", "Threat modeling and remediation guidance"], tags: ["DevSecOps", "VAPT", "SAST/DAST", "Threat Modeling"] },
];
