import Link from "next/link";
import { FaBriefcase, FaStream, FaProjectDiagram, FaEnvelope } from "react-icons/fa";
import Reveal from "./Reveal";

const cards = [
  {
    href: "/experience",
    title: "Experience",
    desc: "Micro-frontends, design systems and the products I've shipped at Kalkitech and TechwareLab.",
    icon: FaBriefcase,
  },
  {
    href: "/timeline",
    title: "Timeline",
    desc: "My journey from school to Senior Software Engineer, milestone by milestone.",
    icon: FaStream,
  },
  {
    href: "/tech-stack",
    title: "Tech Stack",
    desc: "An interactive tree of the languages, frameworks and tools I work with.",
    icon: FaProjectDiagram,
  },
  {
    href: "/contact",
    title: "Contact",
    desc: "Have a project or opportunity in mind? Let's talk.",
    icon: FaEnvelope,
  },
];

export default function ExploreCards() {
  return (
    <section className="pb-24">
      <h2 className="section-title">Explore</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => (
          <Reveal key={c.href} delay={i * 80}>
            <Link href={c.href} className="card group flex h-full flex-col p-6">
              <c.icon className="text-3xl text-accent transition group-hover:scale-110" />
              <h3 className="mt-5 text-xl font-bold text-white">{c.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{c.desc}</p>
              <span className="mt-5 font-mono text-sm text-accent transition group-hover:translate-x-1">
                Explore →
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
