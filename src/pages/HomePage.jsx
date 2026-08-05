// src/pages/HomePage.jsx
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Education from '../components/Education/Education';
import Skills from '../components/Skills/Skills';
import Projects from '../components/Projects/Projects';
import Achievements from '../components/Achievements/Achievements';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';
import LoadingScreen from '../components/LoadingScreen/LoadingScreen';
import ScrollProgress from '../components/ScrollProgress/ScrollProgress';
import CursorGlow from '../components/CursorGlow/CursorGlow';
import { useTheme } from '../hooks/useTheme';

export default function HomePage() {
  const { theme, toggleTheme } = useTheme();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen isLoading={loading} />
      
      {!loading && (
        <>
          <ScrollProgress />
          <CursorGlow />
          <Navbar theme={theme} toggleTheme={toggleTheme} />
          
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Education />
            <Achievements />
            <Contact />
          </main>
          
          <Footer />
        </>
      )}
    </>
  );
}
