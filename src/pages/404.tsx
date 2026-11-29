import Link from "next/link";

export default function Custom404() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-accent">404</p>
      <h1 className="text-4xl font-bold text-white">This page wandered off.</h1>
      <Link
        href="/"
        className="rounded-full bg-accent px-6 py-3 font-semibold text-ink transition hover:brightness-110"
      >
        Take me home
      </Link>
    </div>
  );
}
