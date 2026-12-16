"use client";

import { ArrowUpRight, Clock3 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { articles, articleCategories } from "@/lib/content";
import { Reveal } from "./motion";

const gradients: Record<string, string> = { DevOps: "from-ember/15", DevSecOps: "from-ember-deep/15", Cloud: "from-hud/15", Security: "from-ember/20", "Web Development": "from-hud/10", "AI & Automation": "from-ember-soft/15" };

export function ResourceBrowser() {
  const [category, setCategory] = useState("All");
  const filtered = category === "All" ? articles : articles.filter((article) => article.category === category);
  return <>
    <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter by category">{["All", ...articleCategories].map((item) => <button type="button" key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${category === item ? "border-ember bg-ember text-white shadow-[0_6px_16px_rgba(54,89,227,0.18)]" : "border-line bg-white/60 text-body hover:border-ember/40 hover:text-ember"}`}>{item}</button>)}</div>
    <p className="sr-only" aria-live="polite">Showing {filtered.length} {filtered.length === 1 ? "article" : "articles"}</p>
    {filtered.length > 0 ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{filtered.map((article, index) => <Reveal key={article.slug} delay={(index % 3) * 0.05} className="h-full"><Link href={`/resources/${article.slug}`} className="group flex h-full flex-col overflow-hidden border border-line bg-card shadow-[0_8px_30px_rgba(20,30,24,0.035)] transition-all hover:-translate-y-1 hover:border-ember/40 hover:shadow-[0_18px_45px_rgba(20,30,24,0.08)]"><div className={`relative overflow-hidden border-b border-line bg-gradient-to-br ${gradients[article.category] || "from-ember/15"} to-transparent p-6`}><div className="hud-grid absolute inset-0 opacity-30" /><p className="relative font-mono text-[10px] uppercase tracking-[0.18em] text-hud">{article.category}</p><p className="relative mt-6 min-h-16 font-display text-2xl font-bold leading-tight tracking-[-0.04em] text-hi">{article.title.split(":")[0]}</p></div><div className="flex flex-1 flex-col p-6"><p className="flex-1 text-sm leading-relaxed text-body">{article.excerpt}</p><div className="mt-6 flex items-center justify-between border-t border-line pt-4"><p className="flex items-center gap-1.5 text-[11px] text-dim"><Clock3 size={12} />{article.readTime}</p><span className="inline-flex items-center gap-1 text-xs font-medium text-ember">Read article <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span></div></div></Link></Reveal>)}</div> : <p className="rounded-2xl border border-line bg-card py-20 text-center text-sm text-dim">No articles in this category yet.</p>}
  </>;
}
