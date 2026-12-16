import { ArrowRight, ArrowUpRight, CalendarCheck, Check, FileCode2, ShieldCheck, Sparkles, Users } from "lucide-react";
import Link from "next/link";
import { MagneticButton, Reveal } from "@/components/motion";
import { Accent, CtaBand, HudPanel, Section, TerminalBlock } from "@/components/ui";
import { industries, projects } from "@/lib/content";
import { services } from "@/lib/services";
import { partner, technologies } from "@/lib/site";

/* eslint-disable @next/next/no-img-element */

function Hero() {
  const stages = [
    { num: "01", title: "Code & commit", detail: "A clear, reviewable workflow", icon: FileCode2 },
    { num: "02", title: "Test & verify", detail: "Fast feedback on every change", icon: Check },
    { num: "03", title: "Secure & observe", detail: "Controls and telemetry included", icon: ShieldCheck },
    { num: "04", title: "Release & hand over", detail: "Repeatable delivery your team owns", icon: CalendarCheck },
  ];
  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="hud-grid absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="absolute -right-32 top-10 h-[500px] w-[500px] rounded-full bg-ember/[0.08] blur-3xl" aria-hidden="true" />
      <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-hud/[0.07] blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-site items-center gap-16 px-6 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
        <div>
          <Reveal y={18}><p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-ember shadow-sm"><span className="h-2 w-2 rounded-full bg-hud" />Cloud-native engineering, end to end</p></Reveal>
          <Reveal delay={0.1}><h1 className="mt-7 max-w-3xl font-display text-[2.85rem] font-extrabold leading-[0.99] tracking-[-0.055em] text-hi sm:text-6xl lg:text-[4.7rem]">Build faster.<br />Run calmer.<br /><Accent>Stay secure.</Accent></h1></Reveal>
          <Reveal delay={0.22}><p className="mt-7 max-w-xl text-lg leading-relaxed text-body">DevOps, cloud, and security engineering for teams that want reliable delivery without adding operational complexity. Designed with your engineers, owned by your team.</p></Reveal>
          <Reveal delay={0.32}><div className="mt-9 flex flex-wrap items-center gap-3"><MagneticButton href="/contact" size="lg">Book a strategy call <ArrowUpRight size={17} /></MagneticButton><MagneticButton href="/work" variant="ghost" size="lg">Explore our work <ArrowRight size={16} /></MagneticButton></div></Reveal>
          <Reveal delay={0.4}><div className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-6">{[{ value: "Senior", label: "Engineers throughout" }, { value: "100%", label: "Ownership handover" }, { value: "Built-in", label: "Security from day one" }].map((item) => <div key={item.value}><p className="font-display text-lg font-bold tracking-[-0.03em] text-hi">{item.value}</p><p className="mt-1 text-xs leading-relaxed text-dim">{item.label}</p></div>)}</div></Reveal>
        </div>
        <Reveal delay={0.18} className="relative lg:pl-4">
          <div className="absolute -inset-5 rotate-3 rounded-[32px] bg-ember/[0.08]" aria-hidden="true" />
          <div className="dark-terminal relative overflow-hidden rounded-[28px] border border-white/10 bg-[#111713] p-5 shadow-[0_30px_70px_rgba(20,30,24,0.2)] md:p-7">
            <div className="flex items-center justify-between border-b border-line pb-5"><div><p className="font-mono text-[9px] uppercase tracking-[0.2em] text-hud">Reference architecture</p><h2 className="mt-2 font-display text-xl font-bold tracking-[-0.035em] text-hi">Your delivery system</h2></div><span className="rounded-full border border-line px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.15em] text-dim">End to end</span></div>
            <div className="mt-5 space-y-3">{stages.map((stage) => <div key={stage.num} className="flex items-center gap-4 rounded-2xl border border-line bg-white/[0.035] p-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ember/15 text-ember"><stage.icon size={18} /></span><div className="min-w-0 flex-1"><p className="text-sm font-medium text-hi">{stage.title}</p><p className="mt-1 text-xs text-dim">{stage.detail}</p></div><span className="font-mono text-[10px] text-hud">{stage.num}</span></div>)}</div>
            <div className="mt-5 flex items-center justify-between rounded-2xl bg-hud/10 p-4"><p className="text-xs text-hi">Documented. Observable. Transferable.</p><Check size={17} className="text-hud" /></div>
          </div>
          <div className="float-slow absolute -bottom-7 -right-3 hidden items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-[0_18px_45px_rgba(20,30,24,0.14)] sm:flex"><span className="grid h-10 w-10 place-items-center rounded-xl bg-ember/10 text-ember"><ShieldCheck size={20} /></span><div><p className="text-xs font-semibold text-hi">Security included</p><p className="mt-0.5 text-[10px] text-dim">Not a final-stage add-on</p></div></div>
        </Reveal>
      </div>
    </section>
  );
}

function TechnologyMarquee() {
  return (
    <div className="overflow-hidden border-y border-line py-5" aria-label={`Technologies: ${technologies.join(", ")}`}>
      <div className="marquee-track flex w-max items-center" style={{ "--marquee-duration": "45s" } as React.CSSProperties} aria-hidden="true">
        {[...technologies, ...technologies].map((technology, index) => <span key={`${technology}-${index}`} className="flex items-center font-mono text-sm tracking-[0.25em] text-dim"><span className="px-6">{technology}</span><span className="text-ember">·</span></span>)}
      </div>
    </div>
  );
}

function PartnershipSection() {
  return (
    <section className="px-6 py-10" aria-labelledby="partnership-title">
      <Reveal>
        <div className="mx-auto grid max-w-site items-center gap-8 rounded-[28px] border border-line bg-white p-7 shadow-[0_16px_45px_rgba(20,30,24,0.05)] md:p-10 lg:grid-cols-[.8fr_1.2fr]">
          <div className="flex flex-wrap items-center gap-5">
            <div><p className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim">Engineering partnership</p><p className="mt-2 font-display text-2xl font-extrabold tracking-[-0.045em] text-hi">TECHI<span className="px-0.5 text-ember">/</span>KING</p></div>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-raised font-display text-lg text-dim" aria-hidden="true">×</span>
            <a href={partner.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-2xl border border-line px-4 py-3 transition-colors hover:border-ember/30">
              <img src={partner.logo} alt={`${partner.name} logo`} className="h-9 w-auto object-contain" />
              <span className="font-display text-sm font-bold tracking-[-0.025em] text-hi group-hover:text-ember">AL Technovations</span>
            </a>
          </div>
          <div className="lg:border-l lg:border-line lg:pl-10">
            <h2 id="partnership-title" className="font-display text-2xl font-bold tracking-[-0.04em] text-hi md:text-3xl">One partnership. Broader engineering depth.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-body md:text-base">TECHIKING partners with AL Technovations to combine product engineering, DevOps, cloud, and security expertise. You get one coordinated delivery team, shared technical standards, and clear ownership from architecture through production handover.</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3"><a href={partner.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ember hover:text-ember-deep">Meet our partner <ArrowUpRight size={14} /></a><span className="text-xs text-dim">Coordinated delivery · Combined expertise · Full handover</span></div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function ServicesSection() {
  return (
    <Section id="services" eyebrow="What we deliver" title="Engineering that ships" kicker="Seven disciplines, one team. Every engagement ends with systems your engineers can run without us." className="hud-grid">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <Reveal key={service.slug} delay={(index % 3) * 0.06} className="h-full">
            <Link href={`/services/${service.slug}`} className="group flex h-full flex-col border border-line bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ember/50">
              <p className="font-mono text-[11px] font-medium tracking-[0.25em] text-ember-soft">{service.num} <span className="text-dim">/</span> {service.tag}</p>
              <h3 className="mt-4 font-display text-xl font-extrabold uppercase leading-tight text-hi">{service.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-body">{service.positioning}</p>
              <p className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-dim transition-colors group-hover:text-ember">View details <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></p>
            </Link>
          </Reveal>
        ))}
        <Reveal delay={0.12} className="h-full"><Link href="/services" className="flex h-full min-h-[240px] flex-col items-start justify-between rounded-[20px] border border-ember/40 bg-ember/5 p-7 transition-colors hover:bg-ember/10"><p className="font-mono text-[11px] tracking-[0.25em] text-ember-soft">FULL CATALOG</p><p className="font-display text-2xl font-extrabold uppercase leading-tight text-hi">Explore all<br />services <span className="text-ember">→</span></p></Link></Reveal>
      </div>
    </Section>
  );
}

function WhySection() {
  return (
    <Section id="why-us" eyebrow="Why we're different" title="No juniors. No lock-in. No surprises." kicker="Every claim below is a working practice, not a slogan—you'll see each one in your first two weeks.">
      <div className="grid gap-5 md:grid-cols-6">
        <Reveal className="md:col-span-4"><HudPanel label="CREW.MANIFEST" className="h-full"><div className="flex items-start gap-5"><Users size={28} className="mt-1 shrink-0 text-ember" /><div><h3 className="font-display text-xl font-extrabold uppercase text-hi">Senior engineers only</h3><p className="mt-3 max-w-xl leading-relaxed text-body">The people on your kickoff call are the people in your repositories. No handoff to a delivery bench, no layers of account management, and no learning curve billed to your project.</p><div className="mt-5 flex flex-wrap gap-2">{["Architecture", "Implementation", "Enablement"].map((item) => <span key={item} className="border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-dim">{item}</span>)}</div></div></div></HudPanel></Reveal>
        <Reveal delay={0.08} className="md:col-span-2"><HudPanel label="OWNERSHIP.CFG" className="h-full"><FileCode2 size={26} className="text-hud" /><h3 className="mt-5 font-display text-lg font-extrabold uppercase text-hi">You own everything</h3><p className="mt-3 text-sm leading-relaxed text-body">Your repositories, cloud accounts, pipelines, documentation, and credentials. No proprietary control plane and no exit ransom.</p></HudPanel></Reveal>
        <Reveal delay={0.04} className="md:col-span-3"><HudPanel label="DELIVERY.WINDOW" className="h-full"><CalendarCheck size={26} className="text-ember" /><h3 className="mt-5 font-display text-lg font-extrabold uppercase text-hi">Fixed scope. Visible progress.</h3><p className="mt-3 text-sm leading-relaxed text-body">A written plan, named deliverables, weekly technical demos, and a backlog that makes trade-offs explicit. You always know what is shipping next.</p></HudPanel></Reveal>
        <Reveal delay={0.1} className="md:col-span-3"><HudPanel label="SECURITY.POSTURE" className="h-full"><ShieldCheck size={26} className="text-hud" /><h3 className="mt-5 font-display text-lg font-extrabold uppercase text-hi">Secure by default</h3><p className="mt-3 text-sm leading-relaxed text-body">Identity, secrets, scanning, policy, and audit evidence are designed into the first working slice—not retrofitted before a launch or audit.</p></HudPanel></Reveal>
      </div>
    </Section>
  );
}

const process = [
  { num: "01", title: "Diagnose", body: "We map your delivery flow, cloud architecture, risks, and baseline metrics. You get a prioritized plan before implementation begins.", output: "Current-state map + target plan" },
  { num: "02", title: "Build the first slice", body: "We ship a thin, production-grade vertical slice early, proving the architecture and giving your team something concrete to review.", output: "Working pipeline + infrastructure" },
  { num: "03", title: "Harden & scale", body: "Security, observability, rollback, testing, and documentation expand across the agreed workloads in controlled increments.", output: "Repeatable operating system" },
  { num: "04", title: "Transfer ownership", body: "We pair with your engineers, rehearse incidents and releases, and close every knowledge gap before the engagement ends.", output: "Runbooks + confident operators" },
];

function ProcessSection() {
  return (
    <Section eyebrow="The 90-day route" title="From fragile to repeatable" kicker="A concrete operating model with technical output at every stage—not an endless discovery engagement." className="border-y bg-raised">
      <div className="grid gap-10 lg:grid-cols-[1.35fr_.65fr]">
        <ol className="grid gap-x-8 gap-y-10 md:grid-cols-2">{process.map((step, index) => <Reveal key={step.num} delay={index * 0.05}><li className="flex gap-5"><span className="font-mono text-2xl text-ember">{step.num}</span><div><h3 className="font-display text-lg font-extrabold uppercase text-hi">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-body">{step.body}</p><p className="mt-3 font-mono text-[10px] uppercase tracking-[0.15em] text-hud/70">→ {step.output}</p></div></li></Reveal>)}</ol>
        <Reveal delay={0.12}><TerminalBlock className="h-full" lines={[{ cmd: "assess --current-state", out: "✓ constraints prioritized" }, { cmd: "plan --target 90d", out: "✓ roadmap approved" }, { cmd: "ship --slice production", out: "✓ first slice healthy" }, { cmd: "handover --verify", out: "● ownership transferred" }]} /></Reveal>
      </div>
    </Section>
  );
}

function WorkSection() {
  return (
    <Section eyebrow="Selected work" title={<>Built for the <Accent>real world</Accent></>} kicker="Products, platforms, and operating engagements delivered with AL Technovations across high-traffic applications, regulated infrastructure, and large site fleets.">
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.slice(0, 3).map((project, index) => <Reveal key={project.slug} delay={index * 0.07} className="h-full"><Link href="/work" className="group flex h-full flex-col border border-line bg-card transition-colors hover:border-ember/50"><div className="hud-grid relative h-52 overflow-hidden border-b border-line"><img src={project.image} alt={`${project.name} — ${project.tagline}`} className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" /></div><div className="flex flex-1 flex-col p-6"><p className="font-mono text-[10px] tracking-[0.25em] text-ember-soft">{project.sector}</p><h3 className="mt-3 font-display text-2xl font-black uppercase text-hi">{project.name}</h3><p className="mt-2 flex-1 text-sm leading-relaxed text-body">{project.challenge}</p><p className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-dim group-hover:text-ember">View engagement <ArrowUpRight size={13} /></p></div></Link></Reveal>)}
      </div>
      <div className="mt-8 text-center"><MagneticButton href="/work" variant="ghost">See all work <ArrowRight size={15} /></MagneticButton></div>
    </Section>
  );
}

function IndustriesSection() {
  return (
    <Section eyebrow="Where we operate" title="Context changes. Standards don't." kicker="The implementation changes with your risk, traffic, compliance, and team. The engineering bar does not." className="border-y bg-raised">
      <div className="grid gap-px border border-line bg-line md:grid-cols-2">{industries.map((industry, index) => <Reveal key={industry.id} delay={index * 0.04} className="h-full"><Link href={`/industries#${industry.id}`} className="group flex h-full items-start gap-5 bg-raised p-7 transition-colors hover:bg-card"><span className="font-mono text-xs text-ember">0{index + 1}</span><div><h3 className="font-display text-xl font-extrabold uppercase text-hi">{industry.name}</h3><p className="mt-3 text-sm leading-relaxed text-body">{industry.who}</p><p className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-dim group-hover:text-ember">View sector <ArrowUpRight size={12} /></p></div></Link></Reveal>)}</div>
    </Section>
  );
}

function AiSection() {
  const pillars = [{ title: "Applied AI workflows", body: "Retrieval, extraction, support, and operational assistance designed around a real task." }, { title: "Process automation", body: "Reliable integrations and exception paths across the systems your team already uses." }, { title: "Evaluation & control", body: "Task-specific quality tests, human approval, observability, and cost controls." }];
  return (
    <Section eyebrow="Beyond infrastructure" title={<>Solid systems. <Accent>Intelligent operations.</Accent></>} kicker="AI creates value when it is grounded in clean workflows and reliable platforms. We build both sides of that system.">
      <div className="grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <Reveal><div className="relative flex min-h-72 items-center justify-center border border-ember/30 bg-ember/5 p-8"><div className="hud-grid absolute inset-0 opacity-50" /><Sparkles size={54} className="relative text-ember" /><p className="absolute bottom-5 left-5 font-mono text-[10px] uppercase tracking-[0.25em] text-hud/70">INTELLIGENCE.LAYER // ONLINE</p></div></Reveal>
        <div className="grid gap-4">{pillars.map((pillar, index) => <Reveal key={pillar.title} delay={index * 0.06}><div className="flex items-start gap-4 border border-line bg-card p-5"><Check size={17} className="mt-1 shrink-0 text-hud" /><div><h3 className="font-display text-base font-extrabold uppercase text-hi">{pillar.title}</h3><p className="mt-2 text-sm leading-relaxed text-body">{pillar.body}</p></div></div></Reveal>)}<Reveal delay={0.2}><Link href="/services/ai-automation" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ember-soft hover:text-ember">Explore AI & Automation <ArrowUpRight size={14} /></Link></Reveal></div>
      </div>
    </Section>
  );
}

export default function HomePage() {
  return <><Hero /><TechnologyMarquee /><PartnershipSection /><ServicesSection /><WhySection /><ProcessSection /><WorkSection /><IndustriesSection /><AiSection /><CtaBand /></>;
}
