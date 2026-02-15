import React from 'react';
import { motion } from 'framer-motion';

export const Process: React.FC = () => {
  const steps = ["Discovery", "Strategy", "Execution", "Review"];

  return (
    <section id="process" className="bg-primary py-32 px-6">
      <div className="container mx-auto">
        <div className="mb-20">
           <h2 className="font-sans text-xs uppercase tracking-[0.3em] text-accent mb-4">Methodology</h2>
        </div>
        
        <div className="flex flex-col">
          {steps.map((step, i) => (
            <motion.div 
              key={step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex items-baseline border-b border-white/20 py-12 hover:border-accent hover:pl-8 transition-all duration-300 cursor-default"
            >
              <span className="font-mono text-sm text-muted mr-12 w-8">0{i + 1}</span>
              <h3 className="font-display text-7xl md:text-9xl text-transparent text-stroke group-hover:text-white transition-colors uppercase">
                {step}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};