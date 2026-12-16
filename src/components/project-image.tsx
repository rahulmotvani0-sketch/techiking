"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import type { Project } from "@/lib/content";

export function ProjectImage({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="relative flex h-72 items-center justify-center"><p className="px-8 text-center font-display text-4xl font-black uppercase leading-none text-hi">{project.name.split(" ")[0]}<span className="text-ember">.</span></p></div>;
  return <div className={project.logoScale === "compact" ? "relative flex h-72 items-center justify-center" : undefined}><img src={project.image} alt={`${project.name} — ${project.tagline}`} loading="lazy" onError={() => setFailed(true)} className={project.logoScale === "compact" ? "relative max-h-16 w-auto" : "relative mx-auto h-72 w-full object-contain p-10"} /></div>;
}
