import Layout from "@/components/Layout";
import TreeView from "@/components/TreeView";
import { techTree } from "@/data/profile";

export default function TechStackPage() {
  return (
    <Layout title="Tech Stack | Akshay Kumar A">
      <section className="py-16">
        <h1 className="section-title">Tech Stack</h1>
        <p className="mb-8 max-w-xl text-slate-400">
          Everything I work with, grouped as a tree. Click any branch to expand or collapse it.
        </p>
        <div className="card overflow-x-auto p-6 sm:p-8">
          <TreeView root={techTree} />
        </div>
      </section>
    </Layout>
  );
}
