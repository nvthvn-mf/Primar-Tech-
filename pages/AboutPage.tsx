
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Target, Lightbulb, ShieldCheck, Rocket, ChevronRight, Globe2, Cpu, Users2, History, Award, CheckCircle2 } from 'lucide-react';

const values = [
  { 
    title: "Innovation", 
    desc: "Nous explorons les technologies émergentes pour créer des solutions d'avant-garde.", 
    icon: <Lightbulb className="w-6 h-6" />,
    color: "from-blue-600 to-cyan-500"
  },
  { 
    title: "Excellence", 
    desc: "Chaque ligne de code est pensée pour la performance et la durabilité.", 
    icon: <ShieldCheck className="w-6 h-6" />,
    color: "from-purple-600 to-pink-500"
  },
  { 
    title: "Proximité", 
    desc: "Nous bâtissons des partenariats basés sur la confiance et l'écoute active.", 
    icon: <Users2 className="w-6 h-6" />,
    color: "from-amber-500 to-orange-500"
  },
  { 
    title: "Rigueur", 
    desc: "La précision mathématique au service de l'expérience utilisateur.", 
    icon: <Cpu className="w-6 h-6" />,
    color: "from-emerald-600 to-teal-500"
  }
];

const ValueCard = ({ value, index }: { value: typeof values[0], index: number }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { damping: 15 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { damping: 15 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      style={{ rotateX, rotateY, perspective: 1000 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className="relative p-10 rounded-[40px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-2xl overflow-hidden group h-full"
    >
      <div className={`absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br ${value.color} opacity-10 blur-3xl group-hover:opacity-30 transition-opacity duration-500`} />
      <div className={`w-16 h-16 rounded-3xl bg-gradient-to-br ${value.color} flex items-center justify-center text-white mb-8 shadow-xl group-hover:scale-110 transition-transform duration-500`}>
        {value.icon}
      </div>
      <h4 className="text-2xl font-black text-slate-900 dark:text-white mb-4">{value.title}</h4>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
        {value.desc}
      </p>
    </motion.div>
  );
};

export const AboutPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const yImage = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacityText = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-32 overflow-hidden"
    >
      {/* Hero Section About */}
      <section className="relative min-h-[70vh] flex items-center justify-center text-center px-6">
        <div className="max-w-4xl z-10">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
                <span className="text-blue-500 font-bold uppercase tracking-[0.3em] text-sm mb-6 block">Primartech : L'histoire d'un pionnier</span>
                <h1 className="text-6xl md:text-8xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter leading-none">
                    Au-delà du <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Possible Numérique</span>
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                    Découvrez comment nous transformons les idées les plus ambitieuses en infrastructures technologiques robustes.
                </p>
            </motion.div>
        </div>
        
        {/* Decorative background for About Hero */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1)_0%,transparent_50%)]" />
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-white dark:bg-slate-900/30">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              style={{ y: yImage }}
              className="relative aspect-square rounded-[60px] overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                alt="Notre équipe"
              />
              <div className="absolute inset-0 bg-blue-600/20 mix-blend-multiply" />
            </motion.div>

            <div>
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest mb-8">
                <Target size={14} />
                <span>Notre ADN</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter">
                Une vision centrée sur <br />
                <span className="italic text-blue-600">l'impact durable.</span>
              </h2>
              <div className="space-y-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                <p>
                  Fondée en Côte d'Ivoire avec une ambition panafricaine, <span className="font-bold text-slate-900 dark:text-white">Primartech</span> est née de la conviction que la technologie est le levier de croissance le plus puissant de notre siècle.
                </p>
                <p>
                  Notre méthodologie n'est pas linéaire. Elle est itérative, centrée sur l'humain et propulsée par l'excellence technique. Nous ne livrons pas seulement du code ; nous livrons de la valeur stratégique.
                </p>
                <ul className="space-y-4 mt-8">
                    {['Expertise locale, standard mondial', 'Accompagnement de bout en bout', 'Innovation éthique et responsable'].map((item, i) => (
                        <li key={i} className="flex items-center space-x-3 text-slate-900 dark:text-white font-bold">
                            <CheckCircle2 className="text-blue-500" size={20} />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
            <div className="text-center mb-20">
                <h3 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">Nos Valeurs Fondamentales</h3>
                <p className="mt-4 text-slate-600 dark:text-slate-400">Les piliers qui soutiennent chaque ligne de code que nous écrivons.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {values.map((val, i) => (
                    <ValueCard key={i} value={val} index={i} />
                ))}
            </div>
        </div>
      </section>

      {/* Stats with Parallax background */}
      <section className="py-32 relative overflow-hidden bg-slate-900 text-white rounded-[60px] mx-6">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto px-6 relative z-10">
            <div className="grid md:grid-cols-3 gap-16 text-center">
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                    <div className="text-7xl font-black mb-4">10+</div>
                    <div className="text-blue-400 font-bold uppercase tracking-widest text-sm">Années d'Expérience</div>
                </motion.div>
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }}>
                    <div className="text-7xl font-black mb-4">150+</div>
                    <div className="text-blue-400 font-bold uppercase tracking-widest text-sm">Projets Réussis</div>
                </motion.div>
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }}>
                    <div className="text-7xl font-black mb-4">50+</div>
                    <div className="text-blue-400 font-bold uppercase tracking-widest text-sm">Experts Passionnés</div>
                </motion.div>
            </div>
        </div>
      </section>

      {/* Call to Action Final */}
      <section className="py-24 text-center">
          <div className="container mx-auto px-6">
              <div className="max-w-3xl mx-auto p-16 rounded-[50px] bg-blue-600 text-white shadow-3xl shadow-blue-500/40">
                <Rocket size={48} className="mx-auto mb-8 animate-bounce" />
                <h3 className="text-4xl font-black mb-6">Prêt à écrire le prochain chapitre ?</h3>
                <p className="text-blue-100 mb-10 text-lg">Votre transformation digitale commence par une simple conversation.</p>
                <button className="px-10 py-5 bg-white text-blue-600 rounded-2xl font-black hover:scale-105 transition-transform">
                    Lancer mon projet
                </button>
              </div>
          </div>
      </section>
    </motion.div>
  );
};
