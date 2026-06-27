import React from 'react';
import { motion } from 'framer-motion';
import { IoEarthOutline } from 'react-icons/io5';
import { FiUsers, FiCalendar, FiMonitor, FiAward } from 'react-icons/fi';

const stats = [
  {
    id: 1,
    title: 'Participants',
    value: '5000+',
    icon: <FiUsers className="text-[#22D3EE] text-3xl mb-4" />,
  },
  {
    id: 2,
    title: 'Events',
    value: '50+',
    icon: <FiCalendar className="text-[#6D5DF6] text-3xl mb-4" />,
  },
  {
    id: 3,
    title: 'Workshops',
    value: '20+',
    icon: <FiMonitor className="text-[#FBBF24] text-3xl mb-4" />,
  },
  {
    id: 4,
    title: 'Prize Pool',
    value: '$10K+',
    icon: <FiAward className="text-[#22D3EE] text-3xl mb-4" />,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const About = () => {
  return (
    <section id="about" className="relative w-full py-24 md:py-32 overflow-hidden z-10">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#6D5DF6]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Animated Earth */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative flex justify-center items-center w-full max-w-[400px] lg:max-w-[500px] mx-auto aspect-square"
          >
            {/* Outer dashed orbit */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 border-[2px] border-dashed border-[#22D3EE]/20 rounded-full"
            />
            {/* Middle solid orbit */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-8 md:inset-12 border border-[#6D5DF6]/30 rounded-full"
            />
            {/* Inner accent orbit */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-16 md:inset-24 border border-[#FBBF24]/20 rounded-full"
            />
            
            {/* Core Glow */}
            <div className="absolute inset-20 md:inset-32 bg-[#22D3EE]/10 blur-[50px] rounded-full" />
            
            {/* Floating Earth Icon */}
            <motion.div
              animate={{ y: [-15, 15, -15] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10"
            >
              <IoEarthOutline className="text-[160px] md:text-[220px] text-[#22D3EE] drop-shadow-[0_0_40px_rgba(34,211,238,0.5)] opacity-90" />
            </motion.div>

            {/* Orbiting Satellite/Dot */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 z-20"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#6D5DF6] rounded-full shadow-[0_0_15px_#6D5DF6]" />
            </motion.div>
          </motion.div>

          {/* Right Column: Content & Stats */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="flex flex-col"
          >
            {/* Heading Section */}
            <motion.div variants={itemVariants} className="mb-4 flex items-center gap-3">
              <span className="w-10 h-[1px] bg-[#6D5DF6]"></span>
              <span className="text-[#6D5DF6] font-orbitron text-sm md:text-base font-semibold tracking-[0.2em] uppercase">
                Discover The Unknown
              </span>
            </motion.div>
            
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-6 tracking-wide drop-shadow-lg"
            >
              ABOUT <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] to-[#6D5DF6]">IGNITO</span>
            </motion.h2>
            
            <motion.p
              variants={itemVariants}
              className="text-gray-300 font-inter text-lg leading-relaxed mb-12 font-light"
            >
              Prepare for liftoff. IGNITO 2026 is a premier space-themed technology and innovation festival designed to push the boundaries of human potential. Join thousands of visionaries, developers, and creators as we embark on a mission to engineer the future of technology beyond the stars.
            </motion.p>

            {/* Statistics Grid */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-2 gap-4 md:gap-6"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.id}
                  variants={itemVariants}
                  className="relative group bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 overflow-hidden hover:bg-white/[0.08] hover:border-white/20 hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Subtle hover gradient background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#6D5DF6]/10 to-[#22D3EE]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Card Content */}
                  <div className="relative z-10 flex flex-col items-start">
                    {stat.icon}
                    <h3 className="text-3xl md:text-4xl font-orbitron font-bold text-white mb-2 drop-shadow-md">
                      {stat.value}
                    </h3>
                    <p className="text-gray-400 font-inter text-xs md:text-sm uppercase tracking-[0.15em] font-medium group-hover:text-gray-300 transition-colors">
                      {stat.title}
                    </p>
                  </div>
                  
                  {/* Decorative corner accent */}
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-tl from-[#6D5DF6]/30 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default About;