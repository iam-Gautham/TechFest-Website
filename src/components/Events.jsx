import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiAward, FiBarChart } from 'react-icons/fi';
import EventModal from './EventModal';
import { eventsData } from '../data/events';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const Events = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedEvent(null), 300);
  };

  return (
    <>
      <section id="events" className="relative w-full py-24 overflow-hidden z-10">
        
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#22D3EE]/5 blur-[70px] md:blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#6D5DF6]/10 blur-[70px] md:blur-[150px] rounded-full pointer-events-none" />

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
              <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#22D3EE]"></span>
              <span className="text-[#22D3EE] font-orbitron text-sm font-semibold tracking-[0.2em] uppercase">
                Proving Grounds
              </span>
              <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#22D3EE]"></span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-orbitron font-bold text-white tracking-wide"
            >
              FLAGSHIP <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6D5DF6] to-[#22D3EE]">EVENTS</span>
            </motion.h2>
          </div>

          {/* Events Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {eventsData.map((event) => (
              <motion.div
                key={event.id}
                variants={cardVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative group h-full"
              >
                {/* Hover Glow Effect */}
                <div className={`absolute -inset-0.5 bg-gradient-to-br ${event.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                
                {/* Card Container (Gradient Border) */}
                <div className="relative h-full p-[1px] rounded-2xl bg-gradient-to-br from-white/10 to-transparent group-hover:from-white/30 transition-colors duration-500">
                  
                  {/* Glassmorphism Inner */}
                  <div className="relative h-full bg-[#020617]/80 backdrop-blur-xl rounded-[15px] p-6 flex flex-col overflow-hidden">
                    
                    {/* Subtle top-right gradient splash inside card */}
                    <div className={`absolute -top-12 -right-12 w-24 h-24 bg-gradient-to-br ${event.gradient} blur-3xl opacity-20`} />

                    {/* Header: Icon & Title */}
                    <div className="flex items-center gap-4 mb-4 relative z-10">
                      <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shadow-lg group-hover:border-white/30 transition-colors duration-300">
                        {event.icon}
                      </div>
                      <h3 className="text-xl font-orbitron font-bold text-white group-hover:text-[#22D3EE] transition-colors duration-300">
                        {event.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 font-inter text-sm leading-relaxed mb-6 flex-grow relative z-10">
                      {event.description}
                    </p>

                    {/* Badges / Stats */}
                    <div className="grid grid-cols-2 gap-3 mb-6 relative z-10">
                      <div className="flex items-center gap-2 bg-white/5 rounded-lg p-2 border border-white/5">
                        <FiAward className="text-[#FBBF24]" />
                        <span className="text-xs font-inter font-medium text-gray-300">{event.prize}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-white/5 rounded-lg p-2 border border-white/5">
                        <FiClock className="text-[#22D3EE]" />
                        <span className="text-xs font-inter font-medium text-gray-300">{event.duration}</span>
                      </div>
                      <div className="col-span-2 flex items-center gap-2 bg-white/5 rounded-lg p-2 border border-white/5">
                        <FiBarChart className={
                          event.difficulty === 'Expert' ? 'text-red-400' :
                          event.difficulty === 'Hard' ? 'text-orange-400' : 'text-green-400'
                        } />
                        <span className="text-xs font-inter font-medium text-gray-300">
                          Difficulty: <span className="text-white">{event.difficulty}</span>
                        </span>
                      </div>
                    </div>

                    {/* Register Button */}
                    <button 
                      onClick={() => openModal(event)}
                      className="relative z-10 w-full py-3 rounded-xl font-orbitron text-sm font-semibold tracking-widest uppercase overflow-hidden group/btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/50"
                    >
                      <div className={`absolute inset-0 bg-white/10 border border-white/20 rounded-xl transition-all duration-300 group-hover/btn:bg-gradient-to-r ${event.gradient} group-hover/btn:border-transparent`} />
                      <span className="relative z-20 text-white group-hover/btn:text-[#020617] transition-colors duration-300">
                        Register Now
                      </span>
                    </button>

                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <EventModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        event={selectedEvent} 
      />
    </>
  );
};

export default Events;