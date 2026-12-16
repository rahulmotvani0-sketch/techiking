import type { Metadata } from "next";
import { AlertCircle, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Accordion } from "@/components/accordion";
import { MagneticButton, Reveal } from "@/components/motion";
import { CtaBand, HudPanel, PageHero, Section, TerminalBlock } from "@/components/ui";
import { getService, services } from "@/lib/services";

export function generateStaticParams() { return services.map((service) => ({ slug: service.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return { title: service.name, description: service.positioning, alternates: { canonical: `/services/${service.slug}` } };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const related = service.related.map(getService).filter((item) => item !== undefined);
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "Service", name: service.name, description: service.positioning, serviceType: service.name, provider: { "@type": "Organization", name: "TECHIKING", url: "https://techiking.com" }, areaServed: "Worldwide" },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: service.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        titleSize="lg"
        breadcrumb={<nav className="font-mono text-[11px] uppercase tracking-[0.2em] text-dim" aria-label="Breadcrumb"><Link href="/services" className="hover:text-hi">Services</Link> <span className="text-ember">/</span> {service.tag}</nav>}
        eyebrow={<>{service.num} <span className="text-dim">/</span> {service.tag} <span className="text-dim">·</span> {service.deliverables.weeks} WEEKS</>}
        title={service.name}
        kicker={service.intro}
        strip={<HudPanel label={`${service.tag}.LIVE`} className="w-fit max-w-full bg-card/75 backdrop-blur-sm" bodyClassName="!p-4"><TerminalBlock lines={service.terminal} className="!border-0" /></HudPanel>}
      >
        <div className="mt-9 flex flex-wrap gap-4"><MagneticButton href={`/contact?service=${encodeURIComponent(service.name)}`} size="lg">Book a 30-min fit call</MagneticButton><MagneticButton href="/work" variant="ghost" size="lg">See our work</MagneticButton></div>
      </PageHero>
      <Section eyebrow="Without it" title="What goes wrong"><div className="grid gap-4 md:grid-cols-2">{service.problems.map((problem, index) => <Reveal key={problem} delay={index * 0.04}><div className="flex h-full items-start gap-4 rounded-2xl border border-ember/20 bg-ember/5 p-5"><AlertCircle size={18} className="mt-0.5 shrink-0 text-ember" /><p className="text-sm leading-relaxed text-body">{problem}</p></div></Reveal>)}</div></Section>
      <Section eyebrow="With us" title={`What we deliver in ${service.deliverables.weeks} weeks`} className="border-y bg-raised"><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{service.deliverables.items.map((item, index) => <Reveal key={item} delay={index * 0.04}><div className="flex h-full items-start gap-4 border border-line bg-card p-5"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-hud" /><p className="text-sm leading-relaxed text-hi">{item}</p></div></Reveal>)}</div></Section>
      <Section eyebrow="The route" title="How it runs"><ol className="grid gap-x-8 gap-y-10 md:grid-cols-2">{service.process.map((step, index) => <Reveal key={step.title} delay={index * 0.04}><li className="flex gap-5"><span className="font-mono text-2xl font-medium text-ember">{String(index + 1).padStart(2, "0")}</span><div><h3 className="font-display text-base font-extrabold uppercase text-hi">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-body">{step.description}</p></div></li></Reveal>)}</ol></Section>
      <Section eyebrow="In scope" title="Capabilities" className="border-t"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{service.capabilities.map((capability, index) => <Reveal key={capability.title} delay={(index % 4) * 0.04}><div className="h-full border border-line bg-card p-5 transition-colors hover:border-ember/40"><h3 className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-ember-soft">{capability.title}</h3><p className="mt-2 text-sm leading-relaxed text-body">{capability.description}</p></div></Reveal>)}</div><div className="mt-10 flex flex-wrap gap-2">{service.tools.map((tool) => <span key={tool} className="border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-dim">{tool}</span>)}</div></Section>
      <Section eyebrow="Straight answers" title="Frequently asked questions" className="border-y bg-raised"><Accordion items={service.faqs} /></Section>
      <Section eyebrow="Keep exploring" title="Related services"><div className="grid gap-5 md:grid-cols-3">{related.map((item) => <Link key={item.slug} href={`/services/${item.slug}`} className="group border border-line bg-card p-6 transition-colors hover:border-ember/50"><p className="font-mono text-[10px] tracking-[0.25em] text-ember-soft">{item.num} / {item.tag}</p><h3 className="mt-3 font-display text-xl font-extrabold uppercase text-hi">{item.name}</h3><p className="mt-3 text-sm leading-relaxed text-body">{item.positioning}</p><p className="mt-5 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.18em] text-dim group-hover:text-ember">View service <ArrowUpRight size={12} /></p></Link>)}</div></Section>
      <CtaBand />
    </>
  );
}
