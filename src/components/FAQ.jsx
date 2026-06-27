import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';

const faqData = [
  {
    id: 1,
    question: 'What exactly is IGNITO 2026?',
    answer: 'IGNITO 2026 is a premier, space-themed technology festival that brings together visionaries, developers, and creators. It features hackathons, robotics challenges, design sprints, and expert workshops aimed at pushing the boundaries of technology beyond the stars.',
  },
  {
    id: 2,
    question: 'Who can participate in the events?',
    answer: 'The festival is open to all university students, tech enthusiasts, and early-stage professionals worldwide. Whether you are a coder, designer, or hardware engineer, there is a specialized arena for your skill set.',
  },
  {
    id: 3,
    question: 'Is accommodation provided for offline events?',
    answer: 'Yes! We provide futuristic pod-style accommodations and cosmic-themed meals for all registered participants attending the offline flagship events. Details will be shared upon successful registration.',
  },
  {
    id: 4,
    question: 'How do I register for multiple competitions?',
    answer: 'You can register for multiple events through our central dashboard. Once you create your IGNITO profile, you can add individual competitions to your pass. Make sure your event timings do not clash!',
  },
  {
    id: 5,
    question: 'Is there a registration fee?',
    answer: 'Basic entry to the techfest is free, which includes access to guest lectures and the main gallery. However, premium hackathons and exclusive hands-on workshops require a nominal mission pass fee.',
  },
  {
    id: 6,
    question: 'What are the technical requirements for virtual participation?',
    answer: 'Virtual participants will need a stable internet connection, a modern web browser, and Discord for team communications. Specific hardware requirements for heavy computing events (like Quantum AI) will be provided via cloud instances.',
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative w-full py-24 overflow-hidden z-10">
      
      {/* Background Glow */}
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#22D3EE]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#FBBF24]"></span>
            <span className="text-[#FBBF24] font-orbitron text-sm font-semibold tracking-[0.2em] uppercase">
              Knowledge Base
            </span>
            <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#FBBF24]"></span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-orbitron font-bold text-white tracking-wide"
          >
            FREQUENTLY ASKED <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6D5DF6] to-[#22D3EE]">QUESTIONS</span>
          </motion.h2>
        </div>

        {/* FAQ Accordion */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="flex flex-col gap-4"
        >
          {faqData.map((faq, index) => {
            const isActive = activeIndex === index;

            return (
              <motion.div
                key={faq.id}
                variants={itemVariants}
                className={`relative group bg-white/[0.03] backdrop-blur-md border rounded-xl overflow-hidden transition-colors duration-300 ${
                  isActive ? 'border-[#22D3EE]/40 bg-white/[0.05]' : 'border-white/10 hover:border-[#6D5DF6]/30 hover:bg-white/[0.04]'
                }`}
              >
                {/* Question (Header) */}
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <h3 className={`font-orbitron font-semibold text-base md:text-lg pr-8 transition-colors duration-300 ${
                    isActive ? 'text-[#22D3EE]' : 'text-gray-200 group-hover:text-white'
                  }`}>
                    {faq.question}
                  </h3>
                  
                  <motion.div
                    animate={{ rotate: isActive ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-colors duration-300 ${
                      isActive ? 'bg-[#22D3EE]/10 border-[#22D3EE]/30 text-[#22D3EE]' : 'bg-white/5 border-white/10 text-gray-400 group-hover:text-white group-hover:border-white/30'
                    }`}
                  >
                    <FiChevronDown size={18} />
                  </motion.div>
                </button>

                {/* Answer (Body) */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                    >
                      <div className="p-6 pt-0 text-gray-400 font-inter text-sm md:text-base leading-relaxed border-t border-white/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {/* Left Accent Bar */}
                <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#6D5DF6] to-[#22D3EE] transition-opacity duration-300 ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`} />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;