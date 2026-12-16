import type { ReactNode } from "react";
import { PageHero } from "./ui";

export type LegalSection = { title: string; body: ReactNode };

export function LegalDocument({ eyebrow, title, description, updated, sections }: { eyebrow: string; title: string; description: string; updated: string; sections: LegalSection[] }) {
  return <><PageHero titleSize="lg" eyebrow={eyebrow} title={title} kicker={description}><p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-dim">Last updated // {updated}</p></PageHero><div className="mx-auto max-w-4xl px-6 py-20"><div className="space-y-12">{sections.map((section, index) => <section key={section.title} className="border-b border-line pb-10 last:border-0"><p className="font-mono text-[10px] tracking-[0.25em] text-ember">CLAUSE.{String(index + 1).padStart(2, "0")}</p><h2 className="mt-3 font-display text-2xl font-extrabold uppercase text-hi">{section.title}</h2><div className="mt-4 space-y-4 text-base leading-relaxed text-body">{section.body}</div></section>)}</div><p className="mt-10 border border-line bg-card p-5 text-sm leading-relaxed text-body">Questions about this document can be sent to <a href="mailto:hello@techiking.com" className="text-ember-soft underline decoration-ember/40">hello@techiking.com</a>.</p></div></>;
}
