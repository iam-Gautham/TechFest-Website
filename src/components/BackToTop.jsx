import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoRocketOutline } from 'react-icons/io5';

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Toggle visibility based on scroll position
  useEffect(() => {
    let ticking = false;
    const toggleVisibility = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isOver = window.scrollY > 400;
          setIsVisible((prev) => (prev !== isOver ? isOver : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, y: 50, scale: 0.5 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.5 }}
          whileHover={{ y: -5 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[100] p-3 md:p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full text-white shadow-lg hover:bg-gradient-to-tr hover:from-[#6D5DF6]/20 hover:to-[#22D3EE]/20 hover:border-[#22D3EE]/50 hover:text-[#22D3EE] hover:shadow-[0_0_25px_rgba(34,211,238,0.5)] transition-all duration-300 group focus:outline-none"
          aria-label="Back to top"
        >
          {/* Rocket Icon with subtle take-off animation on hover */}
          <IoRocketOutline className="text-xl md:text-2xl transform -rotate-45 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;