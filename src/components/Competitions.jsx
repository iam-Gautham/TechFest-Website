import React from 'react';
import { motion } from 'framer-motion';
import { FiTarget, FiAlertCircle, FiCheckCircle, FiLock } from 'react-icons/fi';

const competitionsData = [
  {
    id: 1,
    title: 'Galactic CodeSprint',
    difficulty: 'Hard',
    totalSeats: 100,
    filledSeats: 85,
    status: 'Open',
    description: 'Optimize algorithms for a simulated zero-gravity physics engine. Efficiency is your only lifeline.',
  },
  {
    id: 2,
    title: 'Rover Autonomy',
    difficulty: 'Expert',
    totalSeats: 50,
    filledSeats: 50,
    status: 'Closed',
    description: 'Program an AI to navigate a rover through unpredictable Martian terrain with delayed telemetry.',
  },
  {
    id: 3,
    title: 'Astro UI Challenge',
    difficulty: 'Medium',
    totalSeats: 200,
    filledSeats: 120,
    status: 'Open',
    description: 'Design intuitive, high-contrast interfaces for next-generation interstellar starship consoles.',
  },
  {
    id: 4,
    title: 'Quantum Cryptography',
    difficulty: 'Expert',
    totalSeats: 75,
    filledSeats: 65,
    status: 'Closing Soon',
    description: 'Decrypt intercepted alien signals using advanced quantum computing protocols and algorithms.',
  },
  {
    id: 5,
    title: 'Orbital Mechanics',
    difficulty: 'Hard',
    totalSeats: 150,
    filledSeats: 45,
    status: 'Open',
    description: 'Calculate and map the most fuel-efficient trajectory for deep space exploration probes.',
  },
  {
    id: 6,
    title: 'Exoplanet Data Mining',
    difficulty: 'Medium',
    totalSeats: 300,
    filledSeats: 290,
    status: 'Closing Soon',
    description: 'Analyze vast astronomical datasets to identify patterns and locate habitable exoplanets.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const getStatusColor = (status) => {
  switch (status) {
    case 'Open': return 'text-green-400 bg-green-400/10 border-green-400/20';
    case 'Closing Soon': return 'text-[#FBBF24] bg-[#FBBF24]/10 border-[#FBBF24]/20';
    case 'Closed': return 'text-red-400 bg-red-400/10 border-red-400/20';
    default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
  }
};

const getStatusIcon = (status) => {
  switch (status) {
    case 'Open': return <FiCheckCircle />;
    case 'Closing Soon': return <FiAlertCircle />;
    case 'Closed': return <FiLock />;
    default: return null;
  }
};

const getDifficultyColor = (diff) => {
  switch (diff) {
    case 'Medium': return 'text-[#22D3EE]';
    case 'Hard': return 'text-[#6D5DF6]';
    case 'Expert': return 'text-red-400';
    default: return 'text-white';
  }
};

const Competitions = () => {
  return (
    <section id="competitions" className="relative w-full py-24 overflow-hidden z-10 bg-[#020617]/50">
      
      {/* HUD Grid Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(#22D3EE 1px, transparent 1px), linear-gradient(90deg, #22D3EE 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      />
      
      {/* Background Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-[#22D3EE]/5 blur-[150px] rounded-full pointer-events-none" />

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
            <FiTarget className="text-[#FBBF24] text-xl" />
            <span className="text-[#FBBF24] font-orbitron text-sm font-semibold tracking-[0.2em] uppercase">
              Tactical Arena
            </span>
            <FiTarget className="text-[#FBBF24] text-xl" />
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-orbitron font-bold text-white tracking-wide uppercase"
          >
            Live <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] to-[#6D5DF6]">Competitions</span>
          </motion.h2>
        </div>

        {/* Dashboard Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {competitionsData.map((comp) => {
            const fillPercentage = Math.round((comp.filledSeats / comp.totalSeats) * 100);
            const isClosed = comp.status === 'Closed';

            return (
              <motion.div
                key={comp.id}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative group flex flex-col h-full bg-white/[0.02] backdrop-blur-md border border-[#22D3EE]/20 rounded-xl p-6 overflow-hidden hover:bg-white/[0.04] hover:border-[#22D3EE]/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300"
              >
                {/* Techy Corner Accents */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#22D3EE]/50 rounded-tl-lg" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#22D3EE]/50 rounded-tr-lg" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#22D3EE]/50 rounded-bl-lg" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#22D3EE]/50 rounded-br-lg" />

                {/* Header: Title & Status */}
                <div className="flex justify-between items-start mb-4 gap-4">
                  <h3 className="text-xl font-orbitron font-bold text-white leading-tight">
                    {comp.title}
                  </h3>
                  <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-orbitron tracking-widest uppercase border ${getStatusColor(comp.status)} shrink-0`}>
                    {getStatusIcon(comp.status)}
                    <span>{comp.status}</span>
                  </div>
                </div>

                {/* Difficulty & Description */}
                <div className="mb-6 flex-grow">
                  <div className="flex items-center gap-2 mb-3 text-xs font-orbitron uppercase tracking-wider text-gray-400">
                    Difficulty: <span className={`font-bold ${getDifficultyColor(comp.difficulty)}`}>{comp.difficulty}</span>
                  </div>
                  <p className="text-gray-400 font-inter text-sm leading-relaxed">
                    {comp.description}
                  </p>
                </div>

                {/* Progress Indicator (Seats) */}
                <div className="mb-6">
                  <div className="flex justify-between text-xs font-inter text-gray-300 mb-2">
                    <span>Capacity: {fillPercentage}%</span>
                    <span>{comp.totalSeats - comp.filledSeats} Seats Left</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden relative">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${fillPercentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                      className={`absolute top-0 left-0 h-full rounded-full ${isClosed ? 'bg-red-500' : 'bg-gradient-to-r from-[#6D5DF6] to-[#22D3EE] shadow-[0_0_10px_#22D3EE]'}`}
                    />
                  </div>
                </div>

                {/* Register Button */}
                <button 
                  disabled={isClosed}
                  className={`relative w-full py-3 rounded-lg font-orbitron text-sm font-semibold tracking-widest uppercase transition-all duration-300 overflow-hidden ${
                    isClosed 
                    ? 'bg-white/5 text-gray-500 cursor-not-allowed border border-white/5' 
                    : 'bg-white/5 text-[#22D3EE] border border-[#22D3EE]/30 hover:bg-[#22D3EE] hover:text-[#020617] hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]'
                  }`}
                >
                  {isClosed ? 'Registration Closed' : 'Initialize Link'}
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Competitions;