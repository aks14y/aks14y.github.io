import Layout from "@/components/Layout";
import TechTree from "@/components/TechTree";
import { techTree } from "@/data/profile";

export default function TechStackPage() {
  return (
    <Layout title="Tech Stack | Akshay Kumar A">
      <section className="py-16">
        <h1 className="section-title">Tech Stack</h1>
        <p className="mx-auto mb-10 max-w-2xl text-center text-slate-400">
          Everything I work with, grown from a single root. Filter by branch to focus on one area.
        </p>
        <TechTree root={techTree} />
      </section>
    </Layout>
  );
}
