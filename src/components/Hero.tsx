import { useEffect, useState } from "react";
import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail, HiOutlineLocationMarker } from "react-icons/hi";
import { profile, stats } from "@/data/profile";
import Reveal from "./Reveal";

function useTyped(words: string[]) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0;
    let i = 0;
    let deleting = false;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[w];
      i += deleting ? -1 : 1;
      setText(word.slice(0, i));
      let delay = deleting ? 40 : 90;
      if (!deleting && i === word.length) {
        deleting = true;
        delay = 1600;
      } else if (deleting && i === 0) {
        deleting = false;
        w = (w + 1) % words.length;
        delay = 300;
      }
      t = setTimeout(tick, delay);
    };
    t = setTimeout(tick, 1200);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

export default function Hero() {
  const typed = useTyped(profile.typed);
  return (
    <section id="top" className="relative flex min-h-[80vh] flex-col justify-center py-20">
      <div className="pointer-events-none absolute -right-10 top-10 h-72 w-72 animate-float rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-0 h-60 w-60 animate-float rounded-full bg-accent2/10 blur-3xl [animation-delay:-4s]" />

      <Reveal>
        <p className="mb-4 font-mono text-sm text-accent">Hi, my name is</p>
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
          {profile.displayName}
          <span className="text-accent">.</span>
        </h1>
        <h2 className="mt-3 bg-gradient-to-r from-accent to-accent2 bg-clip-text text-2xl font-bold text-transparent sm:text-4xl">
          I build {typed}
          <span className="animate-blink text-accent">|</span>
        </h2>
      </Reveal>

      <Reveal delay={150}>
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-slate-400">{profile.summary}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
          <span className="flex items-center gap-2">
            <HiOutlineLocationMarker className="text-accent" /> {profile.location}
          </span>
          <a href={`mailto:${profile.email}`} className="flex items-center gap-2 hover:text-accent">
            <HiOutlineMail className="text-accent" /> {profile.email}
          </a>
        </div>
      </Reveal>

      <Reveal delay={300} className="mt-10 flex flex-wrap items-center gap-4">
        <Link
          href="/experience"
          className="rounded-full bg-accent px-6 py-3 font-semibold text-ink transition hover:brightness-110"
        >
          View my work
        </Link>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="rounded-full border border-white/10 p-3 text-xl transition hover:border-accent hover:text-accent"
        >
          <FaGithub />
        </a>
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="rounded-full border border-white/10 p-3 text-xl transition hover:border-accent hover:text-accent"
        >
          <FaLinkedin />
        </a>
      </Reveal>

      <Reveal delay={450} className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card p-5">
            <div className="text-3xl font-extrabold text-white">{s.value}</div>
            <div className="mt-1 text-xs text-slate-400">{s.label}</div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
