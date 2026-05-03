import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { motion } from 'framer-motion';

const TechStack = () => {
  const revealRef = useScrollReveal();
  
  const techs = [
    { name: 'React', icon: 'data_object' },
    { name: 'Node.js', icon: 'terminal' },
    { name: 'Next.js', icon: 'cloud' },
    { name: 'MongoDB', icon: 'database' },
    { name: 'TypeScript', icon: 'architecture' },
  ];

  return (
    <section ref={revealRef} className="py-12 bg-surface-container-low border-y border-outline-variant overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4">
        <p className="text-center text-sm label-font uppercase tracking-[0.2em] text-outline mb-8">Core Technologies</p>
        <div className="flex flex-wrap justify-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
          {techs.map((tech, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="material-symbols-outlined text-4xl">{tech.icon}</span>
              <span className="font-bold">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
