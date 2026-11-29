import { skills } from "@/data/profile";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-20">
      <h2 className="section-title">
        <span className="font-mono text-accent">02.</span> Skills
      </h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 80}>
            <div className="card h-full p-6">
              <h3 className="mb-4 font-mono text-sm uppercase tracking-widest text-accent">{g.group}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
