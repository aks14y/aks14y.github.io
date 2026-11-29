import { useState } from "react";
import Layout from "@/components/Layout";
import { experience } from "@/data/profile";

export default function ExperiencePage() {
  const [active, setActive] = useState(0);
  const job = experience[active];

  return (
    <Layout title="Experience | Akshay Kumar A">
      <section className="py-16">
        <h1 className="section-title">Experience</h1>

        <div className="grid gap-8 md:grid-cols-[16rem_1fr] lg:gap-12">
          <div role="tablist" aria-label="Companies" className="flex gap-2 overflow-x-auto md:flex-col md:self-start md:sticky md:top-24">
            {experience.map((j, i) => (
              <button
                key={j.company}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`shrink-0 rounded-xl border px-4 py-3 text-left transition ${
                  i === active
                    ? "border-accent/60 bg-accent/10 text-accent"
                    : "border-white/10 text-slate-400 hover:border-white/30 hover:text-white"
                }`}
              >
                <span className="block font-semibold">{j.company}</span>
                <span className="block font-mono text-xs opacity-70">{j.period}</span>
              </button>
            ))}
          </div>

          <div key={job.company} role="tabpanel" className="space-y-8">
            <header className="card p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-white">{job.role}</h2>
                  <p className="mt-1 text-accent">@ {job.company}</p>
                </div>
                <div className="text-right text-sm">
                  <p className="font-mono text-slate-300">{job.period}</p>
                  <p className="text-slate-500">{job.location}</p>
                </div>
              </div>
              {job.project && (
                <p className="mt-5 rounded-lg border border-accent2/20 bg-accent2/5 px-4 py-2 font-mono text-sm text-accent2">
                  {job.project}
                </p>
              )}
              <div className="mt-5 flex flex-wrap gap-2">
                {job.tags.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </header>

            {job.highlights.length > 0 && (
              <div>
                <h3 className="mb-4 font-mono text-sm uppercase tracking-widest text-accent">Key contributions</h3>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {job.highlights.map((h, i) => (
                    <article key={h.title} className="card p-5">
                      <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <h4 className="mt-1 font-bold text-white">{h.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed">{h.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="mb-4 font-mono text-sm uppercase tracking-widest text-accent2">
                {job.highlights.length > 0 ? `Earlier work at ${job.company}` : "What I did"}
              </h3>
              <ul className="space-y-3">
                {job.earlier.map((e) => (
                  <li key={e} className="card flex gap-3 p-4 text-sm leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent2" />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
