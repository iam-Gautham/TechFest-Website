import { useState, useEffect, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';

// Component Imports
import Navbar from './components/Navbar';
import Hero from './components/Hero';

// Lazy load heavy components below the fold for faster initial load
const About = lazy(() => import('./components/About'));
const Events = lazy(() => import('./components/Events'));
const Competitions = lazy(() => import('./components/Competitions'));
const Gallery = lazy(() => import('./components/Gallery'));
const FAQ = lazy(() => import('./components/FAQ'));
const Contact = lazy(() => import('./components/Contact'));
const Register = lazy(() => import('./components/Register'));
const BackToTop = lazy(() => import('./components/BackToTop'));
const Footer = lazy(() => import('./components/Footer'));

const App = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    let ticking = false;
    const checkMobile = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsMobile(window.innerWidth < 768);
          ticking = false;
        });
        ticking = true;
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <main className="relative min-h-screen bg-[#020617] text-[#F8FAFC] font-inter overflow-x-hidden selection:bg-[#22D3EE] selection:text-[#020617]">
      
      {/* Cosmic Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#020617] via-[#020617] to-black opacity-90"></div>
        
        <motion.div
          animate={isMobile ? {} : { scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#6D5DF6] blur-[120px]"
          style={{ opacity: 0.18 }}
        />
        
        <motion.div
          animate={isMobile ? {} : { scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#22D3EE] blur-[150px]"
          style={{ opacity: 0.12 }}
        />
        
        <motion.div
          animate={isMobile ? {} : { scale: [1, 1.15, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[40%] left-[20%] w-[30vw] h-[30vw] rounded-full bg-[#FBBF24] blur-[100px]"
          style={{ opacity: 0.06 }}
        />

        <div 
          className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
          style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}
        ></div>
      </div>

      {/* Main Application Content */}
      <div className="relative z-10 w-full max-w-[1920px] mx-auto flex flex-col">
        <Navbar />
        <Hero />
        <Suspense fallback={<div className="h-40 bg-transparent" />}>
          <About />
          <Events />
          <Competitions />
          <Gallery />
          <FAQ />
          <Contact />
          <Register />
          <BackToTop />
          <Footer />
        </Suspense>
      </div>

    </main>
  );
};

export default App;