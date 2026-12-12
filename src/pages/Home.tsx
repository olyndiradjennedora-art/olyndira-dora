import Hero from '../components/Hero';
import About from '../components/About';
import Parcours from '../components/Parcours';
import Services from '../components/Services';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import Faq from '../components/Faq';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <>
      {/* ATTENTION */}
      <Hero />
      {/* INTÉRÊT */}
      <About />
      <Parcours />
      {/* DÉSIR */}
      <Services />
      <Projects />
      <Skills />
      <Testimonials />
      {/* ACTION */}
      <Process />
      <Faq />
      <Contact />
    </>
  );
}
