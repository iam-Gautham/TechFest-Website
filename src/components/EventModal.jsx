import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCheckCircle, FiUsers, FiUser, FiLink, FiTerminal } from 'react-icons/fi';

const EventModal = ({ isOpen, onClose, event }) => {
  const [registrationType, setRegistrationType] = useState('solo');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [prevIsOpen, setPrevIsOpen] = useState(false);

  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (isOpen) {
      setIsSubmitted(false);
      setRegistrationType('solo');
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API registration delay
    setTimeout(() => {
      setIsSubmitted(true);
    }, 800);
  };

  return (
    <AnimatePresence>
      {isOpen && event && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#020617]/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, type: 'spring', bounce: 0.3 }}
            className="relative w-full max-w-2xl bg-[#020617]/90 backdrop-blur-2xl border border-white/10 rounded-[2rem] shadow-[0_0_50px_rgba(34,211,238,0.15)] overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-20 text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-white/5"
            >
              <FiX size={24} />
            </button>

            {/* Modal Header */}
            <div className="relative p-8 border-b border-white/10 overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-br ${event.gradient || 'from-[#22D3EE] to-[#6D5DF6]'} opacity-10`} />
              
              <div className="relative z-10 flex items-start gap-5">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl shadow-lg shrink-0">
                  {event.icon || <FiTerminal className="text-[#22D3EE]" />}
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-orbitron tracking-widest uppercase text-[#22D3EE] px-2 py-0.5 rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10">
                      {event.difficulty || 'Mission'}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-orbitron font-bold text-white mb-2">
                    {event.title}
                  </h3>
                  
                  <p className="text-sm text-gray-400 font-inter leading-relaxed line-clamp-2">
                    {event.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-8 overflow-y-auto custom-scrollbar">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  
                  {/* Registration Type Toggle */}
                  <div className="flex p-1 bg-white/5 border border-white/10 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setRegistrationType('solo')}
                      className={`flex-1 py-3 flex items-center justify-center gap-2 rounded-lg font-orbitron text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/50 ${
                        registrationType === 'solo'
                          ? 'bg-[#22D3EE]/20 text-[#22D3EE] shadow-[0_0_15px_rgba(34,211,238,0.2)]'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <FiUser /> Solo Operative
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => setRegistrationType('team')}
                      className={`flex-1 py-3 flex items-center justify-center gap-2 rounded-lg font-orbitron text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D5DF6]/50 ${
                        registrationType === 'team'
                          ? 'bg-[#6D5DF6]/20 text-[#6D5DF6] shadow-[0_0_15px_rgba(109,93,246,0.2)]'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <FiUsers /> Squad Enlistment
                    </button>
                  </div>

                  {/* Dynamic Inputs */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={registrationType}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col gap-4"
                    >
                      {registrationType === 'team' && (
                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-orbitron text-gray-400 tracking-widest uppercase ml-1">
                            Squad Designation (Team Name)
                          </label>
                          <input 
                            required 
                            type="text" 
                            placeholder="e.g. Cyber Ninjas" 
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white font-inter placeholder-gray-600 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-all" 
                          />
                        </div>
                      )}
                      
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-orbitron text-gray-400 tracking-widest uppercase ml-1">
                          Primary Operative ID (IGNITO-ID)
                        </label>
                        <input 
                          required 
                          type="text" 
                          placeholder="IGN-XXXX-26" 
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white font-inter placeholder-gray-600 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-all" 
                        />
                      </div>

                      {/* Optional Profile Link */}
                      <div className="relative group flex flex-col gap-2">
                        <label className="text-xs font-orbitron text-gray-400 tracking-widest uppercase ml-1">
                          Portfolio / Profile Uplink <span className="text-[#6D5DF6] tracking-normal lowercase">(Optional)</span>
                        </label>
                        <div className="relative">
                          <FiLink className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#22D3EE] transition-colors" />
                          <input 
                            type="url" 
                            placeholder="https://your-portfolio-or-profile.com" 
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white font-inter placeholder-gray-600 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-all" 
                          />
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className={`w-full mt-2 py-4 rounded-xl font-orbitron font-bold text-[#020617] tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 bg-gradient-to-r ${event.gradient || 'from-[#6D5DF6] to-[#22D3EE]'} hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/50`}
                  >
                    Confirm Registration
                  </motion.button>
                </form>
              ) : (
                /* Success State */
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 flex flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
                    className="w-24 h-24 rounded-full bg-[#22D3EE]/20 flex items-center justify-center mb-6 border border-[#22D3EE]/50"
                  >
                    <FiCheckCircle className="text-5xl text-[#22D3EE]" />
                  </motion.div>
                  
                  <h4 className="font-orbitron font-bold text-2xl text-white mb-2">Roster Updated</h4>
                  
                  <p className="text-gray-400 font-inter mb-8">
                    You have successfully enlisted for <span className="text-white font-semibold">{event.title}</span>. Further directives will be sent to your Comlink.
                  </p>
                  
                  <button
                    onClick={onClose}
                    className="px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full font-orbitron text-sm text-white transition-colors"
                  >
                    Return to Mission Board
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default EventModal;