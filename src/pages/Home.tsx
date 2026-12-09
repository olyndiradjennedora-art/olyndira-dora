import Hero from '../components/Hero';
import Stats from '../components/Stats';
import About from '../components/About';
import Services from '../components/Services';
import Skills from '../components/Skills';
import Process from '../components/Process';
import Projects from '../components/Projects';
import Faq from '../components/Faq';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Services />
      <Skills />
      <Process />
      <Projects />
      <Faq />
      <Contact />
    </>
  );
}
