import React from 'react';

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="bg-accent py-20 overflow-hidden text-black">
      <div className="flex whitespace-nowrap">
         <div className="animate-marquee flex gap-12 items-center">
            {[1,2,3,4].map(i => (
                <React.Fragment key={i}>
                    <span className="font-display text-8xl md:text-[12rem] font-bold uppercase leading-none">Strictly Academic</span>
                    <span className="w-8 h-8 md:w-12 md:h-12 bg-black rounded-full" />
                    <span className="font-display text-8xl md:text-[12rem] font-bold uppercase leading-none text-white">Elite Execution</span>
                    <span className="w-8 h-8 md:w-12 md:h-12 bg-black rounded-full" />
                </React.Fragment>
            ))}
         </div>
         <div className="animate-marquee flex gap-12 items-center" aria-hidden="true">
            {[1,2,3,4].map(i => (
                <React.Fragment key={i}>
                    <span className="font-display text-8xl md:text-[12rem] font-bold uppercase leading-none">Strictly Academic</span>
                    <span className="w-8 h-8 md:w-12 md:h-12 bg-black rounded-full" />
                    <span className="font-display text-8xl md:text-[12rem] font-bold uppercase leading-none text-white">Elite Execution</span>
                    <span className="w-8 h-8 md:w-12 md:h-12 bg-black rounded-full" />
                </React.Fragment>
            ))}
         </div>
      </div>
      
      <style>{`
        .animate-marquee {
          animation: marquee 20s linear infinite;
          display: flex;
          align-items: center;
          padding-right: 3rem; 
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </section>
  );
};