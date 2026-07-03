import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUser, FiMail, FiBriefcase, FiLock, FiCheckCircle, FiShield, FiCpu, FiStar } from 'react-icons/fi';
import { IoPlanetOutline } from 'react-icons/io5';

const passes = [
  { id: 'explorer', name: 'Explorer Pass', price: 'Free', icon: <FiUser />, desc: 'Access to gallery & keynotes' },
  { id: 'innovator', name: 'Innovator Pass', price: '499', icon: <FiCpu />, desc: 'Full hackathon & workshop access' },
  { id: 'commander', name: 'Commander Pass', price: '999', icon: <FiStar />, desc: 'VIP networking & exclusive merch' },
];

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    password: '',
    passType: 'innovator',
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [registrationId, setRegistrationId] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setRegistrationId(`IGN-${Math.floor(1000 + Math.random() * 9000)}-26`);
      setIsSubmitted(true);
    }, 800);
  };

  return (
    <section id="register" className="relative w-full min-h-screen flex items-center justify-center py-32 px-6 overflow-hidden z-10">
      
      {/* Cosmic Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#6D5DF6]/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#22D3EE]/15 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative w-full max-w-6xl flex flex-col lg:flex-row bg-[#020617]/40 backdrop-blur-2xl border border-white/10 rounded-[2rem] shadow-[0_0_50px_rgba(34,211,238,0.1)] overflow-hidden"
      >
        
        {/* Left Side: Mission Briefing */}
        <div className="relative w-full lg:w-5/12 p-10 lg:p-16 flex flex-col justify-between overflow-hidden bg-gradient-to-br from-white/[0.05] to-transparent border-r border-white/5">
          {/* Subtle Grid Overlay */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#22D3EE 1px, transparent 1px), linear-gradient(90deg, #22D3EE 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-[1px] bg-[#22D3EE]"></span>
              <span className="text-[#22D3EE] font-orbitron text-sm font-semibold tracking-[0.2em] uppercase">
                Join The Fleet
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-6 tracking-wide leading-tight">
              INITIATE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6D5DF6] to-[#22D3EE]">LIFTOFF</span>
            </h2>
            
            <p className="text-gray-400 font-inter text-sm md:text-base leading-relaxed mb-8">
              Secure your credentials for IGNITO 2026. Join thousands of developers, designers, and engineers as we build the technology of tomorrow, today.
            </p>
          </div>

          <div className="relative z-10 mt-12 lg:mt-0 flex items-center justify-center opacity-80">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            >
              <IoPlanetOutline className="text-[180px] text-[#6D5DF6]/40 blur-[1px]" />
            </motion.div>
          </div>
        </div>

        {/* Right Side: Interactive Form / Success State */}
        <div className="relative w-full lg:w-7/12 p-10 lg:p-16 bg-[#020617]/60">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                transition={{ duration: 0.5 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
              >
                <h3 className="font-orbitron font-semibold text-2xl text-white mb-2">Create Identity</h3>
                
                {/* Text Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative group">
                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#22D3EE] transition-colors" />
                    <input required type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white font-inter placeholder-gray-600 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-all" />
                  </div>
                  <div className="relative group">
                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#22D3EE] transition-colors" />
                    <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Comlink (Email)" className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white font-inter placeholder-gray-600 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-all" />
                  </div>
                  <div className="relative group">
                    <FiBriefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#22D3EE] transition-colors" />
                    <input required type="text" name="organization" value={formData.organization} onChange={handleChange} placeholder="University / Organization" className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white font-inter placeholder-gray-600 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-all" />
                  </div>
                  <div className="relative group">
                    <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#22D3EE] transition-colors" />
                    <input required type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Access Code (Password)" className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white font-inter placeholder-gray-600 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-all" />
                  </div>
                </div>

                {/* Pass Selection */}
                <div className="mt-4">
                  <p className="text-xs font-orbitron text-gray-400 tracking-widest uppercase mb-4">Select Mission Pass</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {passes.map((pass) => (
                      <button
                        type="button"
                        key={pass.id}
                        onClick={() => setFormData({ ...formData, passType: pass.id })}
                        className={`relative p-4 rounded-xl cursor-pointer text-left transition-all duration-300 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/50 ${
                          formData.passType === pass.id
                            ? 'bg-[#22D3EE]/10 border-[#22D3EE] shadow-[0_0_15px_rgba(34,211,238,0.2)]'
                            : 'bg-white/5 border-white/10 hover:border-white/30'
                        }`}
                      >
                        <div className={`text-xl mb-3 ${formData.passType === pass.id ? 'text-[#22D3EE]' : 'text-gray-500'}`}>
                          {pass.icon}
                        </div>
                        <h4 className="font-orbitron font-bold text-white text-sm mb-1">{pass.name}</h4>
                        <p className="text-[10px] font-inter text-gray-400 mb-3 leading-relaxed">{pass.desc}</p>
                        <div className={`text-sm font-bold font-orbitron ${formData.passType === pass.id ? 'text-[#FBBF24]' : 'text-white'}`}>
                          {pass.price}
                        </div>
                        {formData.passType === pass.id && (
                          <div className="absolute top-3 right-3 text-[#22D3EE]">
                            <FiCheckCircle size={16} />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full mt-6 py-4 bg-gradient-to-r from-[#6D5DF6] to-[#22D3EE] rounded-xl font-orbitron font-bold text-[#020617] tracking-widest uppercase hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/50 transition-all duration-300 flex items-center justify-center gap-3"
                >
                  <FiShield className="text-xl" />
                  <span>Authorize Registration</span>
                </motion.button>
              </motion.form>
            ) : (
              /* Success State: Holographic Boarding Pass */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9, rotateY: 90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
                className="w-full h-full flex flex-col items-center justify-center text-center"
              >
                <div className="relative w-full max-w-sm mx-auto p-8 bg-gradient-to-br from-[#6D5DF6]/20 to-[#22D3EE]/20 border border-[#22D3EE]/50 rounded-2xl backdrop-blur-md shadow-[0_0_40px_rgba(34,211,238,0.3)]">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent opacity-50" />
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: 'spring' }}
                    className="w-20 h-20 mx-auto bg-[#22D3EE]/20 rounded-full flex items-center justify-center mb-6 border border-[#22D3EE]/50"
                  >
                    <FiCheckCircle className="text-4xl text-[#22D3EE]" />
                  </motion.div>
                  
                  <h3 className="font-orbitron font-bold text-2xl text-white mb-2 tracking-widest uppercase">
                    Access Granted
                  </h3>
                  <p className="text-[#22D3EE] font-inter text-sm mb-8 tracking-widest">
                    ID: {registrationId}
                  </p>
                  
                  <div className="bg-[#020617]/50 rounded-xl p-4 text-left border border-white/10 mb-6">
                    <p className="text-xs text-gray-500 font-orbitron uppercase mb-1">Operative</p>
                    <p className="text-white font-inter font-medium mb-4">{formData.name || 'Anonymous'}</p>
                    
                    <p className="text-xs text-gray-500 font-orbitron uppercase mb-1">Clearance Level</p>
                    <p className="text-[#FBBF24] font-orbitron font-bold capitalize">{formData.passType} Pass</p>
                  </div>

                  <button 
                    onClick={() => {
                      setIsSubmitted(false);
                      setRegistrationId('');
                    }}
                    className="text-gray-400 hover:text-white font-inter text-sm transition-colors border-b border-transparent hover:border-white pb-1"
                  >
                    Register another operative
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
};

export default Register;