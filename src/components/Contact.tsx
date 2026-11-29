import { profile } from "@/data/profile";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-24 text-center">
      <Reveal>
        <p className="font-mono text-accent">04. What&apos;s next?</p>
        <h2 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl">Let&apos;s build something.</h2>
        <p className="mx-auto mt-5 max-w-lg text-slate-400">
          I&apos;m always open to discussing frontend architecture, design systems or new opportunities. My inbox is open.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-block rounded-full border border-accent px-8 py-4 font-mono text-accent transition hover:bg-accent hover:text-ink"
        >
          Say hello
        </a>
        <p className="mt-6 font-mono text-sm text-slate-500">{profile.phone}</p>
      </Reveal>
    </section>
  );
}
