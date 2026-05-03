import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => (prev >= 100 ? 100 : prev + 1));
    }, 20);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div 
      exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[1000] bg-[#1c1e1c] flex flex-col items-center justify-center"
    >
      <div className="relative w-64 h-px bg-white/10 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="absolute h-full bg-[#4a7a4a]"
        />
      </div>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 flex flex-col items-center"
      >
        <span className="text-[#a4c7a4] text-[10px] font-bold uppercase tracking-[0.3em] mb-2">Portfolio</span>
        <span className="text-white text-3xl font-bold font-display">{progress}%</span>
      </motion.div>
    </motion.div>
  );
};

export default Preloader;
