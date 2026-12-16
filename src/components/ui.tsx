import type { ReactNode } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { MagneticButton, Reveal } from "./motion";

export function Accent({ children }: { children: ReactNode }) { return <span className="text-ember">{children}</span>; }

export function DisplayHeading({ as: Tag = "h2", size = "lg", className = "", children }: { as?: "h1" | "h2" | "h3"; size?: "md" | "lg" | "xl"; className?: string; children: ReactNode }) {
  const sizes = size === "xl" ? "text-[2.7rem] sm:text-6xl lg:text-[4.5rem]" : size === "md" ? "text-3xl md:text-4xl" : "text-4xl md:text-[3.4rem]";
  return <Tag className={`font-display font-extrabold leading-[1.04] tracking-[-0.045em] text-hi ${sizes} ${className}`}>{children}</Tag>;
}

export function Section({ id, eyebrow, title, kicker, className = "", children }: { id?: string; eyebrow: string; title: ReactNode; kicker?: string; className?: string; children: ReactNode }) {
  return <section id={id} className={`relative border-line ${className}`}><div className="mx-auto max-w-site px-6 py-20 md:py-28"><Reveal><p className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ember"><span className="h-px w-7 bg-ember" />{eyebrow}</p><DisplayHeading className="mt-5 max-w-3xl">{title}</DisplayHeading>{kicker && <p className="mt-5 max-w-2xl text-base leading-relaxed text-body md:text-lg">{kicker}</p>}</Reveal><div className="mt-12">{children}</div></div></section>;
}

export function HudPanel({ label, children, className = "", bodyClassName = "" }: { label?: string; children: ReactNode; className?: string; bodyClassName?: string }) {
  return <div className={`hud-frame overflow-hidden border border-line bg-card ${className}`}>{label && <div className="flex items-center gap-2 border-b border-line bg-[#fafbf8] px-5 py-3.5"><span className="h-2 w-2 rounded-full bg-hud" aria-hidden="true" /><p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-dim">{label}</p></div>}<div className={`p-5 md:p-6 ${bodyClassName}`}>{children}</div></div>;
}

export function PageHero({ eyebrow, title, kicker, breadcrumb, children, aside, strip, titleSize = "xl" }: { eyebrow?: ReactNode; title: ReactNode; kicker?: string; breadcrumb?: ReactNode; children?: ReactNode; aside?: ReactNode; strip?: ReactNode; titleSize?: "lg" | "xl" }) {
  return <div className="relative overflow-hidden border-b border-line bg-[#f7f8f4]"><div className="hud-grid absolute inset-0 opacity-35" /><div className="absolute -right-24 top-10 h-96 w-96 rounded-full bg-ember/[0.08] blur-3xl" /><div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-hud/[0.07] blur-3xl" /><div className="relative mx-auto max-w-site px-6 pb-20 pt-36 md:pb-24 md:pt-40">{breadcrumb && <Reveal y={12} className="mb-8">{breadcrumb}</Reveal>}<div className={aside ? "grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]" : undefined}><div className="min-w-0">{eyebrow && <Reveal y={14}><div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ember">{eyebrow}</div></Reveal>}<Reveal delay={0.08}><DisplayHeading as="h1" size={titleSize} className="mt-5 max-w-4xl">{title}</DisplayHeading></Reveal>{kicker && <Reveal delay={0.16}><p className="mt-6 max-w-2xl text-lg leading-relaxed text-body">{kicker}</p></Reveal>}{children && <Reveal delay={0.22}>{children}</Reveal>}</div>{aside && <Reveal delay={0.2} className="hidden lg:block">{aside}</Reveal>}</div>{strip && <Reveal delay={0.26} className="mt-12 hidden md:block">{strip}</Reveal>}</div></div>;
}

export function TerminalBlock({ lines, className = "" }: { lines: { cmd: string; out: string }[]; className?: string }) {
  return <div className={`dark-terminal rounded-2xl border border-line bg-[#111713] p-5 font-mono text-xs shadow-xl ${className}`}><div className="mb-4 flex items-center justify-between"><div className="flex gap-1.5" aria-hidden="true"><span className="h-2 w-2 rounded-full bg-[#ff8c78]" /><span className="h-2 w-2 rounded-full bg-[#f3cf68]" /><span className="h-2 w-2 rounded-full bg-[#68d6c1]" /></div><span className="text-[9px] uppercase tracking-[0.18em] text-dim">workflow.log</span></div><div className="space-y-3">{lines.map((line) => <div key={`${line.cmd}-${line.out}`}><p className="break-all text-hi"><span className="mr-2 text-ember">$</span>{line.cmd}</p><p className="mt-1 text-hud">{line.out}</p></div>)}</div></div>;
}

export function CtaBand() {
  return <section className="px-4 py-6 md:px-6 md:py-10"><div className="cta-panel relative mx-auto max-w-[1400px] overflow-hidden rounded-[30px] bg-[#111713]"><div className="hud-grid absolute inset-0 opacity-20" /><div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-ember/20 blur-3xl" /><div className="relative grid items-center gap-10 px-7 py-16 md:px-14 md:py-20 lg:grid-cols-[1.25fr_.75fr]"><Reveal><p className="font-mono text-[11px] uppercase tracking-[0.2em] text-hud">Ready when you are</p><DisplayHeading size="lg" className="mt-5 max-w-3xl">Make your next release the calmest one yet.</DisplayHeading><p className="mt-5 max-w-xl text-lg leading-relaxed text-body">Bring the bottleneck. Leave the 30-minute call with a practical next step from an engineer.</p></Reveal><Reveal delay={0.1}><div className="flex flex-wrap gap-3 lg:justify-end"><MagneticButton href="/contact" size="lg">Book a strategy call <ArrowUpRight size={16} /></MagneticButton><MagneticButton href="/services" variant="ghost" size="lg" className="[&_span]:border-white/20 [&_span]:bg-white/5 [&_span]:text-white">Explore services</MagneticButton></div></Reveal></div></div></section>;
}

export function CheckList({ items, className = "" }: { items: string[]; className?: string }) { return <ul className={`space-y-2.5 ${className}`}>{items.map((item) => <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-body"><Check size={15} className="mt-0.5 shrink-0 text-hud" aria-hidden="true" />{item}</li>)}</ul>; }
export function InlineLink({ href, children }: { href: string; children: ReactNode }) { return <Link href={href} className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-dim transition-colors hover:text-ember">{children}<ArrowUpRight size={13} /></Link>; }
