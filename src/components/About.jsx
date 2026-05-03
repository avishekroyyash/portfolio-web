import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { motion } from 'framer-motion';

const About = () => {
  const revealRef = useScrollReveal();
  
  return (
    <section id="about" ref={revealRef} className="py-20 md:py-32 px-6 md:px-12 lg:px-40 bg-white">
      <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-12 md:gap-20 items-center w-full">
        <motion.div 
          className="w-full lg:w-1/2"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative group">
             <div className="absolute -inset-4 bg-[#f5f5f5] rounded-2xl -z-10 group-hover:bg-[#4a7a4a]/5 transition-colors"></div>
             <img 
              className="rounded-xl shadow-xl w-full h-[300px] md:h-[450px] object-cover" 
              alt="Laptop on desk" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCu2eJZcbg9_fToWroW8VrXPtb-6BgXshHrYF2yYuyrXLyOkSl57o-rIqhHdp17oINoWTH_Dd_ueGwxm9g1aDxzugNjZiULrq0zE10CdOIOXaz82R-5L4fBgxF-iWeDZOiWC5XOThcnMq7FZWdY1j5_CbtTcuWHJBSZFACaZ5JEY87UE9nv7868Haz03lZZvCBE0Ln_rylKRQoIclx8WMXEshjquDnYSpeqXybgyGFPxfPpWhGCqeB_1Pc95aQ_rDODYTQCy7Ld7P0" 
            />
          </div>
        </motion.div>
        
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h2 className="text-3xl md:text-5xl font-bold text-[#101319] mb-6 md:mb-8 leading-tight">
            Mastering the Art of <br className="hidden md:block" />
            Web Development
          </h2>
          <p className="text-[#696156] text-base md:text-lg leading-relaxed mb-10 md:mb-12 mx-auto lg:mx-0 w-full max-w-2xl">
            With a decade of experience bridging the gap between design and technology, I transform complex requirements into seamless digital experiences. My approach combines technical rigor with an unwavering focus on user-centric outcomes.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 mb-10 md:mb-12">
            <div className="p-6 md:p-8 bg-[#f5f5f5] rounded-2xl border border-gray-100 text-center sm:text-left">
              <span className="block text-3xl md:text-4xl font-bold text-[#101319] mb-2">10+</span>
              <span className="text-xs md:text-sm font-bold label-font uppercase tracking-widest text-[#696156]">Years of experience</span>
            </div>
            <div className="p-6 md:p-8 bg-[#f5f5f5] rounded-2xl border border-gray-100 text-center sm:text-left">
              <span className="block text-3xl md:text-4xl font-bold text-[#101319] mb-2">150+</span>
              <span className="text-xs md:text-sm font-bold label-font uppercase tracking-widest text-[#696156]">Projects completed</span>
            </div>
          </div>
          
          <button className="text-[#4a7a4a] font-bold flex items-center gap-2 group text-base md:text-lg mx-auto lg:mx-0 hover:gap-4 transition-all">
            Explore My Full Journey 
            <span className="material-symbols-outlined transition-transform">arrow_forward</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
