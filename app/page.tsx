import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <div className="section-divider max-w-5xl w-full"></div>
      
      <Skills />
      <div className="section-divider max-w-5xl w-full mx-auto"></div>
      
      <Experience />
      <div className="section-divider max-w-5xl w-full mx-auto"></div>
      
      <Education />
      <div className="section-divider max-w-5xl w-full mx-auto"></div>
      
      <Certifications />
      <div className="section-divider max-w-5xl w-full mx-auto"></div>
      
      <Projects />
      <div className="section-divider max-w-5xl w-full mx-auto"></div>
      
      <Contact />
    </main>
  );
}
