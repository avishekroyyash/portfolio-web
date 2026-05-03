import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { motion } from 'framer-motion';

const Skills = () => {
  const revealRef = useScrollReveal();

  const skills = [
    {
      title: 'Frontend Development',
      desc: 'Creating intuitive, visually stunning interfaces that prioritize user flow and brand identity.',
      icon: 'brush',
      bgColor: 'bg-[#e7f3e7]',
      iconColor: 'text-[#4a7a4a]'
    },
    {
      title: 'Backend Development',
      desc: 'Architecting robust backend systems and dynamic frontends that scale effortlessly.',
      icon: 'code',
      bgColor: 'bg-[#fff5e6]',
      iconColor: 'text-[#e68a00]'
    },
    {
      title: 'Full-Stack Development',
      desc: 'Optimizing load times and runtime performance to achieve perfect Lighthouse scores.',
      icon: 'speed',
      bgColor: 'bg-[#f5eeeb]',
      iconColor: 'text-[#a37c6d]'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  return (
    <section id="skills" ref={revealRef} className="py-20 md:py-32 px-6 md:px-12 lg:px-40 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-[#101319] mb-4"
          >
            Solutions for the Modern Web
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            className="h-1 bg-[#4a7a4a] mx-auto"
          ></motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10"
        >
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -15, 
                rotateX: 5, 
                rotateY: 5,
                boxShadow: "0 20px 40px rgba(0,0,0,0.08)"
              }}
              className="bg-white p-8 md:p-12 rounded-[2rem] border border-gray-100 shadow-sm text-center flex flex-col items-center group transition-all duration-300"
              style={{ perspective: "1000px" }}
            >
              <motion.div 
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`w-16 h-16 md:w-20 md:h-20 ${skill.bgColor} ${skill.iconColor} rounded-2xl flex items-center justify-center mb-6 md:mb-8 shadow-sm`}
              >
                <span className="material-symbols-outlined text-3xl md:text-4xl">{skill.icon}</span>
              </motion.div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-[#101319] group-hover:text-[#4a7a4a] transition-colors">{skill.title}</h3>
              <p className="text-[#696156] text-base md:text-lg leading-relaxed">{skill.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
