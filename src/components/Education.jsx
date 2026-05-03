import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { motion } from 'framer-motion';

const Education = () => {
  const revealRef = useScrollReveal();
  const education = [
    {
      year: '2016 - 2018',
      degree: 'M.Sc. in Computer Science',
      school: 'Stanford University, Palo Alto',
      desc: 'Specialized in Distributed Systems and Cloud Computing. Graduated with Honors and published 3 papers on microservices architecture.',
      active: true
    },
    {
      year: '2012 - 2016',
      degree: 'B.Tech in Software Engineering',
      school: 'MIT, Massachusetts',
      desc: 'Focused on foundational algorithms and data structures. Developed a core interest in full-stack web technologies.',
      active: false
    }
  ];

  return (
    <section id="education" ref={revealRef} className="py-20 md:py-32 px-6 md:px-12 lg:px-40 bg-gray-50/50">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-[#101319] mb-12 md:mb-16 text-center lg:text-left">My Academic Journey</h2>
        
        <div className="relative border-l-2 border-gray-200 ml-4 md:ml-6 pl-8 md:pl-12 space-y-12 md:space-y-20">
          {education.map((item, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative"
            >
              {/* Timeline Dot */}
              <div className={`absolute -left-[41px] md: -left-[53px] top-0 w-5 h-5 md:w-6 md:h-6 rounded-full border-4 border-white shadow-sm ${item.active ? 'bg-[#4a7a4a]' : 'bg-gray-300'}`}></div>
              
              <div className="flex flex-col gap-1">
                <span className="text-[#4a7a4a] font-bold text-xs md:text-sm label-font uppercase tracking-widest">{item.year}</span>
                <h3 className="text-xl md:text-2xl font-bold text-[#101319] mt-1">{item.degree}</h3>
                <p className="text-[#696156] font-medium text-sm md:text-base">{item.school}</p>
                <p className="mt-4 text-[#696156] text-base md:text-lg leading-relaxed max-w-2xl">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
