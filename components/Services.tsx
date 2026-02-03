
import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, Lock, Cloud, Database, BarChart3 } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: 'web',
    title: 'Développement Web',
    description: 'Sites web modernes, performants et intuitifs basés sur les dernières technologies (React, Next.js, Node.js).',
    icon: <Monitor className="w-8 h-8" />,
  },
  {
    id: 'mobile',
    title: 'Applications Mobiles',
    description: 'Conception d\'apps mobiles natives et hybrides offrant une expérience utilisateur exceptionnelle.',
    icon: <Smartphone className="w-8 h-8" />,
  },
  {
    id: 'cyber',
    title: 'Cybersécurité',
    description: 'Protection de vos données et de vos infrastructures contre les menaces numériques sophistiquées.',
    icon: <Lock className="w-8 h-8" />,
  },
  {
    id: 'cloud',
    title: 'Cloud Solutions',
    description: 'Migration et gestion de vos infrastructures cloud pour une scalabilité et une disponibilité maximale.',
    icon: <Cloud className="w-8 h-8" />,
  },
  {
    id: 'data',
    title: 'Data & Intelligence',
    description: 'Analyse de données et intégration d\'intelligence artificielle pour optimiser vos décisions.',
    icon: <Database className="w-8 h-8" />,
  },
  {
    id: 'consulting',
    title: 'Conseil Digital',
    description: 'Accompagnement stratégique pour réussir votre transformation numérique de A à Z.',
    icon: <BarChart3 className="w-8 h-8" />,
  },
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4">Nos Services</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Des solutions sur mesure pour votre succès</h3>
          </div>
          <p className="text-slate-600 dark:text-slate-400 max-w-md">
            Nous combinons créativité et rigueur technique pour propulser votre entreprise dans l'ère du tout-numérique.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none transition-all hover:border-blue-500/50 group"
            >
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-500 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{service.title}</h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                {service.description}
              </p>
              <a href="#" className="text-blue-600 dark:text-blue-500 font-semibold flex items-center group/link">
                En savoir plus
                <div className="ml-2 w-0 group-hover/link:w-6 h-[2px] bg-blue-600 dark:bg-blue-500 transition-all overflow-hidden" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
