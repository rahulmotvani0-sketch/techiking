import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cloud,
  Code2,
  Mail,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactForm } from "@/components/ContactForm";
import {
  CASE_STUDIES,
  FAQS,
  GROUP_ENTITIES,
  PROCESS_STEPS,
  SERVICE_PILLARS,
  SITE_CONTACT,
  TECH_STACK,
  TRUST_METRICS,
} from "@/data/siteContent";

const SERVICE_ICONS = [Cloud, ShieldCheck, Bot, Code2];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-800/80 bg-grid-pattern">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-orange-600/15 blur-3xl"
          />

          <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 font-mono text-xs text-orange-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              SISTER BRAND OF ALTECHNOVATIONS // CLOUD · DEVSECOPS · AI · FULL-STACK
            </div>

            <h1 className="mt-6 max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
              Ship 3x Faster.{" "}
              <span className="bg-gradient-to-r from-orange-400 via-red-400 to-amber-300 bg-clip-text text-transparent">
                Pass Every Audit.
              </span>{" "}
              Scale Without Friction.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Techiking is the dedicated outbound and delivery arm of{" "}
              <a
                href={SITE_CONTACT.parentUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-white underline decoration-orange-500/60 underline-offset-4 hover:text-orange-300"
              >
                ALTechnovations
              </a>
              . We embed senior DevOps, DevSecOps, AI, and full-stack engineers
              into your team—turning fragile infrastructure into auditable,
              production-ready systems in 90 days.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:brightness-110"
              >
                Book a 15-Min Discovery Call
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3.5 font-mono text-sm text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                <Mail className="h-4 w-4 text-orange-400" />
                {SITE_CONTACT.email}
              </a>
            </div>

            {/* Trust Metrics */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TRUST_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-slate-800/90 bg-[#0b1020]/90 p-5"
                >
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    {metric.label}
                  </p>
                  <p className="mt-1.5 text-2xl font-bold text-white">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{metric.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack Strip */}
        <section className="border-b border-slate-800/80 bg-[#080d1a] py-5">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-2.5 px-4 sm:px-6">
            <span className="mr-2 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate-400">
              <Terminal className="h-3.5 w-3.5 text-orange-400" />
              Core Stack:
            </span>
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
              // WHAT WE DELIVER
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Full-stack engineering across cloud, security, AI & product.
            </h2>
            <p className="mt-3 text-slate-300">
              Senior-led execution with zero lock-in. Every pipeline, Terraform
              module, and application lives in your repositories.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {SERVICE_PILLARS.map((service, index) => {
              const Icon = SERVICE_ICONS[index] ?? Code2;
              return (
                <article
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b1020] p-6 transition hover:border-slate-700"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-orange-400">
                        {service.tag}
                      </span>
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-orange-400">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <h3 className="mt-4 text-xl font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {service.outcomes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-200"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                    {service.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Delivery Process */}
        <section
          id="process"
          className="border-y border-slate-800/80 bg-[#080d1a] py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
                // HOW WE WORK
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Discover → Architect → Build & Automate → Run & Scale
              </h2>
              <p className="mt-3 text-slate-300">
                A controlled, milestone-driven model built to move ideas from
                architecture to reliable production.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-800 bg-[#0b1020] p-6"
                >
                  <span className="font-mono text-2xl font-bold text-orange-400">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Proven Work */}
        <section id="work" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
                // PROVEN EXECUTION
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built. Shipped. Running in Production.
              </h2>
            </div>
            <a
              href={SITE_CONTACT.portfolioUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-orange-300 hover:text-orange-200"
            >
              Inspect live engineering case studies
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b1020] p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-orange-500/10 px-2.5 py-1 font-mono text-xs text-orange-300">
                      {study.category}
                    </span>
                    <span className="font-mono text-xs text-emerald-400">
                      {study.impact}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {study.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {study.details}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-slate-800/80">
                  {study.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-xs text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* The Group */}
        <section
          id="group"
          className="border-y border-slate-800/80 bg-[#080d1a] py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
                // THE TECHNOLOGY GROUP
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                One engineering group. Four specialized arms.
              </h2>
              <p className="mt-3 text-slate-300">
                Techiking connects clients directly to the senior engineering
                bench across ALTechnovations and AITechnovations.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {GROUP_ENTITIES.map((entity) => (
                <a
                  key={entity.name}
                  href={entity.url}
                  target={entity.highlight ? undefined : "_blank"}
                  rel={entity.highlight ? undefined : "noreferrer"}
                  className={`group flex flex-col justify-between rounded-2xl border p-5 transition ${
                    entity.highlight
                      ? "border-orange-500/60 bg-orange-500/10"
                      : "border-slate-800 bg-[#0b1020] hover:border-slate-700"
                  }`}
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {entity.role}
                    </p>
                    <h3 className="mt-2 flex items-center justify-between text-lg font-bold text-white">
                      {entity.name}
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-orange-400" />
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {entity.description}
                    </p>
                  </div>
                  <span className="mt-4 font-mono text-xs text-orange-300">
                    {entity.domain}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
              // FREQUENTLY ASKED
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Quick answers before we talk
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-slate-800 bg-[#0b1020] p-6"
              >
                <h3 className="text-base font-bold text-white">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="border-t border-slate-800/80 bg-[#080d1a] py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
                // LET&apos;S BUILD SOMETHING
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Start a conversation with Techiking
              </h2>
              <p className="mt-3 text-slate-300">
                Tell us your bottleneck—cloud spend, CI/CD speed, VAPT
                compliance, AI automation, or product build—and we will map a
                clear delivery plan.
              </p>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 bg-[#050811] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:px-6">
          <div>
            <span className="font-semibold text-white">Techiking</span> — Sister
            &amp; Outbound Brand of{" "}
            <a
              href={SITE_CONTACT.parentUrl}
              target="_blank"
              rel="noreferrer"
              className="text-white underline decoration-orange-400/60 underline-offset-4 hover:text-orange-400"
            >
              ALTechnovations
            </a>
            .
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono">
            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="text-orange-300 hover:text-orange-200"
            >
              {SITE_CONTACT.email}
            </a>
            <a
              href={SITE_CONTACT.parentUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              altechnovations.com
            </a>
            <a
              href={SITE_CONTACT.aiStudioUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              aitechnovations.com
            </a>
            <a
              href={SITE_CONTACT.saasUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              clyqforge.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
