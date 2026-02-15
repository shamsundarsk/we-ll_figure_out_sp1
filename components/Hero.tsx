import React from 'react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between pt-32 pb-12 px-6 border-b border-white/10 bg-primary">
      <div className="flex flex-col relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="flex items-center gap-4 mb-4"
        >
          <div className="w-3 h-3 bg-accent rounded-full animate-pulse" />
          <span className="font-mono text-xs text-muted uppercase tracking-widest">Global Academic Management</span>
        </motion.div>

        <div className="flex flex-col">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="font-display font-bold text-[16vw] leading-[0.8] uppercase text-white tracking-tighter"
          >
            Academic
          </motion.h1>
          <div className="h-[2px] w-full bg-white/20 my-4 md:my-8 relative overflow-hidden">
             <motion.div 
               initial={{ x: "-100%" }}
               animate={{ x: "0%" }}
               transition={{ duration: 1.5, ease: "easeInOut" }}
               className="absolute inset-0 bg-accent" 
             />
          </div>
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
            className="font-display font-bold text-[16vw] leading-[0.8] uppercase text-transparent text-stroke hover:text-white transition-all duration-500 tracking-tighter self-end text-right"
          >
            Excellence
          </motion.h1>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mt-12">
        <div className="max-w-md">
           <p className="font-sans text-sm md:text-base text-muted leading-relaxed uppercase tracking-wide">
             We engineer high-stakes quiz competitions, symposiums, and hackathons. <br/>
             <span className="text-white font-bold">Strictly Academic.</span>
           </p>
        </div>
        <div className="flex gap-8 font-mono text-xs">
           <div className="flex flex-col">
             <span className="text-accent">SCROLL</span>
             <span className="text-muted">TO EXPLORE</span>
           </div>
        </div>
      </div>
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
    </section>
  );
};