import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Archive } from "@/components/sections/Archive";
import { Knowledge } from "@/components/sections/Knowledge";
import { Timeline } from "@/components/sections/Timeline";
import { Contact } from "@/components/sections/Contact";

export default function App() {
  return (
    <Layout>
      <Hero />
      <About />
      <Projects />
      <Archive />
      <Knowledge />
      <Timeline />
      <Contact />
    </Layout>
  );
}

