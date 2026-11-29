import { education } from "@/data/profile";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-20 py-20">
      <h2 className="section-title">
        <span className="font-mono text-accent">03.</span> Education
      </h2>
      <Reveal>
        <div className="card flex flex-wrap items-baseline justify-between gap-2 p-6 sm:p-8">
          <div>
            <h3 className="text-xl font-bold text-white">{education.school}</h3>
            <p className="mt-1">{education.degree}</p>
            <p className="text-sm text-accent">{education.detail}</p>
          </div>
          <div className="text-right text-sm text-slate-400">
            <p className="font-mono">{education.period}</p>
            <p>{education.location}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
