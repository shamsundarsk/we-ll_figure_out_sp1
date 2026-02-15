import React, { useRef, useState } from 'react';
import { motion, useTransform, useScroll, AnimatePresence } from 'framer-motion';
import { X, Twitter, Linkedin, Link as LinkIcon, Plus, Check } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  loc: string;
  year: string;
  img: string;
  description: string;
  challenges: string;
  outcomes: string;
}

const allProjects: Project[] = [
  {
    id: 1,
    title: "National Science Summit",
    category: "Symposiums",
    loc: "Boston, MA",
    year: "2023",
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop",
    description: "A premier gathering of the nation's top scientific minds, fostering collaboration and innovation.",
    challenges: "Coordinating 50+ keynote speakers and managing simultaneous breakout sessions for 2000+ attendees.",
    outcomes: "Record-breaking attendance and the launch of three new inter-university research initiatives."
  },
  {
    id: 2,
    title: "Ivy League Debate",
    category: "Competitions",
    loc: "New Haven, CT",
    year: "2023",
    img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop",
    description: "An intense intellectual battleground for the brightest debaters from Ivy League institutions.",
    challenges: "Ensuring impartial judging panels and managing real-time scoring systems with zero latency.",
    outcomes: "Seamless execution of 120 rounds of debate over 3 days, praised for its logistical precision."
  },
  {
    id: 3,
    title: "Global TechFlow",
    category: "Hackathons",
    loc: "London, UK",
    year: "2024",
    img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop",
    description: "A 48-hour coding marathon bringing together developers to solve global sustainability challenges.",
    challenges: "Providing robust, high-bandwidth network infrastructure and 24/7 technical support for 500 teams.",
    outcomes: "Over 50 viable prototypes developed, with 5 projects receiving immediate seed funding."
  },
  {
    id: 4,
    title: "Future Medics",
    category: "Symposiums",
    loc: "Berlin, DE",
    year: "2023",
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2028&auto=format&fit=crop",
    description: "Exploring the frontiers of medical technology and ethics with future healthcare leaders.",
    challenges: "Integrating live surgical feeds into the symposium schedule without technical hiccups.",
    outcomes: "Rated as the most immersive medical educational event in Europe for 2023."
  },
  {
    id: 5,
    title: "Codebreakers 2024",
    category: "Hackathons",
    loc: "San Francisco, CA",
    year: "2024",
    img: "https://images.unsplash.com/photo-1504384308090-c54be3855833?q=80&w=1974&auto=format&fit=crop",
    description: "An elite security hackathon focused on cybersecurity and ethical hacking.",
    challenges: "Creating a secure, isolated sandbox environment for penetration testing.",
    outcomes: "Identified critical vulnerabilities in open-source software, contributing to global digital safety."
  }
];

const categories = ["All", "Symposiums", "Hackathons", "Competitions"];

export const Portfolio: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  const filteredProjects = allProjects.filter(p => filter === "All" || p.category === filter);

  // Scroll animation for desktop
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Calculate dynamic section height based on project count for proper scroll pacing
  const dynamicHeight = filteredProjects.length > 1 ? `${100 + (filteredProjects.length * 40)}vh` : '150vh';
  
  // Dynamic transform value based on items
  const x = useTransform(scrollYProgress, [0, 1], filteredProjects.length > 1 ? ["1%", "-80%"] : ["0%", "0%"]);

  return (
    <section 
      ref={targetRef} 
      id="work" 
      className="relative bg-secondary min-h-screen"
      style={{ height: typeof window !== 'undefined' && window.innerWidth >= 768 ? dynamicHeight : 'auto' }}
    >
      
      {/* Sticky Container for Desktop */}
      <div className="md:sticky md:top-0 md:h-screen md:overflow-hidden flex flex-col">
        
        {/* Header & Filter */}
        <div className="px-6 md:px-12 py-8 md:absolute md:top-0 md:left-0 md:z-20 w-full flex flex-col md:flex-row justify-between md:items-end gap-6 bg-secondary/90 md:bg-transparent backdrop-blur-md md:backdrop-blur-none z-30">
          <div>
            <span className="text-accent font-mono text-sm uppercase tracking-widest mb-2 block">Portfolio</span>
            <h2 className="font-display text-5xl md:text-6xl text-white uppercase leading-none">
              Selected <span className="text-stroke text-transparent">Works</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-widest border transition-all duration-300 ${
                  filter === cat 
                    ? 'bg-accent border-accent text-white' 
                    : 'bg-transparent border-white/20 text-muted hover:border-white hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex md:items-center w-full">
          
          {/* Mobile Vertical Layout */}
          <div className="md:hidden flex flex-col gap-12 px-6 pt-32 pb-20 w-full">
             <AnimatePresence>
               {filteredProjects.map((project) => (
                 <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                 >
                   <ProjectCard 
                      project={project} 
                      onClick={() => setSelectedProject(project)} 
                   />
                 </motion.div>
               ))}
             </AnimatePresence>
          </div>

          {/* Desktop Horizontal Scroll Layout */}
          <motion.div 
            style={{ x }} 
            className="hidden md:flex gap-12 pl-12 md:pl-[40vw] pr-24 items-center h-full w-full"
          >
            <AnimatePresence mode='popLayout'>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="h-[60vh] min-w-[500px] flex-shrink-0"
                >
                  <ProjectCard 
                    project={project} 
                    onClick={() => setSelectedProject(project)} 
                  />
                </motion.div>
              ))}
            </AnimatePresence>
            
            {/* End of list CTA */}
            {filteredProjects.length > 0 && (
                <div className="flex flex-col justify-center min-w-[300px] border-l border-white/10 pl-12 h-[60vh]">
                <a href="#" className="font-display text-5xl text-white hover:text-accent transition-colors uppercase leading-none">
                    View Full <br/> Archive
                </a>
                </div>
            )}
          </motion.div>

        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="bg-secondary border border-white/10 w-full max-w-5xl overflow-hidden relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 bg-black/50 p-3 rounded-full text-white hover:bg-accent hover:text-white transition-all duration-300"
              >
                <X size={24} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="h-64 md:h-auto relative">
                   <img 
                      src={selectedProject.img} 
                      alt={selectedProject.title} 
                      className="absolute inset-0 w-full h-full object-cover"
                   />
                   <div className="absolute inset-0 bg-accent/10 mix-blend-overlay" />
                </div>
                
                <div className="p-8 md:p-12 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <span className="text-accent text-xs uppercase tracking-[0.2em]">{selectedProject.category}</span>
                        <h3 className="font-display text-4xl md:text-5xl text-white uppercase leading-none mt-2">{selectedProject.title}</h3>
                      </div>
                      <span className="font-mono text-muted text-sm border border-white/20 px-2 py-1">{selectedProject.year}</span>
                    </div>
                    
                    <p className="text-lg text-white mb-8 leading-relaxed font-sans">{selectedProject.description}</p>
                    
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-2 border-b border-white/10 pb-2">Challenges</h4>
                        <p className="text-muted text-sm leading-relaxed">{selectedProject.challenges}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-2 border-b border-white/10 pb-2">Outcomes</h4>
                        <p className="text-muted text-sm leading-relaxed">{selectedProject.outcomes}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap gap-4 items-center justify-between">
                     <button className="flex items-center gap-2 px-6 py-3 bg-white text-black text-xs uppercase tracking-widest font-bold hover:bg-accent hover:text-white transition-colors">
                        View Case Study
                     </button>
                     <div className="flex gap-2">
                         <ShareButton icon={Twitter} />
                         <ShareButton icon={Linkedin} />
                         <CopyLinkButton />
                     </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

const ShareButton: React.FC<{icon: any}> = ({ icon: Icon }) => (
    <button className="bg-white/5 border border-white/10 p-2 rounded-full text-white hover:bg-accent hover:border-accent transition-colors">
        <Icon size={16} />
    </button>
)

const CopyLinkButton = () => {
    const [copied, setCopied] = useState(false);
    const handleCopy = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }
    return (
        <button onClick={handleCopy} className="bg-white/5 border border-white/10 p-2 rounded-full text-white hover:bg-accent hover:border-accent transition-colors">
            {copied ? <Check size={16} /> : <LinkIcon size={16} />}
        </button>
    )
}

const ProjectCard: React.FC<{ project: Project; onClick: () => void }> = ({ project, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group relative w-full h-[400px] md:h-full bg-primary border border-white/5 overflow-hidden cursor-pointer"
    >
       {/* Image with zoom effect */}
       <div className="absolute inset-0 overflow-hidden">
         <img 
           src={project.img} 
           alt={project.title} 
           className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0"
         />
         <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
       </div>

       {/* Overlay Content */}
       <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
          <div className="flex justify-between items-start">
             <span className="bg-accent text-white text-[10px] uppercase tracking-widest px-2 py-1 font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform -translate-y-2 group-hover:translate-y-0">{project.category}</span>
             
             {/* Social Shares on Card Hover */}
             <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 transform -translate-y-2 group-hover:translate-y-0" onClick={(e) => e.stopPropagation()}>
               <div className="p-2 bg-black/50 hover:bg-accent rounded-full text-white transition-colors"><Twitter size={14} /></div>
               <div className="p-2 bg-black/50 hover:bg-accent rounded-full text-white transition-colors"><Linkedin size={14} /></div>
             </div>
          </div>

          <div className="transform translate-y-4 md:translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
            <span className="text-accent font-mono text-xs uppercase mb-2 block">{project.loc}</span>
            <h3 className="font-display text-4xl md:text-5xl text-white uppercase leading-none drop-shadow-lg">{project.title}</h3>
            
            <div className="mt-4 flex items-center gap-2 text-xs uppercase tracking-widest text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
               <Plus size={12} /> View Details
            </div>
          </div>
       </div>
    </div>
  );
};