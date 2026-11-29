import Link from "next/link";
import { useRouter } from "next/router";

const links = [
  { href: "/", label: "Home" },
  { href: "/experience", label: "Experience" },
  { href: "/timeline", label: "Timeline" },
  { href: "/tech-stack", label: "Tech Stack" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const { pathname } = useRouter();
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink/70 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 lg:px-10 py-4">
        <Link href="/" className="shrink-0 font-mono text-lg font-bold text-accent">
          {"<"}aks14y{" />"}
        </Link>
        <ul className="flex gap-4 overflow-x-auto text-sm sm:gap-8">
          {links.map((l) => (
            <li key={l.href} className="shrink-0">
              <Link
                href={l.href}
                className={`transition hover:text-accent ${pathname === l.href ? "text-accent" : ""}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
