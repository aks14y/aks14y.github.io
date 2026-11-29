import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import { profile } from "@/data/profile";

export default function IndexPage() {
  return (
    <Layout title={`${profile.name} | Frontend Engineer`}>
      <Hero />
      <Experience />
      <Skills />
      <Education />
      <Contact />
    </Layout>
  );
}
