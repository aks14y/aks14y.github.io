import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import { profile } from "@/data/profile";

export default function IndexPage() {
  return (
    <Layout title={`${profile.name} | Frontend Engineer`}>
      <Hero />
    </Layout>
  );
}
