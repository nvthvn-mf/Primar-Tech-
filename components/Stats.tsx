
import React from 'react';
import { motion } from 'framer-motion';

export const Stats: React.FC = () => {
  const stats = [
    { label: 'Projets livrés', value: '150+' },
    { label: 'Clients satisfaits', value: '98%' },
    { label: 'Experts Tech', value: '45+' },
    { label: 'Années d\'expérience', value: '10+' },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/5 -skew-y-3 pointer-events-none" />
      <div className="container mx-auto px-6 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-2">{stat.value}</div>
              <div className="text-sm md:text-base text-slate-500 dark:text-slate-400 font-medium uppercase tracking-widest">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
