import { useEffect, useRef } from 'react';
import { IconSymbols } from './components/Icon';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const globe = useRef(null);

  // On a direct visit to a section, the browser may have looked for the
  // fragment before React added the target to the document.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target?.matches('main > section')) {
      target.scrollIntoView({ behavior: 'instant' });
    }
  }, []);

  return (
    <>
      <IconSymbols />
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Header />
      <main>
        <Hero globe={globe} />
        <Projects />
        <Experience />
        <About globe={globe} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
