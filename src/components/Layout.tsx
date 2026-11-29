import Head from "next/head";
import Navbar from "./Navbar";
import { profile } from "@/data/profile";

export default function Layout({
  title,
  description = profile.summary,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta name="theme-color" content="#07090f" />
      </Head>
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 lg:px-10">{children}</main>
      <footer className="py-10 text-center font-mono text-xs text-slate-500">
        © {new Date().getFullYear()} {profile.name} · Built with Next.js &amp; Tailwind CSS
      </footer>
    </>
  );
}
