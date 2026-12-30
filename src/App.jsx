import { useState, useEffect } from 'react';
import NetflixPreloader from './components/NetflixPreloader';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import Skills, { MobileSkills } from './components/Skills';
import Projects, { MobileProjects } from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

import MobileHome from './components/MobileHome';

const compactScreen = window.matchMedia('(max-width: 1023px), (pointer: coarse), (max-height: 580px)');

function App() {
  const [compact, setCompact] = useState(compactScreen.matches);
  const [loading, setLoading] = useState(!compactScreen.matches);
  useEffect(() => {
    const update = () => {
      setCompact(compactScreen.matches);
      setLoading(false);
    };
    compactScreen.addEventListener('change', update);
    return () => compactScreen.removeEventListener('change', update);
  }, []);

  return (
    <main data-compact={compact} className="bg-[#050505] min-h-screen text-white relative cursor-none selection:bg-red-600 selection:text-white">
      {/* Cinematic Preloader */}
      {loading && <NetflixPreloader onComplete={() => setLoading(false)} />}

      {/* Global Mouse Hover Effects & Spotlight across ALL sections */}
      {!compact && <CustomCursor />}

      {/* Portfolio Sections */}
      {compact ? <MobileHome /> : <Hero />}
      <About key={"About" + compact} compact={compact} />
      <Expertise key={"Expertise" + compact} compact={compact} />
      {compact ? <MobileSkills /> : <Skills />}
      {compact ? <MobileProjects /> : <Projects />}
      <Contact />
      <Footer />
    </main>
  );
}

export default App;