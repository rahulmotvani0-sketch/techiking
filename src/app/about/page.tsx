import type { Metadata } from "next";
import { ArrowUpRight, BookOpenCheck, Check, Gauge, GitBranch, MapPin, Scale, ShieldCheck, Sparkles, Target, UserCheck } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { Accent, CtaBand, HudPanel, PageHero, Section } from "@/components/ui";
import { jobs, principles } from "@/lib/content";
import { partner, site } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: "TECHIKING and AL Technovations partner to deliver product, DevOps, cloud, and security engineering with durable systems and knowledge transfer." };

const principleIcons = [Target, ShieldCheck, GitBranch, Gauge, UserCheck, BookOpenCheck, Sparkles, Scale];
const stack: Record<string, string[]> = {
  "Cloud platforms": ["AWS", "Azure", "GCP", "DigitalOcean"],
  "DevOps & CI/CD": ["Kubernetes", "Docker", "Jenkins", "GitHub Actions", "GitLab CI", "Argo CD"],
  "Infrastructure as code": ["Terraform", "Ansible", "CloudFormation", "Helm"],
  Security: ["Vault", "Trivy", "SonarQube", "OWASP ZAP", "Burp Suite"],
  Observability: ["Prometheus", "Grafana", "Loki", "OpenTelemetry", "CloudWatch"],
  "Languages & frameworks": ["Python", "Node.js", "React", "Next.js", "Go", "Bash"],
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={<>A focused practice with <Accent>zero tolerance</Accent> for fragile systems</>}
        aside={<HudPanel label="ORG.RECORD"><ul className="space-y-4 font-mono text-sm"><li className="flex items-center justify-between border-b border-line pb-3"><span className="text-dim">MODEL</span><span className="text-hi">Senior engineering</span></li><li className="flex items-center justify-between border-b border-line pb-3"><span className="text-dim">BASE</span><span className="flex items-center gap-1.5 text-hi"><MapPin size={13} className="text-ember" />Remote-first</span></li><li className="flex items-center justify-between border-b border-line pb-3"><span className="text-dim">OPERATES</span><span className="text-hi">Worldwide</span></li><li className="flex items-center justify-between gap-4 border-b border-line pb-3"><span className="text-dim">PARTNER</span><a href={partner.url} target="_blank" rel="noopener noreferrer" className="text-right text-ember-soft hover:text-ember">{partner.name}</a></li><li className="flex items-center justify-between gap-4"><span className="text-dim">CONTACT</span><a href={`mailto:${site.email}`} className="text-ember-soft hover:text-ember">{site.email}</a></li></ul></HudPanel>}
      >
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-body"><p>{site.name} was formed around a simple observation: most delivery problems are not tool problems—they are systems problems. Slow releases, surprise cloud bills, and stressful audits usually trace back to infrastructure that grew without an operating design.</p><p>That is the work we take on. Engineers take a delivery flow apart, rebuild it as code, wire security into each stage, and hand the system back with the documentation and operating habits it needs.</p><p>We stay focused on senior implementation and knowledge transfer. No unnecessary account layers, no proprietary lock-in, and no mysterious black box between your team and production.</p><p>Through our engineering partnership with <a href={partner.url} target="_blank" rel="noopener noreferrer" className="font-medium text-ember underline decoration-ember/30 underline-offset-4 hover:text-ember-deep">{partner.name}</a>, we combine product, DevOps, cloud, and security expertise in one coordinated delivery team. Our clients benefit from broader technical coverage without fragmented ownership.</p></div>
      </PageHero>
      <Section eyebrow="Operating principles" title="How we run" kicker="Eight rules that decide how we build, scope, communicate, and hand over."><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{principles.map((principle, index) => { const Icon = principleIcons[index]; return <Reveal key={principle.title} delay={(index % 4) * 0.04} className="h-full"><div className="h-full border border-line bg-card p-6 transition-colors hover:border-ember/40"><Icon size={20} className="text-ember" /><h3 className="mt-4 font-display text-sm font-extrabold uppercase leading-snug text-hi">{principle.title}</h3><p className="mt-2 text-sm leading-relaxed text-body">{principle.body}</p></div></Reveal>; })}</div></Section>
      <Section eyebrow="Working toolkit" title="Technology follows the problem" kicker="We use proven, supportable tools and choose the smallest stack that meets your reliability, security, and team requirements." className="border-y bg-raised"><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{Object.entries(stack).map(([category, tools], index) => <Reveal key={category} delay={index * 0.04}><HudPanel label={category.replaceAll(" ", ".").toUpperCase()} className="h-full"><ul className="space-y-2.5">{tools.map((tool) => <li key={tool} className="flex items-center gap-2 text-sm text-body"><Check size={14} className="text-hud" />{tool}</li>)}</ul></HudPanel></Reveal>)}</div></Section>
      <section id="careers" className="scroll-mt-20"><Section eyebrow="Careers" title="Do the best work of your career" kicker="We look for engineers who explain trade-offs clearly, care about operability, and leave systems better understood than they found them."><div className="space-y-5">{jobs.map((job, index) => <Reveal key={job.id} delay={index * 0.05}><article className="border border-line bg-card p-6 md:p-8"><div className="grid gap-7 lg:grid-cols-[1fr_1fr_auto] lg:items-start"><div><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember-soft">OPEN.ROLE // 0{job.id}</p><h3 className="mt-3 font-display text-2xl font-extrabold uppercase text-hi">{job.title}</h3><p className="mt-2 font-mono text-[11px] uppercase tracking-[0.15em] text-dim">{job.type} · {job.location}</p><p className="mt-4 max-w-xl text-sm leading-relaxed text-body">{job.summary}</p><div className="mt-5 flex flex-wrap gap-2">{job.tags.map((tag) => <span key={tag} className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase text-dim">{tag}</span>)}</div></div><div><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-hud">What you&apos;ll bring</p><ul className="mt-3 space-y-2">{job.requirements.map((requirement) => <li key={requirement} className="flex items-start gap-2 text-sm leading-relaxed text-body"><Check size={14} className="mt-0.5 shrink-0 text-hud" />{requirement}</li>)}</ul></div><div><Link href={`/contact?role=${encodeURIComponent(job.title)}`} className="inline-flex items-center gap-2 rounded-full border border-ember px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em] text-ember-soft transition-colors hover:bg-ember hover:text-white">Apply now <ArrowUpRight size={14} /></Link></div></div></article></Reveal>)}</div><p className="mt-6 text-sm leading-relaxed text-dim">Role availability can change. Submitting an application through the contact form creates an inquiry for review; it does not create an applicant account.</p></Section></section>
      <CtaBand />
    </>
  );
}
