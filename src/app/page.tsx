import Hero from "@/components/home/Hero";
import Work from "@/components/home/Work";
import Designs from "@/components/home/Designs";
import About from "@/components/home/About";
import Process from "@/components/home/Process";
import Contact from "@/components/home/Contact";
import { caseStudies } from "./case-studies/data";

export default function Home() {
  return (
    <>
      <Hero caseStudyCount={caseStudies.length} />
      <Work
        projects={caseStudies.map(({ slug, title, client, role, year, tags, image, featured }) => ({
          slug,
          title,
          client,
          role,
          year,
          tags,
          image,
          featured,
        }))}
      />
      <Designs />
      <About />
      <Process />
      <Contact />
    </>
  );
}
