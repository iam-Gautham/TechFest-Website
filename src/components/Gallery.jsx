import React from 'react';
import { motion } from 'framer-motion';

const galleryData = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    title: 'Mission Control',
    subtitle: 'Global Coordination Hub',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800&auto=format&fit=crop',
    title: 'Orbital View',
    subtitle: 'Earth from IGNITO Station',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?q=80&w=800&auto=format&fit=crop',
    title: 'Mars Rover Prototype',
    subtitle: 'Robotics Competition 2025',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=800&auto=format&fit=crop',
    title: 'Liftoff Sequence',
    subtitle: 'Rocketry Finals',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=800&auto=format&fit=crop',
    title: 'Deep Space Nebula',
    subtitle: 'Astrophotography Exhibit',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1538370965046-79c0d6907d47?q=80&w=800&auto=format&fit=crop',
    title: 'Starship Interstellar',
    subtitle: 'Designathon Concept',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

const Gallery = () => {
  return (
    <section id="gallery" className="relative w-full py-24 overflow-hidden z-10">
      
      {/* Background Decor */}
      <div className="absolute top-1/3 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#6D5DF6]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <span className="w-10 h-[1px] bg-[#22D3EE]"></span>
            <span className="text-[#22D3EE] font-orbitron text-sm font-semibold tracking-[0.2em] uppercase">
              Visual Archives
            </span>
            <span className="w-10 h-[1px] bg-[#22D3EE]"></span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-orbitron font-bold text-white tracking-wide"
          >
            IGNITO <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6D5DF6] to-[#22D3EE]">GALLERY</span>
          </motion.h2>
        </div>

        {/* Masonry Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          {galleryData.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="relative group break-inside-avoid overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm cursor-pointer shadow-lg"
            >
              {/* Image with Hover Zoom */}
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-auto object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              
              {/* Glass Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/95 via-[#020617]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Caption Content */}
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out flex flex-col justify-end">
                <div className="w-8 h-[2px] bg-[#22D3EE] mb-3 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100" />
                <h3 className="text-xl font-orbitron font-bold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-[#22D3EE] font-inter text-xs uppercase tracking-widest font-medium">
                  {item.subtitle}
                </p>
              </div>

              {/* Decorative Glass Border Effect */}
              <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 rounded-2xl transition-colors duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;