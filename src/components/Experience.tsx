import { experience } from "@/data/profile";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-20">
      <h2 className="section-title">
        <span className="font-mono text-accent">01.</span> Experience
      </h2>
      <div className="relative space-y-10 border-l border-white/10 pl-6 sm:pl-10">
        {experience.map((job) => (
          <Reveal key={job.company}>
            <div className="relative">
              <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full bg-accent shadow-[0_0_14px_#ccf381] sm:-left-[47px]" />
              <div className="card p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold text-white">
                    {job.role} <span className="text-accent">@ {job.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-slate-400">{job.period}</span>
                </div>
                <p className="text-sm text-slate-500">{job.location}</p>

                {job.project && (
                  <p className="mt-5 font-mono text-sm italic text-accent2">{job.project}</p>
                )}
                {job.highlights.length > 0 && (
                  <ul className="mt-3 space-y-3">
                    {job.highlights.map((h) => (
                      <li key={h.title} className="flex gap-3 leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>
                          <strong className="text-white">{h.title}:</strong> {h.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {job.highlights.length > 0 && (
                  <p className="mt-6 font-mono text-sm italic text-accent2">Earlier work at {job.company}</p>
                )}
                <ul className="mt-3 space-y-3">
                  {job.earlier.map((e) => (
                    <li key={e} className="flex gap-3 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500" />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
