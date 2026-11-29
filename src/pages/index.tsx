import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import Contact from "@/components/Contact";
import { profile } from "@/data/profile";

export default function IndexPage() {
  return (
    <Layout title={`${profile.name} | Frontend Engineer`}>
      <Hero />
      <Contact />
    </Layout>
  );
}
