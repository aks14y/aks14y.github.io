import Head from "next/head";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import { profile } from "@/data/profile";

export default function IndexPage() {
  const title = `${profile.name} | Frontend Engineer`;
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={profile.summary} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={profile.summary} />
        <meta name="theme-color" content="#07090f" />
      </Head>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6">
        <Hero />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="py-10 text-center font-mono text-xs text-slate-500">
        © {new Date().getFullYear()} {profile.name} · Built with Next.js &amp; Tailwind CSS
      </footer>
    </>
  );
}
