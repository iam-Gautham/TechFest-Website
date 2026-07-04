import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const navLinks = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Events', id: 'events' },
  { name: 'Competitions', id: 'competitions' },
  { name: 'Gallery', id: 'gallery' },
  { name: 'FAQ', id: 'faq' },
  { name: 'Contact', id: 'contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Passive scroll listener for scrolled styling state
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 50;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver to set active section asynchronously without layout reflows.
  // Account for lazy-loaded sections by dynamically observing them as they mount.
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px',
      threshold: 0.1,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const targetIds = [...navLinks, { id: 'register' }].map((link) => link.id);
    const observedElements = new Set();

    const checkAndObserve = () => {
      let allObserved = true;
      targetIds.forEach((id) => {
        if (!observedElements.has(id)) {
          const el = document.getElementById(id);
          if (el) {
            observer.observe(el);
            observedElements.add(id);
          } else {
            allObserved = false;
          }
        }
      });
      return allObserved;
    };

    // Attempt to observe already-mounted elements
    const isComplete = checkAndObserve();

    // If some lazy-loaded elements are not mounted yet, use MutationObserver to discover them
    if (!isComplete) {
      const mutationObserver = new MutationObserver(() => {
        if (checkAndObserve()) {
          mutationObserver.disconnect();
        }
      });
      const targetNode = document.getElementById('root') || document.body;
      mutationObserver.observe(targetNode, {
        childList: true,
        subtree: true,
      });

      return () => {
        mutationObserver.disconnect();
        observer.disconnect();
      };
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  // Close mobile menu on scroll or click outside of header
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleDocumentClick = (e) => {
      if (document.body.contains(e.target) && !e.target.closest('header')) {
        setIsMobileMenuOpen(false);
      }
    };

    const handleWindowScroll = () => {
      setIsMobileMenuOpen(false);
    };

    document.addEventListener('click', handleDocumentClick);
    window.addEventListener('scroll', handleWindowScroll, { passive: true });

    return () => {
      document.removeEventListener('click', handleDocumentClick);
      window.removeEventListener('scroll', handleWindowScroll);
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = useCallback((id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-[#020617]/75 backdrop-blur-md lg:backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-white/10 py-3'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        
        {/* Animated Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex items-center cursor-pointer group"
          onClick={() => handleNavClick('home')}
        >
          <span className="font-orbitron font-bold text-2xl md:text-3xl tracking-widest text-white group-hover:text-[#22D3EE] transition-colors duration-300">
            IGNITO<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6D5DF6] to-[#22D3EE]">26</span>
          </span>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex space-x-8 items-center">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <button
                onClick={() => handleNavClick(link.id)}
                className={`text-sm font-orbitron uppercase tracking-widest transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/50 focus-visible:text-white rounded-md px-1.5 py-0.5 ${
                  activeSection === link.id ? 'text-white' : 'text-gray-400 hover:text-[#22D3EE]'
                }`}
              >
                {link.name}
              </button>
              
              {/* Animated Active Indicator */}
              {activeSection === link.id && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute -bottom-2 left-0 w-full h-[2px] bg-gradient-to-r from-[#6D5DF6] to-[#22D3EE] rounded-full shadow-[0_0_10px_#22D3EE]"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </motion.div>
          ))}
          
          {/* CTA Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            onClick={() => handleNavClick('register')}
            className="ml-4 px-6 py-2.5 rounded-full font-orbitron font-bold text-sm tracking-widest bg-gradient-to-r from-[#6D5DF6] to-[#22D3EE] text-[#020617] hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/50 transition-all duration-300"
          >
            REGISTER
          </motion.button>
        </nav>

        {/* Mobile Menu Toggle Button */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsMobileMenuOpen(!isMobileMenuOpen);
            }}
            className="text-gray-300 hover:text-[#22D3EE] transition-colors duration-300 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden absolute top-full left-0 w-full bg-[#020617]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col px-6 py-6 space-y-5">
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-left text-lg font-orbitron tracking-widest uppercase transition-colors flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/50 rounded px-1.5 ${
                    activeSection === link.id
                      ? 'text-[#22D3EE]'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {activeSection === link.id && (
                    <span className="w-2 h-2 rounded-full bg-[#22D3EE] mr-3 shadow-[0_0_8px_#22D3EE]"></span>
                  )}
                  {link.name}
                </motion.button>
              ))}
              <motion.button 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                onClick={() => handleNavClick('register')}
                className="mt-4 w-full px-6 py-3.5 rounded-lg font-orbitron font-bold text-sm tracking-widest bg-gradient-to-r from-[#6D5DF6] to-[#22D3EE] text-[#020617] shadow-[0_0_15px_rgba(109,93,246,0.4)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/50 transition-all"
              >
                REGISTER NOW
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;