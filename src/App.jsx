import { lazy, Suspense } from 'react';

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
  return (
    <main className="relative min-h-screen bg-[#020617] text-[#F8FAFC] font-inter overflow-x-hidden selection:bg-[#22D3EE] selection:text-[#020617]">
      
      {/* Cosmic Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#020617] via-[#020617] to-black opacity-90"></div>
        
        <div
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#6D5DF6] blur-[60px] md:blur-[120px] animate-glow-1"
          style={{ opacity: 0.18 }}
        />
        
        <div
          className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#22D3EE] blur-[80px] md:blur-[150px] animate-glow-2"
          style={{ opacity: 0.12 }}
        />
        
        <div
          className="absolute top-[40%] left-[20%] w-[30vw] h-[30vw] rounded-full bg-[#FBBF24] blur-[50px] md:blur-[100px] animate-glow-3"
          style={{ opacity: 0.06 }}
        />

        <div 
          className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
        ></div>
      </div>

      {/* Main Application Content */}
      <div className="relative z-10 w-full max-w-[1920px] mx-auto flex flex-col">
        <Navbar />
        <Hero />
        
        <Suspense fallback={<div className="min-h-[400px] opacity-0" />}>
          <About />
        </Suspense>
        
        <Suspense fallback={<div className="min-h-[600px] opacity-0" />}>
          <Events />
        </Suspense>
        
        <Suspense fallback={<div className="min-h-[600px] opacity-0" />}>
          <Competitions />
        </Suspense>
        
        <Suspense fallback={<div className="min-h-[500px] opacity-0" />}>
          <Gallery />
        </Suspense>
        
        <Suspense fallback={<div className="min-h-[400px] opacity-0" />}>
          <FAQ />
        </Suspense>
        
        <Suspense fallback={<div className="min-h-[500px] opacity-0" />}>
          <Contact />
        </Suspense>
        
        <Suspense fallback={<div className="min-h-[600px] opacity-0" />}>
          <Register />
        </Suspense>
        
        <Suspense fallback={null}>
          <BackToTop />
        </Suspense>
        
        <Suspense fallback={<div className="min-h-[300px] opacity-0" />}>
          <Footer />
        </Suspense>
      </div>

    </main>
  );
};

export default App;