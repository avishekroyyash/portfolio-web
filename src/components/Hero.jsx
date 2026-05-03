import React from 'react';
import { motion } from 'framer-motion';
import useTextScramble from '../hooks/useTextScramble';
import pic1 from '../assets/img1.png';
const Hero = () => {
  const title = useTextScramble("Hi, I'm Avishek Roy    Yash", 500);
  const subtitle = useTextScramble("Web Developer.", 1500);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const charVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", damping: 12, stiffness: 100 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="home" className="bg-[#1c1e1c] py-32 md:py-40 px-6 md:px-12 lg:px-40 relative overflow-hidden flex items-center min-h-screen">
      {/* Background blobs */}
      <motion.div 
        animate={{ 
          x: [0, 50, 0],
          y: [0, 30, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] right-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#4a7a4a]/10 rounded-full blur-[80px] md:blur-[120px]"
      />

      <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-stretch lg:items-center gap-16 md:gap-24 w-full relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full lg:flex-1 text-center lg:text-left order-2 lg:order-1"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 md:mb-8">
            <span className="w-2 h-2 bg-[#a4c7a4] rounded-full animate-pulse"></span>
            <span className="text-[#a4c7a4] text-[10px] md:text-xs font-bold uppercase tracking-widest label-font">
              Available for new opportunities
            </span>
          </motion.div>
{/* text-white text-2xl sm:text-5xl md:text-6xl lg:text-8xl font-bold leading-tight mb-6 md:mb-8 */}
          <h1 className=" text-white text-2xl sm:text-5xl md:text-6xl lg:text-5xl font-bold leading-tight mb-6 md:mb-8 ">
            <motion.span className="inline-block mr-2 md:mr-4">
              {title.split("").map((char, i) => (
                <motion.span key={i} variants={charVariants} className="inline-block">
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.span>
            <br />
            <motion.span className="text-[#a4c7a4] inline-block">
              {subtitle.split("").map((char, i) => (
                <motion.span key={i} variants={charVariants} className="inline-block">
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.span>
          </h1>

          <motion.p variants={itemVariants} className="text-[#c0c2c0] text-base md:text-xl mb-10 md:mb-12 w-full  mx-auto lg:mx-0 leading-relaxed">
            Engineering high-performance, accessible, and scalable web applications for forward-thinking companies worldwide.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row flex-wrap gap-4 md:gap-6 justify-center lg:justify-start">
            <motion.a 
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(74, 122, 74, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              href="#"
              className="px-8 md:px-10 py-4 md:py-5 bg-[#4a7a4a] text-white font-bold rounded-xl transition-all shadow-lg shadow-[#4a7a4a]/20 text-center"
            >
              Download CV
            </motion.a>
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: "rgba(74, 122, 74, 0.1)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="px-8 md:px-10 py-4 md:py-5 border-2 border-[#4a7a4a] text-white font-bold rounded-xl transition-all text-center"
            >
              Let's Talk
            </motion.button>
          </motion.div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.8 }}
          className="flex-1 flex justify-center lg:justify-end order-1 lg:order-2 w-full max-w-[400px] lg:max-w-none"
        >
          <div className="relative w-full max-w-[450px]">
            <div className="bg-white p-3 md:p-6 rounded-lg shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700 cursor-pointer">
              <img 
                className="w-full aspect-[4/5] object-cover rounded-sm" 
                alt="Alex" 
                src={pic1} 
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#4a7a4a]/20 rounded-full blur-2xl -z-10"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
