
import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Jean-Pierre Koffi',
    role: 'CEO, TechVentures',
    content: 'Primartech a complètement transformé notre approche digitale. Leur expertise technique et leur sens du service sont incomparables.',
    avatar: 'https://i.pravatar.cc/150?u=1',
  },
  {
    id: 2,
    name: 'Sarah Lawson',
    role: 'CTO, EcoLogis',
    content: 'L\'équipe a su livrer notre application mobile complexe en un temps record tout en maintenant une qualité de code exceptionnelle.',
    avatar: 'https://i.pravatar.cc/150?u=2',
  },
  {
    id: 3,
    name: 'Marc Dupond',
    role: 'Directeur Marketing, SoluCloud',
    content: 'Un partenaire de confiance. Ils ne se contentent pas d\'exécuter, ils proposent des solutions innovantes qui font la différence.',
    avatar: 'https://i.pravatar.cc/150?u=3',
  },
];

// Fix: Use React.FC to satisfy TypeScript's strict checking of the 'key' prop when rendering components in a list
const TestimonialCard: React.FC<{ testimonial: Testimonial, index: number }> = ({ testimonial, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Mouse tracking motion values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for rotation
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  // Transform values to rotation degrees
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      viewport={{ once: true }}
      style={{
        perspective: 1000,
        rotateX,
        rotateY,
      }}
      className="relative group p-8 rounded-[32px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none flex flex-col h-full transform-gpu transition-shadow hover:shadow-2xl dark:hover:shadow-blue-500/10"
    >
      {/* Glossy Glare effect */}
      <motion.div 
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[32px] overflow-hidden"
        style={{
            background: useTransform(
                [mouseXSpring, mouseYSpring],
                ([x, y]) => `radial-gradient(circle at ${50 + (x as number) * 100}% ${50 + (y as number) * 100}%, rgba(255,255,255,0.1) 0%, transparent 80%)`
            )
        }}
      />

      <div className="flex text-yellow-500 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={16} fill="currentColor" />
        ))}
      </div>
      
      <Quote className="text-blue-500/20 mb-4" size={40} />
      
      <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8 flex-grow italic text-lg">
        "{testimonial.content}"
      </p>

      <div className="flex items-center mt-auto">
        <div className="relative">
            <div className="absolute inset-0 bg-blue-500 blur-md opacity-20 rounded-full" />
            <img 
              src={testimonial.avatar} 
              alt={testimonial.name} 
              className="relative w-14 h-14 rounded-full border-2 border-blue-500/30 mr-4 object-cover"
            />
        </div>
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white text-lg">{testimonial.name}</h4>
          <p className="text-xs text-blue-600 dark:text-blue-400 font-bold uppercase tracking-widest">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
};

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-purple-500/5 blur-[100px] rounded-full" />
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4"
          >
            Témoignages
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white"
          >
            L'excellence vue par nos clients
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((t, index) => (
            <TestimonialCard key={t.id} testimonial={t} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
