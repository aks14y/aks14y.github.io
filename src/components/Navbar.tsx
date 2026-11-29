import { profile } from "@/data/profile";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink/70 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-mono text-lg font-bold text-accent">
          {"<"}aks14y{" />"}
        </a>
        <ul className="hidden gap-8 text-sm sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition hover:text-accent">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={`mailto:${profile.email}`}
          className="rounded-full border border-accent/50 px-4 py-1.5 text-sm text-accent transition hover:bg-accent hover:text-ink"
        >
          Hire me
        </a>
      </nav>
    </header>
  );
}
