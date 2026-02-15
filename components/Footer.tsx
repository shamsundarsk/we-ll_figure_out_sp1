import React from 'react';
import { Instagram, Twitter, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Instagram', icon: Instagram, url: '#' },
    { name: 'Twitter', icon: Twitter, url: '#' },
    { name: 'LinkedIn', icon: Linkedin, url: '#' }
  ];

  return (
    <footer className="bg-primary pt-32 pb-8 px-6 border-t border-white/10">
      <div className="container mx-auto flex flex-col h-[70vh] justify-between">
        
        <div>
          <span className="font-mono text-accent uppercase tracking-widest">Start a project</span>
          <a href="mailto:hello@wellfigureout.edu" className="block mt-4 font-display text-[12vw] leading-[0.8] text-white uppercase hover:text-accent transition-colors break-words">
            hello@<br/>wellfigureout.edu
          </a>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
           <div className="text-muted text-sm font-sans max-w-xs uppercase tracking-wide">
             we'll figureout Academica © 2024 <br/>
             Designing Intelligence.
           </div>
           
           <div className="flex gap-12">
             {socialLinks.map((social) => (
               <motion.a 
                 key={social.name} 
                 href={social.url}
                 className="relative group flex flex-col items-center"
                 whileHover="hover"
                 initial="initial"
               >
                 <motion.div
                   variants={{
                     initial: { opacity: 0, y: 10, scale: 0.5 },
                     hover: { opacity: 1, y: -40, scale: 1 }
                   }}
                   transition={{ duration: 0.2, type: "spring", stiffness: 200 }}
                   className="absolute text-accent pointer-events-none bg-secondary border border-white/10 p-2 rounded-lg"
                 >
                   <social.icon size={24} />
                 </motion.div>
                 
                 <span className="font-display text-xl uppercase text-white group-hover:text-accent transition-colors relative z-10">
                   {social.name}
                 </span>
               </motion.a>
             ))}
           </div>
        </div>
      </div>
    </footer>
  );
};