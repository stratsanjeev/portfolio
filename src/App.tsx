import { useCallback, useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ArcadeSection } from './components/ArcadeSection';
import { ContactSection } from './components/ContactSection';

export function App() {
  const [ready, setReady] = useState(false);

  const handleDone = useCallback(() => {
    setReady(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Preloader onDone={handleDone} />
      <Navbar />
      <main
        className={`transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}
      >
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <ArcadeSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
