import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Approach from './components/Approach';
import Stats from './components/Stats';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundFX from './components/BackgroundFX';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PrivacyPolicy from './components/PrivacyPolicy';
import LegalNotice from './components/LegalNotice';
import Resume from './components/Resume';

const CreativeThree = lazy(() => import('./components/CreativeThree'));

function DeferredCreativeThree() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return undefined;

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="min-h-[600px]">
      {isVisible ? (
        <Suspense fallback={<div className="h-[600px] mb-32 rounded-[3.5rem] glass-card" aria-label="Chargement de la scène 3D" />}>
          <CreativeThree />
        </Suspense>
      ) : (
        <div className="h-[600px] mb-32" aria-hidden="true" />
      )}
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-[#030303] text-white selection:bg-accent-blue/30 overflow-x-hidden">
        <BackgroundFX />
        <Routes>
          <Route path="/" element={
            <>
              <Navbar />
              <main className="relative z-10 container mx-auto px-4 md:px-8">
                <Hero />
                <Stats />
                <About />
                <Approach />
                <Skills />
                <DeferredCreativeThree />
                <Projects />
                <Contact />
              </main>
              <Footer />
            </>
          } />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/legal" element={<LegalNotice />} />
          <Route path="/cv" element={<Resume />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
