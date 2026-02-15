import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

const services = [
  {
    title: "Quiz Architecture",
    tags: ["Buzzer Systems", "Content Research", "Hosting"],
    desc: "Building the stage for intellectual combat."
  },
  {
    title: "Hackathon Ops",
    tags: ["Network Infrastructure", "24h Support", "Judging"],
    desc: "Sustaining innovation marathons."
  },
  {
    title: "Symposiums",
    tags: ["Panel Management", "Keynote", "Logistics"],
    desc: "Elevating academic discourse."
  },
  {
    title: "Tech Contests",
    tags: ["Robotics", "Coding", "Engineering"],
    desc: "Where theory meets execution."
  }
];

export const Services: React.FC = () => {
  return (
    <section id="expertise" className="bg-primary border-b border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="group relative border-b border-r border-white/10 p-12 h-[400px] flex flex-col justify-between hover:bg-white/5 transition-colors"
          >
            <div className="flex justify-between items-start">
               <span className="font-mono text-accent text-sm">0{index + 1}</span>
               <ArrowDownRight className="text-white/20 group-hover:text-accent group-hover:rotate-[-90deg] transition-all duration-300 w-8 h-8" />
            </div>
            
            <div>
              <h3 className="font-display text-5xl text-white uppercase mb-6 leading-none group-hover:translate-x-2 transition-transform duration-300">
                {service.title}
              </h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {service.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 border border-white/10 rounded-full text-xs text-muted uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-muted font-sans text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {service.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};