import { useState } from "react";
import { TreeNode } from "@/data/profile";

const depthStyle = [
  "border-accent bg-accent text-ink font-bold",
  "border-accent/50 bg-accent/10 text-accent font-semibold",
  "border-accent2/40 bg-accent2/10 text-accent2",
  "border-white/15 bg-white/5 text-slate-200",
];

function Node({ node, depth }: { node: TreeNode; depth: number }) {
  const [open, setOpen] = useState(true);
  const hasKids = !!node.children?.length;
  const style = depthStyle[Math.min(depth, depthStyle.length - 1)];

  return (
    <li className="relative">
      <button
        type="button"
        onClick={() => hasKids && setOpen(!open)}
        aria-expanded={hasKids ? open : undefined}
        className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition ${style} ${
          hasKids ? "cursor-pointer hover:brightness-125" : "cursor-default"
        }`}
      >
        {hasKids && (
          <span className={`inline-block text-xs transition ${open ? "rotate-90" : ""}`}>▶</span>
        )}
        {node.name}
        {hasKids && !open && (
          <span className="font-mono text-xs opacity-70">+{node.children!.length}</span>
        )}
      </button>
      {hasKids && open && (
        <ul className="ml-4 mt-2 space-y-2 border-l border-white/15 pl-6">
          {node.children!.map((c) => (
            <Node key={c.name} node={c} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function TreeView({ root }: { root: TreeNode }) {
  return (
    <ul>
      <Node node={root} depth={0} />
    </ul>
  );
}
