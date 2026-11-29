import { useState } from "react";
import type { IconType } from "react-icons";
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiHtml5, SiTailwindcss, SiSass, SiMui,
  SiStorybook, SiWebpack, SiTestinglibrary, SiJest, SiPlaywright, SiAxios, SiRedux,
  SiGraphql, SiApollographql, SiGit, SiGithub, SiGitlab, SiDocker, SiJenkins, SiAzuredevops,
  SiPostman, SiSwagger, SiFigma, SiEslint, SiClickup,
} from "react-icons/si";
import { FaMobileAlt, FaCubes, FaPalette, FaLayerGroup, FaExchangeAlt } from "react-icons/fa";
import { TreeNode } from "@/data/profile";

const icons: Record<string, IconType> = {
  React: SiReact, "Next.js": SiNextdotjs, TypeScript: SiTypescript, JavaScript: SiJavascript,
  HTML: SiHtml5, "Tailwind CSS": SiTailwindcss, "CSS/SCSS": SiSass, MUI: SiMui,
  Storybook: SiStorybook, "React Aria": FaLayerGroup, "Webpack 5 Module Federation": SiWebpack,
  "Single-spa": FaCubes, "Design systems": FaPalette, "React Testing Library": SiTestinglibrary,
  Jest: SiJest, Playwright: SiPlaywright, Appium: FaMobileAlt, Axios: SiAxios,
  "RTK Query": SiRedux, REST: FaExchangeAlt, "Apollo Client": SiApollographql, GraphQL: SiGraphql,
  Git: SiGit, GitHub: SiGithub, GitLab: SiGitlab, Docker: SiDocker, Jenkins: SiJenkins,
  "Azure DevOps": SiAzuredevops, Postman: SiPostman, Swagger: SiSwagger, Figma: SiFigma,
  ESLint: SiEslint, ClickUp: SiClickup,
};

const themes = [
  { hover: "hover:border-lime-300/50 hover:bg-lime-300/10", text: "text-lime-300", border: "border-lime-300/40", bg: "bg-lime-300/10", line: "bg-lime-300/40", glow: "shadow-[0_0_30px_rgba(190,242,100,0.15)]" },
  { hover: "hover:border-sky-300/50 hover:bg-sky-300/10", text: "text-sky-300", border: "border-sky-300/40", bg: "bg-sky-300/10", line: "bg-sky-300/40", glow: "shadow-[0_0_30px_rgba(125,211,252,0.15)]" },
  { hover: "hover:border-amber-300/50 hover:bg-amber-300/10", text: "text-amber-300", border: "border-amber-300/40", bg: "bg-amber-300/10", line: "bg-amber-300/40", glow: "shadow-[0_0_30px_rgba(252,211,77,0.15)]" },
  { hover: "hover:border-violet-300/50 hover:bg-violet-300/10", text: "text-violet-300", border: "border-violet-300/40", bg: "bg-violet-300/10", line: "bg-violet-300/40", glow: "shadow-[0_0_30px_rgba(196,181,253,0.15)]" },
  { hover: "hover:border-rose-300/50 hover:bg-rose-300/10", text: "text-rose-300", border: "border-rose-300/40", bg: "bg-rose-300/10", line: "bg-rose-300/40", glow: "shadow-[0_0_30px_rgba(253,164,175,0.15)]" },
];

const countLeaves = (n: TreeNode): number =>
  n.children ? n.children.reduce((a, c) => a + countLeaves(c), 0) : 1;

function Pill({ name, theme }: { name: string; theme: (typeof themes)[number] }) {
  const Icon = icons[name];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200 transition hover:-translate-y-0.5 ${theme.hover}`}
    >
      {Icon && <Icon className={theme.text} />}
      {name}
    </span>
  );
}

export default function TechTree({ root }: { root: TreeNode }) {
  const [focus, setFocus] = useState<string | null>(null);
  const cats = root.children ?? [];

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={() => setFocus(null)}
          className={`rounded-full border px-4 py-1.5 text-sm transition ${
            focus === null ? "border-white bg-white text-ink" : "border-white/15 text-slate-400 hover:text-white"
          }`}
        >
          All · {countLeaves(root)}
        </button>
        {cats.map((c, i) => (
          <button
            key={c.name}
            onClick={() => setFocus(focus === c.name ? null : c.name)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              focus === c.name
                ? `${themes[i].border} ${themes[i].bg} ${themes[i].text}`
                : "border-white/15 text-slate-400 hover:text-white"
            }`}
          >
            {c.name} · {countLeaves(c)}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center">
        <div className="rounded-2xl border border-accent bg-accent px-8 py-3 text-xl font-extrabold text-ink shadow-[0_0_40px_rgba(204,243,129,0.35)]">
          {root.name}
        </div>
        <div className="h-8 w-px bg-white/20" />
      </div>

      <div className="grid gap-x-5 gap-y-10 md:grid-cols-2 xl:grid-cols-5">
        {cats.map((cat, i) => {
          const t = themes[i % themes.length];
          const dim = focus !== null && focus !== cat.name;
          const first = i === 0;
          const last = i === cats.length - 1;
          return (
            <div
              key={cat.name}
              className={`relative transition duration-300 ${dim ? "opacity-20" : ""}`}
            >
              <div
                className={`absolute -top-8 hidden h-px bg-white/20 xl:block ${
                  first ? "left-1/2 right-[-1.25rem]" : last ? "left-[-1.25rem] right-1/2" : "left-[-1.25rem] right-[-1.25rem]"
                }`}
              />
              <div className="absolute -top-8 left-1/2 hidden h-8 w-px bg-white/20 xl:block" />

              <div className={`rounded-2xl border ${t.border} ${t.bg} ${t.glow} px-4 py-3 text-center font-bold ${t.text}`}>
                {cat.name}
                <span className="ml-2 font-mono text-xs opacity-60">{countLeaves(cat)}</span>
              </div>

              <div className={`ml-5 mt-0 space-y-4 border-l ${t.border} pb-1 pl-5 pt-4`}>
                {(cat.children ?? []).map((group) => (
                  <div key={group.name} className="relative">
                    <span className={`absolute -left-5 top-3 h-px w-5 ${t.line}`} />
                    {group.children ? (
                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                        <p className="mb-2 font-mono text-xs uppercase tracking-wider text-slate-500">{group.name}</p>
                        <div className="flex flex-wrap gap-2">
                          {group.children.map((leaf) => (
                            <Pill key={leaf.name} name={leaf.name} theme={t} />
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Pill name={group.name} theme={t} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
