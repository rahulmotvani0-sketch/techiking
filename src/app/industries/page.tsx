import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { Accent, CtaBand, HudPanel, PageHero } from "@/components/ui";
import { industries } from "@/lib/content";
import { getService } from "@/lib/services";

export const metadata: Metadata = { title: "Industries", description: "DevOps, cloud, and security engineering for SaaS, FinTech, e-commerce, healthcare, and other regulated teams." };

export default function IndustriesPage() {
  return <><PageHero eyebrow="Industries" title={<>Your sector. <Accent>Our terrain</Accent>.</>} kicker="Four kinds of teams need these capabilities again and again. Find yours—and what we'd deploy first." /><div className="mx-auto max-w-site space-y-24 px-6 py-24 md:py-32">{industries.map((industry, index) => { const related = industry.services.map(getService).filter((service) => service !== undefined); return <Reveal key={industry.id} y={32}><section id={industry.id} aria-labelledby={`industry-${industry.id}`} className="scroll-mt-24"><div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]"><div><p className="font-mono text-[11px] tracking-[0.25em] text-ember-soft">SECTOR.{String(index + 1).padStart(2, "0")}</p><h2 id={`industry-${industry.id}`} className="mt-3 font-display text-2xl font-black uppercase text-hi md:text-3xl">{industry.name}</h2><p className="mt-4 leading-relaxed text-body">{industry.who}</p><div className="mt-6 flex flex-wrap gap-2">{related.map((service) => <Link key={service.slug} href={`/services/${service.slug}`} className="inline-flex items-center gap-1 border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-body transition-colors hover:border-ember hover:text-hi">{service.name} <ArrowUpRight size={11} /></Link>)}</div></div><div className="grid gap-4 sm:grid-cols-2"><HudPanel label="PAIN.SIGNALS"><ul className="space-y-2.5">{industry.pains.map((pain) => <li key={pain} className="flex items-start gap-2.5 text-sm leading-relaxed text-body"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />{pain}</li>)}</ul></HudPanel><HudPanel label="WE.DEPLOY"><ul className="space-y-2.5">{industry.implement.map((item) => <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-body"><span className="mt-0.5 shrink-0 font-mono text-hud">▸</span>{item}</li>)}</ul></HudPanel></div></div></section></Reveal>; })}</div><CtaBand /></>;
}
