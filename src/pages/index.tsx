import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import ExploreCards from "@/components/ExploreCards";
import { profile } from "@/data/profile";

export default function IndexPage() {
  return (
    <Layout title={`${profile.name} | Frontend Engineer`}>
      <Hero />
      <ExploreCards />
    </Layout>
  );
}
