import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-start mix-blend-difference text-white">
        <a href="#" className="flex flex-col group">
          <span className="font-display font-bold text-3xl leading-none tracking-tight">WE'LL FIGUREOUT</span>
          <span className="font-sans text-[10px] uppercase tracking-widest opacity-60 group-hover:text-accent transition-colors">Est. 2024</span>
        </a>

        <div className="hidden md:flex gap-12">
           {['Work', 'Expertise', 'Process', 'Agency'].map((item) => (
             <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-sans uppercase tracking-widest hover:text-accent transition-colors">
               [{item}]
             </a>
           ))}
        </div>

        <button 
          className="md:hidden"
          onClick={() => setIsMenuOpen(true)}
        >
          <Menu className="w-8 h-8" />
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-accent flex flex-col justify-center px-12"
          >
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 text-black hover:scale-110 transition-transform"
            >
              <X className="w-10 h-10" />
            </button>
            <div className="flex flex-col gap-2">
              {['Work', 'Expertise', 'Process', 'Agency', 'Contact'].map((item, i) => (
                <a
                  key={item}
                  href="#"
                  onClick={() => setIsMenuOpen(false)}
                  className="font-display font-bold text-7xl md:text-9xl text-black uppercase hover:text-white transition-colors leading-[0.85]"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};