import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaUserAstronaut } from 'react-icons/fa';
import { IoPlanetOutline } from 'react-icons/io5';
import { FiChevronDown } from 'react-icons/fi';

const Hero = () => {
  // Parallax configuration
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Parallax layers (different translation values for depth)
  const bgX = useTransform(smoothX, [-1, 1], [-15, 15]);
  const bgY = useTransform(smoothY, [-1, 1], [-15, 15]);
  const astronautX = useTransform(smoothX, [-1, 1], [40, -40]);
  const astronautY = useTransform(smoothY, [-1, 1], [40, -40]);
  const planetX = useTransform(smoothX, [-1, 1], [-60, 60]);
  const planetY = useTransform(smoothY, [-1, 1], [-60, 60]);

  const handleMouseMove = (e) => {
    // Normalize mouse coordinates to range [-1, 1]
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    mouseX.set(x);
    mouseY.set(y);
  };

  // Generate static starfield on mount to avoid hydration issues
  const [stars] = useState(() =>
    Array.from({ length: 120 }).map((_, i) => ({
      id: i,
      size: Math.random() * 2.5 + 0.5,
      x: Math.random() * 100,
      y: Math.random() * 100,
      opacity: Math.random() * 0.7 + 0.3,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
    }))
  );

  // Pre-generate shooting star coordinates to keep them stable and pure
  const [shootingStars] = useState(() =>
    [1, 2, 3].map((i) => ({
      id: i,
      delay: i * 3.5 + Math.random() * 2,
      top: Math.random() * 30,
      right: Math.random() * 30,
    }))
  );

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative w-full h-screen min-h-[600px] flex flex-col items-center justify-center overflow-hidden bg-[#020617]"
    >
      {/* 1. Deep Space Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#6D5DF6]/20 via-[#020617] to-[#020617] pointer-events-none z-0" />

      {/* 2. Parallax Starfield */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="absolute inset-[-5%] w-[110%] h-[110%] pointer-events-none z-0"
      >
        {/* Star Group A */}
        <motion.div
          animate={{ opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          {stars.filter((_, i) => i % 3 === 0).map((star) => (
            <div
              key={star.id}
              className="absolute bg-white rounded-full"
              style={{
                width: star.size,
                height: star.size,
                left: `${star.x}%`,
                top: `${star.y}%`,
                opacity: star.opacity,
              }}
            />
          ))}
        </motion.div>

        {/* Star Group B */}
        <motion.div
          animate={{ opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute inset-0"
        >
          {stars.filter((_, i) => i % 3 === 1).map((star) => (
            <div
              key={star.id}
              className="absolute bg-white rounded-full"
              style={{
                width: star.size,
                height: star.size,
                left: `${star.x}%`,
                top: `${star.y}%`,
                opacity: star.opacity,
              }}
            />
          ))}
        </motion.div>

        {/* Star Group C */}
        <motion.div
          animate={{ opacity: [0.1, 0.7, 0.1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute inset-0"
        >
          {stars.filter((_, i) => i % 3 === 2).map((star) => (
            <div
              key={star.id}
              className="absolute bg-white rounded-full"
              style={{
                width: star.size,
                height: star.size,
                left: `${star.x}%`,
                top: `${star.y}%`,
                opacity: star.opacity,
              }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* 3. Shooting Stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {shootingStars.map((star) => (
          <motion.div
            key={`shooting-star-${star.id}`}
            initial={{ x: '120vw', y: '-20vh', opacity: 1 }}
            animate={{ x: '-20vw', y: '100vh', opacity: 0 }}
            transition={{
              duration: 1.2,
              delay: star.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute w-40 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent transform -rotate-45"
            style={{
              top: `${star.top}%`,
              right: `${star.right}%`,
            }}
          />
        ))}
      </div>

      {/* 4. Parallax Illustrations */}
      <motion.div
        style={{ x: planetX, y: planetY }}
        className="absolute top-[15%] right-[5%] md:right-[15%] text-[#6D5DF6]/20 pointer-events-none blur-[2px] z-0"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        >
          <IoPlanetOutline className="text-[200px] md:text-[300px]" />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ x: astronautX, y: astronautY }}
        className="absolute bottom-[20%] left-[5%] md:left-[15%] text-[#22D3EE]/30 pointer-events-none z-0"
      >
        <motion.div
          animate={{ y: [-20, 20, -20], rotate: [-10, 10, -10] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FaUserAstronaut className="text-[100px] md:text-[150px]" />
        </motion.div>
      </motion.div>

      {/* 5. Main Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-6xl mt-16 md:mt-0">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-6 flex items-center justify-center gap-3"
        >
          <span className="h-[1px] w-8 md:w-16 bg-gradient-to-r from-transparent to-[#FBBF24]"></span>
          <h2 className="text-[#FBBF24] font-orbitron text-xs md:text-sm font-semibold tracking-[0.3em] uppercase drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]">
            Mission: Beyond The Stars
          </h2>
          <span className="h-[1px] w-8 md:w-16 bg-gradient-to-l from-transparent to-[#FBBF24]"></span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-6xl md:text-8xl lg:text-9xl font-orbitron font-black text-white mb-6 tracking-tight drop-shadow-2xl"
        >
          IGNITO <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6D5DF6] to-[#22D3EE]">2026</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-300 font-inter text-lg md:text-2xl lg:text-3xl max-w-3xl mb-12 font-light leading-relaxed"
        >
          Engineering the Future Beyond the Stars
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full max-w-md sm:max-w-none mx-auto px-6 sm:px-0"
        >
          {/* Glassmorphism Button */}
          <button 
            onClick={() => scrollToSection('events')}
            className="group relative w-full sm:w-auto min-w-[220px] px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-full font-orbitron font-semibold text-white tracking-widest hover:bg-white/10 hover:border-white/30 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Explore Events
            </span>
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-[#22D3EE]/20 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
          </button>

          {/* Solid Gradient Button */}
          <button 
            onClick={() => scrollToSection('register')}
            className="w-full sm:w-auto min-w-[220px] px-8 py-4 bg-gradient-to-r from-[#6D5DF6] to-[#22D3EE] rounded-full font-orbitron font-bold text-[#020617] tracking-widest hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            Register Now
          </button>
        </motion.div>
      </div>

      {/* 6. Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center cursor-pointer z-20 group"
        onClick={() => scrollToSection('about')}
      >
        <span className="text-gray-400 font-inter text-xs tracking-widest uppercase mb-2 group-hover:text-white transition-colors duration-300">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-sm group-hover:border-[#22D3EE]/50 transition-colors duration-300"
        >
          <FiChevronDown className="text-white text-xl" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;