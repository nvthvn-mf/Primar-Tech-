
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PortfolioItem } from '../types';
import { ExternalLink, ArrowRight } from 'lucide-react';

const projects: PortfolioItem[] = [
  { id: 1, title: 'E-commerce Evolution', category: 'Développement Web', image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'Fintech Mobile App', category: 'Application Mobile', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'Secure Network Audit', category: 'Cybersécurité', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800' },
  { id: 4, title: 'Cloud CRM Solution', category: 'Développement Web', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800' },
  { id: 5, title: 'AI Driven Analytics', category: 'Intelligence Artificielle', image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800' },
  { id: 6, title: 'Smart Home App', category: 'Application Mobile', image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800' },
];

// Fix: Use React.FC to satisfy TypeScript's strict checking of the 'key' prop when rendering components in a list
const ProjectCard3D: React.FC<{ project: PortfolioItem, index: number }> = ({ project, index }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Motion values for tracking mouse
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for high-end feel
  const springConfig = { damping: 20, stiffness: 150 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), springConfig);
  
  // Parallax offsets for children elements
  const translateZ_Image = useSpring(useTransform(x, [-0.5, 0.5], [0, 0]), springConfig); // Dummy for base state
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.1 }}
      className="relative group h-[450px] w-full"
      style={{ perspective: "1000px" }}
    >
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[32px] p-6 shadow-xl transition-shadow duration-500 hover:shadow-2xl dark:hover:shadow-blue-500/10"
      >
        {/* Category Badge - Level 1 */}
        <div style={{ transform: "translateZ(50px)" }} className="mb-4">
          <span className="px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest border border-blue-500/20">
            {project.category}
          </span>
        </div>

        {/* Title - Level 2 */}
        <h4 style={{ transform: "translateZ(70px)" }} className="text-2xl font-black text-slate-900 dark:text-white mb-6">
          {project.title}
        </h4>

        {/* The "Pop-out" Image - Level 3 */}
        <div 
          style={{ transform: "translateZ(100px)" }} 
          className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl group-hover:scale-105 transition-transform duration-500"
        >
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover"
          />
          {/* Internal overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
             <ExternalLink className="text-white w-10 h-10" />
          </div>
        </div>

        {/* CTA Elements - Level 4 */}
        <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between">
            <motion.button 
                style={{ transform: "translateZ(80px)" }}
                className="text-slate-600 dark:text-slate-400 font-bold flex items-center hover:text-blue-500 transition-colors"
            >
                En savoir plus <ArrowRight size={16} className="ml-2" />
            </motion.button>
            
            <motion.button 
                style={{ transform: "translateZ(120px)" }}
                className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold text-sm shadow-xl"
            >
                Détails
            </motion.button>
        </div>

        {/* Decorative background glow that follows 3D tilt */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-[32px] pointer-events-none" />
      </motion.div>
    </motion.div>
  );
};

export const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Tous');
  const categories = ['Tous', 'Développement Web', 'Application Mobile', 'Cybersécurité', 'Intelligence Artificielle'];

  const filteredProjects = activeCategory === 'Tous' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Background accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/5 blur-[120px] rounded-full -z-10" />

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4"
          >
            Portfolio
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black mb-8 text-slate-900 dark:text-white tracking-tighter"
          >
            Inspirer par l'action.
          </motion.h3>
          
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-20">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-blue-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard3D key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
