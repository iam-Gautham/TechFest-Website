import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiTwitter, FiGithub, FiLinkedin, FiInstagram, FiCheckCircle } from 'react-icons/fi';

const contactInfo = [
  {
    id: 1,
    icon: <FiMail className="text-2xl text-[#22D3EE]" />,
    label: 'Secure Channel',
    value: 'comm@ignito2026.space',
  },
  {
    id: 2,
    icon: <FiPhone className="text-2xl text-[#6D5DF6]" />,
    label: 'Direct Uplink',
    value: '+1 (800) 555-0199',
  },
  {
    id: 3,
    icon: <FiMapPin className="text-2xl text-[#FBBF24]" />,
    label: 'Mission Control',
    value: 'Sector 4, Innovation Hub, Earth',
  },
];

const socialLinks = [
  { id: 1, icon: <FiTwitter />, href: '#', label: 'Twitter' },
  { id: 2, icon: <FiGithub />, href: '#', label: 'GitHub' },
  { id: 3, icon: <FiLinkedin />, href: '#', label: 'LinkedIn' },
  { id: 4, icon: <FiInstagram />, href: '#', label: 'Instagram' },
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

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate transmission delay
    setTimeout(() => {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      // Reset back to the form after a few seconds
      setTimeout(() => setIsSubmitted(false), 4000);
    }, 800);
  };

  return (
    <section id="contact" className="relative w-full py-24 overflow-hidden z-10">
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-[#6D5DF6]/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#22D3EE]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Mission Control Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="flex flex-col"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-4">
              <span className="w-10 h-[1px] bg-[#6D5DF6]"></span>
              <span className="text-[#6D5DF6] font-orbitron text-sm font-semibold tracking-[0.2em] uppercase">
                Establish Connection
              </span>
            </motion.div>
            
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-6 tracking-wide leading-tight"
            >
              CONTACT <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] to-[#6D5DF6]">MISSION CONTROL</span>
            </motion.h2>
            
            <motion.p
              variants={itemVariants}
              className="text-gray-400 font-inter text-lg leading-relaxed mb-12 font-light max-w-md"
            >
              Have questions about the events, registration, or partnerships? Transmit a message to our headquarters and we will respond at lightspeed.
            </motion.p>

            <div className="flex flex-col gap-8 mb-12">
              {contactInfo.map((info) => (
                <motion.div key={info.id} variants={itemVariants} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shadow-lg group-hover:bg-white/10 group-hover:border-[#22D3EE]/30 transition-all duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-gray-500 font-orbitron text-xs tracking-widest uppercase mb-1">
                      {info.label}
                    </p>
                    <p className="text-white font-inter text-lg font-medium group-hover:text-[#22D3EE] transition-colors duration-300">
                      {info.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  aria-label={social.label}
                  className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gradient-to-br hover:from-[#6D5DF6] hover:to-[#22D3EE] hover:border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/50 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                >
                  {social.icon}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Glassmorphism Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative w-full"
          >
            {/* Form Glass Container */}
            <div className="relative bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-10 shadow-2xl overflow-hidden">
              
              {/* Corner Accents */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#22D3EE]/20 to-transparent opacity-50 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-[#6D5DF6]/20 to-transparent opacity-50 pointer-events-none" />

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleSubmit}
                    className="relative z-10 flex flex-col gap-6"
                  >
                    
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-xs font-orbitron text-gray-400 tracking-widest uppercase ml-1">
                        Operative Name
                      </label>
                      <input
                        required
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="w-full bg-[#020617]/50 border border-white/10 rounded-lg px-5 py-4 text-white font-inter placeholder-gray-600 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-all duration-300"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-xs font-orbitron text-gray-400 tracking-widest uppercase ml-1">
                        Comlink (Email)
                      </label>
                      <input
                        required
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        className="w-full bg-[#020617]/50 border border-white/10 rounded-lg px-5 py-4 text-white font-inter placeholder-gray-600 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-all duration-300"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="subject" className="text-xs font-orbitron text-gray-400 tracking-widest uppercase ml-1">
                        Subject Directive
                      </label>
                      <input
                        required
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Enter subject"
                        className="w-full bg-[#020617]/50 border border-white/10 rounded-lg px-5 py-4 text-white font-inter placeholder-gray-600 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-all duration-300"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-xs font-orbitron text-gray-400 tracking-widest uppercase ml-1">
                        Transmission
                      </label>
                      <textarea
                        required
                        id="message"
                        name="message"
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Type your message here..."
                        className="w-full bg-[#020617]/50 border border-white/10 rounded-lg px-5 py-4 text-white font-inter placeholder-gray-600 focus:outline-none focus:border-[#22D3EE] focus:ring-1 focus:ring-[#22D3EE] transition-all duration-300 resize-none"
                      ></textarea>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full flex items-center justify-center gap-3 mt-4 py-4 bg-gradient-to-r from-[#6D5DF6] to-[#22D3EE] rounded-lg font-orbitron font-bold text-[#020617] tracking-widest uppercase hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/50 transition-all duration-300"
                    >
                      <span>Initiate Transfer</span>
                      <FiSend className="text-xl" />
                    </motion.button>
                    
                  </motion.form>
                ) : (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, type: 'spring', bounce: 0.3 }}
                    className="relative z-10 flex flex-col items-center justify-center text-center py-16"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', bounce: 0.5, delay: 0.1 }}
                      className="w-20 h-20 rounded-full bg-[#22D3EE]/20 flex items-center justify-center mb-6 border border-[#22D3EE]/50"
                    >
                      <FiCheckCircle className="text-4xl text-[#22D3EE]" />
                    </motion.div>
                    <h4 className="font-orbitron font-bold text-xl text-white mb-2">Transmission Sent</h4>
                    <p className="text-gray-400 font-inter text-sm max-w-xs">
                      Mission Control has received your message and will respond via Comlink shortly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;
