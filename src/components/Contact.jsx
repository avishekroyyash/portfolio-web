import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Contact = () => {
  const revealRef = useScrollReveal();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: 'Project Inquiry',
    message: ''
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setFormData({ fullName: '', email: '', subject: 'Project Inquiry', message: '' });
    }, 1500);
  };

  const formItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="contact" ref={revealRef} className="bg-[#0c2214] py-20 md:py-32 px-6 md:px-12 lg:px-40 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-[#4a7a4a]/5 rounded-full blur-[80px] md:blur-[120px] -mr-32 -mt-32 md:-mr-64 md:-mt-64"></div>
      
      <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-stretch lg:items-center gap-16 md:gap-24 relative z-10">
        
        {/* Left Side */}
        <div className="w-full lg:flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 md:mb-10 leading-tight">
              Let's build <br className="hidden md:block" />
              something <br className="hidden md:block" />
              <span className="text-[#a4c7a4]">extraordinary</span> <br className="hidden md:block" />
              together.
            </h2>
            
            <p className="text-[#a4c7a4] text-lg md:text-xl leading-relaxed mb-12 md:mb-16 w-full  md:max-w-l mx-auto lg:mx-0 opacity-80">
                 Whether you have a specific project in mind or just want to say hi, my inbox is always open.
            </p>
            
            <div className="space-y-6 md:space-y-10">
              <motion.div whileHover={{ x: 10 }} className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 group cursor-pointer">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#1a3a2a] rounded-xl md:rounded-2xl flex items-center justify-center group-hover:bg-[#4a7a4a] transition-all duration-300">
                  <span className="material-symbols-outlined text-2xl md:text-3xl">mail</span>
                </div>
                <div>
                  <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-[#a4c7a4] mb-1">Email Me</p>
                  <p className="text-xl md:text-2xl font-bold">avishekroyyash@gmail.com</p>
                </div>
              </motion.div>
              
              <motion.div whileHover={{ x: 10 }} className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 group cursor-pointer">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-[#1a3a2a] rounded-xl md:rounded-2xl flex items-center justify-center group-hover:bg-[#4a7a4a] transition-all duration-300">
                  <span className="material-symbols-outlined text-2xl md:text-3xl">phone_iphone</span>
                </div>
                <div>
                  <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-[#a4c7a4] mb-1">Call Anytime</p>
                  <p className="text-xl md:text-2xl font-bold">01624411509</p>
                </div>
              </motion.div>
            </div>

            <div className="flex justify-center lg:justify-start gap-4 md:gap-6 mt-12 md:mt-20">
              <motion.a whileHover={{ y: -5, backgroundColor: "#4a7a4a" }} href="#" className="w-12 h-12 md:w-14 md:h-14 bg-[#1a3a2a] rounded-xl md:rounded-2xl flex items-center justify-center transition-all duration-300">
                <span className="material-symbols-outlined">share</span>
              </motion.a>
              <motion.a whileHover={{ y: -5, backgroundColor: "#4a7a4a" }} href="#" className="w-12 h-12 md:w-14 md:h-14 bg-[#1a3a2a] rounded-xl md:rounded-2xl flex items-center justify-center transition-all duration-300">
                <span className="material-symbols-outlined">hub</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Right Side - Form Card */}
        <div className="w-full lg:flex-1 max-w-[600px] mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 md:p-16 rounded-2xl md:rounded-[3rem] shadow-2xl text-[#101319]"
          >
            {status === 'success' ? (
              <div className="text-center py-10 md:py-20">
                <div className="w-20 h-20 bg-[#e7f3e7] rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-4xl text-[#4a7a4a]">check_circle</span>
                </div>
                <h3 className="text-3xl font-bold mb-4">Message Sent!</h3>
                <p className="text-gray-500 mb-8">Thanks for reaching out! Alex will get back to you shortly.</p>
                <button onClick={() => setStatus('idle')} className="px-10 py-4 bg-[#4a7a4a] text-white font-bold rounded-xl shadow-lg shadow-[#4a7a4a]/20">
                  Send Another
                </button>
              </div>
            ) : (
              <motion.form 
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                onSubmit={handleSubmit} 
                className="space-y-6 md:space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div variants={formItemVariants}>
                    <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 ml-1">First Name</label>
                    <input 
                      name="fullName" value={formData.fullName} onChange={handleChange} required
                      className="w-full px-5 py-3 md:py-4 bg-[#f9f9fb] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#4a7a4a] transition-all" 
                      placeholder="Jane" type="text" 
                    />
                  </motion.div>
                  <motion.div variants={formItemVariants}>
                    <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 ml-1">Last Name</label>
                    <input 
                      className="w-full px-5 py-3 md:py-4 bg-[#f9f9fb] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#4a7a4a] transition-all" 
                      placeholder="Smith" type="text" 
                    />
                  </motion.div>
                </div>
                <motion.div variants={formItemVariants}>
                  <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 ml-1">Subject</label>
                  <select 
                    name="subject" value={formData.subject} onChange={handleChange}
                    className="w-full px-5 py-3 md:py-4 bg-[#f9f9fb] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#4a7a4a] transition-all"
                  >
                    <option>Project Inquiry</option>
                    <option>General Message</option>
                  </select>
                </motion.div>
                <motion.div variants={formItemVariants}>
                  <label className="block text-[10px] font-bold uppercase tracking-widest mb-2 ml-1">Your Message</label>
                  <textarea 
                    name="message" value={formData.message} onChange={handleChange} required
                    className="w-full px-5 py-4 bg-[#f9f9fb] border-2 border-transparent rounded-xl focus:outline-none focus:border-[#4a7a4a] min-h-[150px] resize-none transition-all" 
                    placeholder="Tell me about your project..." 
                  ></textarea>
                </motion.div>
                <motion.button 
                  variants={formItemVariants}
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  type="submit" disabled={status === 'loading'}
                  className="w-full py-4 md:py-5 bg-[#4a7a4a] text-white font-bold rounded-xl shadow-xl shadow-[#4a7a4a]/20 flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                  <span className="material-symbols-outlined text-xl">send</span>
                </motion.button>
              </motion.form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
