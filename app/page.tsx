import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { TechProjects } from "@/components/sections/TechProjects";
import { Ventures } from "@/components/sections/Ventures";
import { ContentCreator } from "@/components/sections/ContentCreator";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { CurrentlyExploring } from "@/components/sections/CurrentlyExploring";
import { Contact } from "@/components/sections/Contact";
import { KeywordMarquee } from "@/components/ui/KeywordMarquee";

export default function Home() {
  return (
    <>
      <Hero />
      <KeywordMarquee />
      <About />
      <TechProjects />
      <Ventures />
      <ContentCreator />
      <Experience />
      <Skills />
      <CurrentlyExploring />
      <Contact />
    </>
  );
}
