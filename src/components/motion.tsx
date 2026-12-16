"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import type { PointerEvent, ReactNode } from "react";

export function Reveal({ children, className = "", delay = 0, y = 24 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div initial={reduced ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className={className}>
      {children}
    </motion.div>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-ember via-[#7191f4] to-hud" />;
}

const buttonStyles = {
  primary: "bg-ember text-white hover:bg-ember-deep shadow-[0_10px_25px_rgba(54,89,227,0.2)] hover:shadow-[0_14px_32px_rgba(54,89,227,0.28)]",
  ghost: "border border-line bg-white/60 text-hi hover:border-ember/50 hover:bg-white",
};

export function MagneticButton({ href, children, variant = "primary", size = "md", className = "", onClick }: { href: string; children: ReactNode; variant?: "primary" | "ghost"; size?: "sm" | "md" | "lg"; className?: string; onClick?: () => void }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });
  const sizing = size === "lg" ? "px-7 py-3.5 text-[15px]" : size === "sm" ? "px-5 py-2.5 text-sm" : "px-6 py-3 text-sm";
  function move(event: PointerEvent<HTMLSpanElement>) {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(8 * ((event.clientX - rect.left) / rect.width - 0.5));
    y.set(6 * ((event.clientY - rect.top) / rect.height - 0.5));
  }
  return <Link href={href} onClick={onClick} className={`inline-block ${className}`}><motion.span style={{ x: springX, y: springY }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }} className={`inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold transition-all duration-300 ${sizing} ${buttonStyles[variant]}`}>{children}</motion.span></Link>;
}

export function HudScene({ activeIndex = -1 }: { variant?: "hero" | "ambient" | "cluster"; activeIndex?: number }) {
  const reduced = useReducedMotion();
  const nodes = [[160, 52], [264, 94], [294, 202], [228, 296], [112, 302], [38, 214], [56, 104]];
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#f2f4ff]" aria-hidden="true">
      <div className="hud-grid absolute inset-0 opacity-50" />
      <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-ember/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-hud/10 blur-3xl" />
      <svg viewBox="0 0 320 350" className="absolute inset-0 h-full w-full p-8" fill="none">
        <motion.g style={{ transformOrigin: "160px 175px" }} animate={reduced ? undefined : { rotate: 360 }} transition={{ duration: 80, repeat: Infinity, ease: "linear" }}>
          <circle cx="160" cy="175" r="130" stroke="#cfd6e8" strokeDasharray="3 8" />
          <circle cx="160" cy="175" r="92" stroke="#d9dfd3" />
          <polygon points="160,45 273,110 273,240 160,305 47,240 47,110" stroke="#aebceb" />
          {nodes.map(([cx, cy], index) => <g key={index}><line x1="160" y1="175" x2={cx} y2={cy} stroke={activeIndex === index ? "#3659e3" : "#d4dace"} /><circle cx={cx} cy={cy} r={activeIndex === index ? 13 : 9} fill={activeIndex === index ? "#3659e3" : "#fff"} stroke={activeIndex === index ? "#3659e3" : "#8eb9ae"} /><circle cx={cx} cy={cy} r="3" fill={activeIndex === index ? "#fff" : "#078b79"} /></g>)}
        </motion.g>
        <motion.g style={{ transformOrigin: "160px 175px" }} animate={reduced ? undefined : { rotate: -360 }} transition={{ duration: 45, repeat: Infinity, ease: "linear" }}><circle cx="160" cy="175" r="52" fill="#fff" stroke="#bdc9ef" /><circle cx="160" cy="175" r="30" stroke="#a4d4c9" strokeDasharray="2 5" /><circle cx="160" cy="175" r="7" fill="#3659e3" /></motion.g>
      </svg>
      <div className="absolute bottom-5 left-5 rounded-full border border-line bg-white/80 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-dim backdrop-blur">{activeIndex >= 0 ? `Service node 0${activeIndex + 1}` : "Connected delivery system"}</div>
    </div>
  );
}
