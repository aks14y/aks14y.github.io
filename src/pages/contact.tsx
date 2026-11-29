import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import { profile } from "@/data/profile";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: HiOutlineMail },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: HiOutlinePhone },
  { label: "LinkedIn", value: "linkedin.com/in/aks14y", href: profile.links.linkedin, icon: FaLinkedin },
  { label: "GitHub", value: "github.com/aks14y", href: profile.links.github, icon: FaGithub },
];

export default function ContactPage() {
  return (
    <Layout title="Contact | Akshay Kumar A">
      <section className="py-16">
        <h1 className="section-title">Contact</h1>
        <Reveal>
          <h2 className="text-4xl font-extrabold text-white sm:text-5xl">Let&apos;s build something.</h2>
          <p className="mt-5 max-w-xl text-slate-400">
            I&apos;m always open to discussing frontend architecture, design systems or new opportunities. My inbox is open.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-slate-400">
            <HiOutlineLocationMarker className="text-accent" /> {profile.location}
          </p>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 80}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="card flex items-center gap-4 p-6"
              >
                <c.icon className="text-3xl text-accent" />
                <span>
                  <span className="block font-mono text-xs uppercase tracking-widest text-slate-500">{c.label}</span>
                  <span className="block break-all text-white">{c.value}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </Layout>
  );
}
