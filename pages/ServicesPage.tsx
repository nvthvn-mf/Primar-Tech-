
import React from 'react';
import { motion } from 'framer-motion';
// Fix: Added Rocket to the lucide-react import to resolve "Cannot find name 'Rocket'" error on line 64
import { 
  Monitor, Smartphone, ShieldCheck, Cloud, Database, BarChart3, 
  Code2, Search, Briefcase, Zap, CheckCircle2, ArrowRight, Settings, Users, Layers, Rocket
} from 'lucide-react';

const detailedServices = [
  {
    id: 'software',
    title: 'Développement de Logiciels',
    description: 'Nous concevons des logiciels sur mesure qui automatisent vos processus métiers et boostent votre productivité.',
    features: ['ERPs & CRMs personnalisés', 'Automatisation industrielle', 'Solutions de gestion de stock'],
    icon: <Settings className="w-8 h-8" />,
    color: "from-blue-600 to-indigo-600"
  },
  {
    id: 'web',
    title: 'Développement Web & E-commerce',
    description: 'Des sites web performants qui transforment vos visiteurs en clients fidèles.',
    features: ['Progressive Web Apps (PWA)', 'Boutiques en ligne optimisées', 'Plateformes SaaS complexes'],
    icon: <Monitor className="w-8 h-8" />,
    color: "from-cyan-600 to-blue-600"
  },
  {
    id: 'mobile',
    title: 'Applications Mobiles',
    description: 'Vos idées dans la poche de vos clients, avec une expérience utilisateur fluide sur iOS et Android.',
    features: ['Développement Natif & Cross-platform', 'UI/UX Mobile-first', 'Intégration APIs tierces'],
    icon: <Smartphone className="w-8 h-8" />,
    color: "from-purple-600 to-pink-600"
  },
  {
    id: 'cyber',
    title: 'Cybersécurité & Audit',
    description: 'Sécurisez vos actifs numériques contre les cyberattaques grâce à nos experts certifiés.',
    features: ['Tests de pénétration', 'Audit de code & architecture', 'Protection de données sensibles'],
    icon: <ShieldCheck className="w-8 h-8" />,
    color: "from-red-600 to-orange-600"
  },
  {
    id: 'marketing',
    title: 'Marketing Digital & SEO',
    description: 'Dominez les résultats de recherche et développez votre présence sur les réseaux sociaux.',
    features: ['Audit SEO complet', 'Gestion de campagnes Ads', 'Stratégie de contenu'],
    icon: <Search className="w-8 h-8" />,
    color: "from-emerald-600 to-teal-600"
  },
  {
    id: 'cloud',
    title: 'Cloud & Infogérance',
    description: 'Une infrastructure cloud robuste, scalable et disponible 24/7 pour vos besoins critiques.',
    features: ['Migration AWS/Azure/GCP', 'DevOps & CI/CD', 'Maintenance préventive'],
    icon: <Cloud className="w-8 h-8" />,
    color: "from-amber-600 to-yellow-600"
  }
];

const methodology = [
  { step: '01', title: 'Audit & Analyse', desc: 'Nous comprenons vos besoins et analysons les opportunités.', icon: <Search /> },
  { step: '02', title: 'Conception & Design', desc: 'Architecture technique et design centré utilisateur.', icon: <Layers /> },
  { step: '03', title: 'Développement Agile', desc: 'Cycles courts avec livraisons régulières et tests.', icon: <Code2 /> },
  { step: '04', title: 'Déploiement & Support', desc: 'Mise en production et accompagnement continu.', icon: <Rocket size={20} /> }
];

export const ServicesPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-32"
    >
      {/* Hero Section */}
      <section className="relative py-24 px-6 text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-full bg-gradient-to-b from-blue-500/5 to-transparent blur-3xl -z-10" />
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tighter mb-8 leading-tight">
              L'excellence <span className="text-blue-600">Technologique</span> <br />
              pour votre Croissance.
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto">
              Nous concevons des écosystèmes digitaux intelligents, de la conception logicielle à la cybersécurité.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 bg-slate-50/50 dark:bg-slate-900/20">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {detailedServices.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative p-10 rounded-[40px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden hover:border-blue-500/50 transition-all"
              >
                <div className={`w-16 h-16 rounded-3xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4">{service.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center text-sm font-semibold text-slate-700 dark:text-slate-300">
                      <CheckCircle2 size={16} className="text-blue-500 mr-2 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                  <button className="flex items-center text-blue-600 font-bold group/btn">
                    En savoir plus <ArrowRight size={18} className="ml-2 group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                </div>
                
                {/* Decorative background number */}
                <div className="absolute -bottom-10 -right-10 text-[180px] font-black text-slate-100 dark:text-slate-800/50 -z-10 group-hover:text-blue-500/10 transition-colors select-none">
                  {i + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/3">
              <span className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4 block">Notre Méthode</span>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter mb-8 leading-tight">
                Comment nous <span className="italic">concrétisons</span> vos projets.
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
                Pas de magie, juste de la rigueur. Notre approche Agile nous permet de rester flexibles tout en garantissant une qualité irréprochable.
              </p>
              <button className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black shadow-xl">
                Voir nos études de cas
              </button>
            </div>
            
            <div className="lg:w-2/3 grid sm:grid-cols-2 gap-8">
              {methodology.map((m, i) => (
                <div key={i} className="p-8 rounded-[32px] bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
                  <div className="text-4xl font-black text-blue-500/20 mb-4">{m.step}</div>
                  <div className="w-12 h-12 rounded-xl bg-blue-500 text-white flex items-center justify-center mb-6">
                    {m.icon}
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{m.title}</h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Horizontal Scroll */}
      <section className="py-24 bg-blue-600 overflow-hidden">
        <div className="container mx-auto px-6 mb-12 flex items-center justify-between text-white">
          <h3 className="text-3xl font-black tracking-tight">Notre Stack Technique</h3>
          <Zap className="text-white/50 animate-pulse" />
        </div>
        <div className="flex space-x-12 animate-infinite-scroll whitespace-nowrap">
          {['React', 'Node.js', 'AWS', 'Python', 'TailwindCSS', 'TypeScript', 'Next.js', 'Docker', 'Kubernetes', 'Firebase', 'PostgreSQL', 'Figma'].map((tech, i) => (
            <div key={i} className="text-5xl font-black text-white/20 hover:text-white/100 transition-colors cursor-default">
              {tech}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <Users className="mx-auto mb-8 text-blue-600" size={48} />
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter">Prêt à transformer votre entreprise ?</h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-12">
            Prenons rendez-vous pour une consultation gratuite de 30 minutes sur vos besoins digitaux.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-black shadow-2xl shadow-blue-500/40 hover:scale-105 transition-transform">
              Réserver un créneau
            </button>
            <button className="px-10 py-5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded-2xl font-black hover:bg-slate-50 transition-colors">
              Nos tarifs
            </button>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          display: flex;
          width: 200%;
          animation: infinite-scroll 20s linear infinite;
        }
      `}</style>
    </motion.div>
  );
};
