import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { motion, useScroll, useTransform } from 'framer-motion';

const ProjectCard = ({ project, index }) => {
  const { scrollYProgress } = useScroll();
  // Less parallax on mobile to avoid jitters
  const y = useTransform(scrollYProgress, [0, 1], [0, index % 2 === 0 ? -30 : 30]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      style={{ y: typeof window !== 'undefined' && window.innerWidth > 768 ? y : 0 }}
      className="group cursor-pointer mb-8 md:mb-12"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl md:rounded-[2rem] bg-[#f5f5f5] mb-6 md:mb-8 shadow-lg">
        <motion.img 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6 }}
          className="w-full h-full object-cover" 
          alt={project.title} 
          src={project.img} 
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
          <motion.div 
            initial={{ scale: 0 }}
            whileHover={{ scale: 1 }}
            className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-black text-2xl md:text-3xl">open_in_new</span>
          </motion.div>
        </div>
      </div>
      
      <div className="px-2 md:px-4">
        <div className="flex flex-wrap gap-2 md:gap-3 mb-3 md:mb-4">
          {project.tags.map((tag, tIndex) => (
            <span key={tIndex} className="px-3 md:px-4 py-1 md:py-1.5 bg-[#f0f3f0] text-[#4a7a4a] text-[10px] md:text-xs font-bold label-font rounded-full tracking-wider">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-2xl md:text-3xl font-bold text-[#101319] group-hover:text-[#4a7a4a] transition-colors mb-2 md:mb-3">
          {project.title}
        </h3>
        {/* <p className="text-[#696156] text-sm md:text-lg leading-relaxed w-full max-w-lg">
          {project.desc}
        </p> */}
        <p className="text-[#696156] text-sm md:text-lg leading-relaxed w-full max-w-s">{project.desc}</p>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const revealRef = useScrollReveal();
  
  const projects = [
    {
      title: 'OmniBank Dashboard',
      desc: 'Real-time banking analytics platform processing over $10M in daily transactions.',
      tags: ['FINTECH', 'NEXT.JS'],
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACEQvPOUi2Bw2ZIz9YGDz-2ExFQGPCMGbn1GROCI0e2EitqQjHME2awb9jUwUrC9WYll8rDj4XAlM1eEaFofIEzAvQVaOZttl_PrevDDk8Ayg-aOCxbOuVEN-tfpC7ExopbUF6A1Xm1TWmHJy4BjBrfoZaGsdryT29CWDVHo95iGK97pm4U_f58H-SoMGFT3jnvDifCRcNN-dTTS2ruNq7DSqVnVVVxMcmY0Krd06iD60ybzMGkpLCk9c51h_zZ2JU6bWMvIln4Qw'
    },
    {
      title: 'Luxe & Co Storefront',
      desc: 'Custom headless commerce experience for a boutique fashion house.',
      tags: ['COMMERCE', 'SHOPIFY'],
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDS8Lgd7GDOcRGurHf6wIxd7CoaitlELZT21qGvQ4tV45-XBAVFbilOmZdNaofisCGQ_TGAuNcKZKebOwGhRZapd2a7qwlMHdby_xSvvClTbsuFaRmxduVW92T1vMjyfMjc4kCF6p6solTnEYfDepk4f-SJ9bg9DMG1P4CNCnFsfR3Uj6uvbhw7tQDx1MZhD59mxIgrSzXLKO4eBapSrw8cM3k2Ztk7UzZD-iT9ykkqLZcgC93fqDZ1gayTqcd0hI1P3iecmWLBaUQ'
    }
  ];

  return (
    <section id="portfolio" ref={revealRef} className="py-20 md:py-32 px-6 md:px-12 lg:px-40 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-6 md:gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-6xl font-bold text-[#101319] mb-4 md:mb-6"
            >
              Featured Work
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-[#696156] text-base md:text-xl leading-relaxed w-full"
            >
              A selection of recent projects where I combined strategy, design, and code to deliver meaningful impact.
            </motion.p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group px-6 md:px-8 py-3 md:py-4 border-2 border-gray-100 text-[#101319] rounded-xl font-bold hover:bg-[#f0f3f0] hover:border-[#4a7a4a]/20 transition-all flex items-center gap-3 text-sm md:text-base"
          >
            View All Projects
            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
          </motion.button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
