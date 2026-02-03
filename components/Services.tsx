
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, Lock, Cloud, Database, BarChart3, ArrowRight } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: 'web',
    title: 'Développement Web',
    description: 'Sites web modernes, performants et intuitifs basés sur les dernières technologies.',
    icon: <Monitor className="w-8 h-8" />,
  },
  {
    id: 'mobile',
    title: 'Applications Mobiles',
    description: 'Conception d\'apps mobiles natives offrant une expérience utilisateur exceptionnelle.',
    icon: <Smartphone className="w-8 h-8" />,
  },
  {
    id: 'cyber',
    title: 'Cybersécurité',
    description: 'Protection de vos données contre les menaces numériques les plus sophistiquées.',
    icon: <Lock className="w-8 h-8" />,
  },
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4">Nos Services</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">Des solutions sur mesure.</h3>
          </div>
          <Link 
            to="/services" 
            className="group flex items-center text-blue-600 font-bold text-lg hover:underline"
          >
            Voir tous les services
            <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-[40px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl transition-all hover:border-blue-500/50 group"
            >
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-500 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{service.title}</h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                {service.description}
              </p>
              <Link to="/services" className="text-blue-600 dark:text-blue-500 font-semibold flex items-center group/link">
                En savoir plus
                <div className="ml-2 w-0 group-hover/link:w-6 h-[2px] bg-blue-600 dark:bg-blue-500 transition-all overflow-hidden" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
