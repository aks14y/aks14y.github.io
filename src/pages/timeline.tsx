import { MdCake } from "react-icons/md";
import { FaSchool, FaReact, FaGraduationCap, FaLayerGroup } from "react-icons/fa";
import { TbWorldWww } from "react-icons/tb";
import { IoLogoJavascript } from "react-icons/io5";
import Layout from "@/components/Layout";
import Reveal from "@/components/Reveal";
import { timeline } from "@/data/profile";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  cake: MdCake,
  school: FaSchool,
  grad: FaGraduationCap,
  js: IoLogoJavascript,
  react: FaReact,
  layers: FaLayerGroup,
  web: TbWorldWww,
};

export default function TimelinePage() {
  return (
    <Layout title="Timeline | Akshay Kumar A">
      <section className="py-16">
        <h1 className="section-title">Timeline</h1>
        <div className="relative space-y-8 border-l border-white/10 pl-8 sm:pl-12">
          {timeline.map((item) => {
            const Icon = icons[item.icon];
            return (
              <Reveal key={item.date + item.title}>
                <div className="relative">
                  <span className="absolute -left-[50px] top-4 flex h-9 w-9 items-center justify-center rounded-full border border-accent/40 bg-ink text-accent shadow-[0_0_14px_rgba(204,243,129,0.3)] sm:-left-[66px]">
                    <Icon />
                  </span>
                  <div className="card p-6">
                    <p className="font-mono text-xs text-accent">{item.date}</p>
                    <h2 className="mt-2 text-xl font-bold text-white">{item.title}</h2>
                    <p className="mt-2 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </Layout>
  );
}
