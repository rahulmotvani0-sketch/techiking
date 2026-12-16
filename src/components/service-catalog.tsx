"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/services";
import { HudScene, Reveal } from "./motion";
import { HudPanel } from "./ui";

export function ServiceCatalog() {
  const [active, setActive] = useState(-1);
  return <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]"><div className="space-y-3">{services.map((service, index) => <Reveal key={service.slug} delay={index * 0.035} y={16}><Link href={`/services/${service.slug}`} onPointerEnter={() => setActive(index)} onPointerLeave={() => setActive(-1)} onFocus={() => setActive(index)} onBlur={() => setActive(-1)} className={`group flex items-start gap-5 rounded-2xl border p-5 transition-all md:p-6 ${active === index ? "border-ember/30 bg-card shadow-[0_12px_35px_rgba(20,30,24,0.06)]" : "border-line bg-white/40 hover:border-ember/30 hover:bg-card"}`}><span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl font-mono text-xs transition-colors ${active === index ? "bg-ember text-white" : "bg-raised text-ember"}`}>{service.num}</span><div className="flex-1"><h2 className="flex items-center gap-2 font-display text-xl font-bold tracking-[-0.035em] text-hi">{service.name}<ArrowUpRight size={16} className="text-dim opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember group-hover:opacity-100" /></h2><p className="mt-2 max-w-xl text-sm leading-relaxed text-body">{service.positioning}</p><p className="mt-3 font-mono text-[10px] uppercase tracking-[0.15em] text-dim">{service.deliverables.weeks} weeks · {service.tag}</p></div></Link></Reveal>)}</div><div className="hidden lg:block"><div className="sticky top-28"><HudPanel label={active >= 0 ? `${services[active].name} // Connected view` : "Your connected engineering system"} bodyClassName="!p-0"><div className="relative h-[460px] w-full overflow-hidden rounded-b-[22px]"><HudScene variant="cluster" activeIndex={active} /></div></HudPanel><p className="mt-4 text-center text-xs text-dim">Hover or focus a service to explore its place in the system.</p></div></div></div>;
}
