"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/site";
import { Brand } from "./brand";
import { MagneticButton } from "./motion";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const open = openPathname === pathname;
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 24); onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenPathname(null); }; window.addEventListener("keydown", onKey); return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); }; }, [open]);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <div className={`mx-auto flex h-[68px] max-w-site items-center justify-between rounded-2xl border px-4 transition-all duration-300 md:px-5 ${scrolled || open ? "border-line bg-white/90 shadow-[0_12px_35px_rgba(25,35,28,0.08)] backdrop-blur-xl" : "border-transparent bg-white/60 backdrop-blur-md"}`}>
        <Brand />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">{navigation.map((item) => { const active = pathname === item.href || pathname.startsWith(`${item.href}/`); return <div className="group relative" key={item.href}><Link href={item.href} className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${active ? "bg-ember/[0.08] text-ember" : "text-body hover:bg-black/[0.035] hover:text-hi"}`}>{item.name}{item.children && <ChevronDown size={13} className="text-dim transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />}</Link>{item.children && <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"><div className="w-72 rounded-2xl border border-line bg-white p-2 shadow-[0_24px_60px_rgba(25,35,28,0.15)]">{item.children.map((child) => <Link key={child.href} href={child.href} className="block rounded-xl px-4 py-2.5 text-[13px] text-body transition-colors hover:bg-ember/[0.06] hover:text-ember">{child.name}</Link>)}</div></div>}</div>; })}</nav>
        <div className="hidden lg:block"><MagneticButton href="/contact" size="sm">Book a call</MagneticButton></div>
        <button type="button" onClick={() => setOpenPathname((value) => (value === pathname ? null : pathname))} className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-white text-hi lg:hidden" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
      <AnimatePresence>{open && <motion.nav id="mobile-navigation" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }} className="fixed inset-x-3 bottom-3 top-[84px] z-40 overflow-y-auto rounded-2xl border border-line bg-base/[0.98] p-6 shadow-2xl backdrop-blur-xl md:inset-x-6 lg:hidden" aria-label="Mobile"><div className="flex flex-col gap-1">{navigation.map((item, index) => <motion.div key={item.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.035 * index }}><Link href={item.href} className="block border-b border-line py-4 font-display text-2xl font-bold tracking-[-0.04em] text-hi hover:text-ember">{item.name}</Link>{item.children && <div className="grid grid-cols-2 gap-2 py-4">{item.children.map((child) => <Link key={child.href} href={child.href} className="rounded-lg bg-white p-3 text-xs leading-snug text-body shadow-sm">{child.name}</Link>)}</div>}</motion.div>)}<div className="mt-7"><MagneticButton href="/contact" size="lg">Book a strategy call</MagneticButton></div></div></motion.nav>}</AnimatePresence>
    </header>
  );
}
