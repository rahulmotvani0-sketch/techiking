import type { Metadata } from "next";
import { AlertCircle, ArrowUpRight, Check, ExternalLink, Wrench } from "lucide-react";
import { MagneticButton, Reveal } from "@/components/motion";
import { ProjectImage } from "@/components/project-image";
import { Accent, CtaBand, DisplayHeading, PageHero } from "@/components/ui";
import { projects } from "@/lib/content";

export const metadata: Metadata = { title: "Work", description: "Selected product, cloud, DevOps, and security engagements delivered through the TECHIKING and AL Technovations engineering partnership." };

function isMetric(outcome: string) { const first = outcome.split(" ")[0]; return /\d/.test(first) || /^[A-F]\+$/.test(first); }

export default function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Real work" title={<>Built. Shipped. <Accent>Still running</Accent>.</>} kicker="Selected engineering engagements delivered with our partner AL Technovations—spanning individual products, cloud transformations, and a 130-site operating fleet." />
      <div className="mx-auto max-w-site space-y-24 px-6 py-24 md:space-y-32 md:py-32">
        {projects.map((project, index) => {
          const reversed = index % 2 === 1;
          const metrics = project.outcomes.filter(isMetric);
          const capabilities = project.outcomes.filter((outcome) => !isMetric(outcome));
          return (
            <Reveal key={project.slug} y={36}>
              <article className="grid items-center gap-10 lg:grid-cols-2">
                <div className={`hud-grid relative overflow-hidden border border-line bg-card ${reversed ? "lg:order-2" : ""}`}>
                  <ProjectImage project={project} />
                  <div className="relative flex items-center justify-between border-t border-line px-5 py-3"><p className="font-mono text-[10px] tracking-[0.25em] text-hud/80">{project.sector}</p>{project.url ? <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-ember-soft transition-colors hover:text-ember">Visit live site <ExternalLink size={12} /></a> : <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-dim">Ongoing engagement</p>}</div>
                </div>
                <div className={reversed ? "lg:order-1" : ""}>
                  <p className="font-mono text-[11px] tracking-[0.25em] text-ember-soft">{String(index + 1).padStart(2, "0")} <span className="text-dim">/</span> {project.sector}</p>
                  <h2 className="mt-3 font-display text-3xl font-black uppercase text-hi md:text-4xl">{project.name}</h2>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-dim">{project.tagline}</p>
                  <div className="mt-6 space-y-4"><div className="flex gap-3"><AlertCircle size={16} className="mt-1 shrink-0 text-ember" /><p className="text-sm leading-relaxed text-body"><span className="font-semibold text-hi">Challenge — </span>{project.challenge}</p></div><div className="flex gap-3"><Wrench size={16} className="mt-1 shrink-0 text-hud" /><p className="text-sm leading-relaxed text-body"><span className="font-semibold text-hi">Approach — </span>{project.approach}</p></div></div>
                  {metrics.length > 0 && <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">{metrics.map((metric) => { const [value, ...label] = metric.split(" "); return <div key={metric}><p className="font-mono text-3xl font-medium text-ember md:text-4xl">{value}</p><p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-dim">{label.join(" ") || "outcome"}</p></div>; })}</div>}
                  {capabilities.length > 0 && <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">{capabilities.map((capability) => <li key={capability} className="flex items-center gap-2.5 text-sm text-hi"><Check size={15} className="shrink-0 text-hud" />{capability}</li>)}</ul>}
                  {project.stack.length > 0 && <div className="mt-7 flex flex-wrap gap-2">{project.stack.map((technology) => <span key={technology} className="border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-dim">{technology}</span>)}</div>}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      <section className="border-t border-line bg-raised py-20 text-center"><div className="mx-auto max-w-site px-6"><p className="font-mono text-[11px] uppercase tracking-[0.3em] text-dim">Slot open</p><DisplayHeading className="mt-4">Your project could be <Accent>next</Accent></DisplayHeading><div className="mt-8"><MagneticButton href="/contact" size="lg">Start a project <ArrowUpRight size={16} /></MagneticButton></div></div></section>
      <CtaBand />
    </>
  );
}
