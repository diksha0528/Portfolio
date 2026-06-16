import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import About from './components/About';
import './index.css'; 
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Yahan apna Preloader import kiya
import Preloader from './components/Preloader'; 

function App() {
  // 1. Loading state banaya (By default true rahega)
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 2. Fake loading timer (5000ms = 5 seconds)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    // Maine yahan bg color add kiya hai taaki scroll karte waqt beech mein white gaps na dikhein
    <div className="App bg-[#030014] min-h-screen">
      {isLoading ? (
        // Condition: Agar loading true hai, toh Preloader dikhao
        <Preloader />
      ) : (
        // Condition: Agar loading false ho gayi, toh Main Content dikhao
        <>
          <Navbar />
          
          {/* 1. HOME SECTION */}
          <section id="home">
            <HeroSection />
          </section>

          {/* 2. ABOUT SECTION */}
          <section id="about">
            <About />
          </section>

          {/* 3. SKILLS SECTION (TechStack component yahan aayega) */}
          <section id="skills">
            <TechStack />
          </section>

          {/* 4. PROJECTS SECTION */}
          <section id="projects">
            <Projects />
          </section>

          {/* 5. CONTACT SECTION */}
          <section id="contact">
            <Contact />
          </section>

          <Footer />
        </>
      )}
    </div>
  );
}

export default App;