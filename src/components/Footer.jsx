import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUp, FiTwitter, FiInstagram, FiLinkedin, FiGithub } from 'react-icons/fi';

const Footer = () => {
  const [stars] = useState(() =>
    // Generate random stars for the footer background
    Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      size: Math.random() * 2 + 0.5,
      x: Math.random() * 100,
      y: Math.random() * 100,
      opacity: Math.random() * 0.5 + 0.1,
      duration: Math.random() * 3 + 2,
    }))
  );

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const quickLinks = ['Home', 'About', 'Events', 'Competitions', 'Gallery', 'FAQ', 'Contact'];

  return (
    <footer className="relative w-full bg-[#020617] border-t border-white/10 pt-16 pb-8 overflow-hidden z-20">
      
      {/* Animated Stars Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Star Group A */}
        <motion.div
          animate={{ opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          {stars.filter((_, i) => i % 2 === 0).map((star) => (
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
          animate={{ opacity: [0.1, 0.6, 0.1] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute inset-0"
        >
          {stars.filter((_, i) => i % 2 === 1).map((star) => (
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

        {/* Subtle Bottom Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[200px] bg-gradient-to-t from-[#6D5DF6]/10 to-transparent blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Section */}
          <div className="md:col-span-5 lg:col-span-4 flex flex-col">
            <div className="flex items-center mb-6">
              <span className="font-orbitron font-bold text-3xl tracking-widest text-white">
                IGNITO<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6D5DF6] to-[#22D3EE]">26</span>
              </span>
            </div>
            <p className="text-gray-400 font-inter text-sm leading-relaxed mb-8 max-w-sm">
              The premier space-themed technology and innovation festival. Engineering the future beyond the stars through collaboration, competition, and creation.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: FiTwitter, label: 'Twitter' },
                { Icon: FiInstagram, label: 'Instagram' },
                { Icon: FiLinkedin, label: 'LinkedIn' },
                { Icon: FiGithub, label: 'GitHub' },
              ].map(({ Icon, label }, idx) => (
                <a
                  key={idx}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#22D3EE] hover:border-[#22D3EE]/50 hover:bg-[#22D3EE]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/50 transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 lg:col-span-2 lg:col-start-7 flex flex-col">
            <h4 className="font-orbitron font-semibold text-white tracking-widest uppercase mb-6 text-sm">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.slice(0, 4).map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 font-inter text-sm hover:text-[#22D3EE] transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1px] bg-[#22D3EE] group-hover:w-3 transition-all duration-300"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-2 flex flex-col">
            <h4 className="font-orbitron font-semibold text-white tracking-widest uppercase mb-6 text-sm opacity-0 hidden md:block">
              More Links
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.slice(4).map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 font-inter text-sm hover:text-[#22D3EE] transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1px] bg-[#22D3EE] group-hover:w-3 transition-all duration-300"></span>
                    {link}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#"
                  className="text-gray-400 font-inter text-sm hover:text-[#22D3EE] transition-colors duration-300 flex items-center gap-2 group"
                >
                  <span className="w-0 h-[1px] bg-[#22D3EE] group-hover:w-3 transition-all duration-300"></span>
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 gap-4">
          <p className="text-gray-500 font-inter text-xs tracking-wider">
            &copy; {new Date().getFullYear()} IGNITO Techfest. All rights reserved.
          </p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-gray-400 hover:text-white group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/50 focus-visible:text-white rounded-lg px-2 py-1 transition-colors duration-300"
          >
            <span className="font-orbitron text-xs tracking-widest uppercase">Back to Top</span>
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#22D3EE]/20 group-hover:border-[#22D3EE]/50 group-hover:text-[#22D3EE] transition-all duration-300">
              <FiArrowUp size={14} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;