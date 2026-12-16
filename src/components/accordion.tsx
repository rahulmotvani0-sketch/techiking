"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

export function Accordion({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return <div className="space-y-3">{items.map((item, index) => { const expanded = open === index; return <div key={item.question} className={`overflow-hidden rounded-2xl border bg-card transition-colors ${expanded ? "border-ember/30" : "border-line"}`}><h3><button type="button" onClick={() => setOpen(expanded ? null : index)} aria-expanded={expanded} aria-controls={`faq-panel-${index}`} className="flex w-full items-center justify-between gap-6 p-5 text-left font-display text-base font-bold tracking-[-0.025em] text-hi transition-colors hover:text-ember md:p-6 md:text-lg"><span>{item.question}</span><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all ${expanded ? "rotate-45 bg-ember text-white" : "bg-raised text-dim"}`}><Plus size={16} /></span></button></h3><AnimatePresence initial={false}>{expanded && <motion.div id={`faq-panel-${index}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><p className="max-w-3xl px-5 pb-6 text-sm leading-relaxed text-body md:px-6 md:text-base">{item.answer}</p></motion.div>}</AnimatePresence></div>; })}</div>;
}
