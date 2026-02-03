import React from 'react';
import { motion, Variants } from 'framer-motion';
import { 
  ArrowRight, Terminal, Globe, Zap, Code2, 
  Lock, Smartphone, Cloud, Database, BarChart3, Cpu, Sparkles 
} from 'lucide-react';

export const Hero: React.FC = () => {
  // Fix: Explicitly type variants as Variants to resolve type inference issues with transition properties
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  // Fix: Use Variants type and cast ease to a tuple of 4 numbers for cubic-bezier definition
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { 
        duration: 0.8, 
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number]
      }
    },
  };

  const orbitalIcons = [
    { Icon: Lock, color: 'text-emerald-500', label: 'Sécurité', delay: 0 },
    { Icon: Smartphone, color: 'text-blue-400', label: 'Mobile', delay: 0.5 },
    { Icon: Cloud, color: 'text-sky-500', label: 'Cloud', delay: 1 },
    { Icon: Database, color: 'text-indigo-500', label: 'Data', delay: 1.5 },
    { Icon: BarChart3, color: 'text-amber-500', label: 'Analytics', delay: 2 },
    { Icon: Cpu, color: 'text-purple-500', label: 'IA', delay: 2.5 },
    { Icon: Globe, color: 'text-cyan-500', label: 'Web', delay: 3 },
    { Icon: Sparkles, color: 'text-pink-500', label: 'Design', delay: 3.5 },
  ];

  return (
    <section className="relative min-h-[95vh] flex items-center pt-24 pb-16 overflow-hidden">
      {/* Dynamic Background Grid */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[400px] w-[400px] rounded-full bg-blue-500 opacity-10 blur-[120px]" />
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Left Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex-1 text-left z-10"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest mb-8"
            >
              <Terminal size={14} className="animate-pulse" />
              <span>Ingénierie Logicielle de Pointe</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl xl:text-8xl font-black tracking-tighter mb-8 leading-[0.95] text-slate-900 dark:text-white"
            >
              L'Architecture <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-500 dark:from-blue-400 dark:to-purple-400">
                du Futur 
              </span> <br />
              Numérique.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-xl leading-relaxed border-l-4 border-blue-500 pl-6"
            >
              Nous transcendons les limites du code pour bâtir des écosystèmes 
              qui redéfinissent les standards mondiaux. Performance. 
              Résilience. Innovation.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-5"
            >
              <button className="group relative px-10 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 rounded-full font-bold overflow-hidden transition-all shadow-2xl shadow-blue-500/30">
                <span className="relative z-10 flex items-center text-lg">
                  Lancer le projet
                  <ArrowRight size={22} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              
              <button className="flex items-center px-8 py-4 text-slate-900 dark:text-white font-bold hover:text-blue-600 dark:hover:text-blue-400 transition-all hover:scale-105">
                <Zap size={18} className="mr-2 fill-current" />
                Stack Technique
              </button>
            </motion.div>
          </motion.div>

          {/* Right Content: Advanced Orbital Engine */}
          <div className="flex-1 relative w-full max-w-[550px] aspect-square flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="relative w-full h-full flex items-center justify-center"
            >
              {/* Spinning Rings */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute w-[95%] h-[95%] rounded-full border border-dashed border-blue-500/10"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute w-[75%] h-[75%] rounded-full border border-slate-500/10"
              />

              {/* 8 Thématique Orbital Icons */}
              {orbitalIcons.map((item, i) => {
                const angle = (i * 45) * (Math.PI / 180);
                const radius = 180; // Distance from center
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1, x, y }}
                    transition={{ delay: 1 + (i * 0.1), duration: 0.8 }}
                    className="absolute z-20"
                  >
                    <motion.div
                      animate={{ 
                        y: [0, -10, 0],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        duration: 3 + Math.random() * 2, 
                        repeat: Infinity, 
                        ease: "easeInOut",
                        delay: item.delay
                      }}
                      className="p-3 bg-white dark:bg-slate-900 backdrop-blur-xl rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl group hover:border-blue-500/50 transition-colors"
                      title={item.label}
                    >
                      <item.Icon className={`${item.color} group-hover:scale-110 transition-transform`} size={24} />
                    </motion.div>
                  </motion.div>
                );
              })}

              {/* The Central Orb (The Core) */}
              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 p-[2px] shadow-[0_0_60px_rgba(59,130,246,0.4)]">
                <div className="w-full h-full rounded-full bg-slate-50 dark:bg-slate-950 flex items-center justify-center overflow-hidden">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.2, 0.5, 0.2]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 bg-blue-500 rounded-full blur-[80px]"
                  />
                  <div className="relative flex flex-col items-center">
                    <motion.span 
                      animate={{ opacity: [1, 0.7, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-5xl md:text-6xl font-black dark:text-white text-slate-900 tracking-tighter"
                    >
                      101
                    </motion.span>
                    <div className="h-1 w-12 bg-blue-500 my-2 rounded-full" />
                    <span className="text-[10px] font-bold tracking-[0.4em] uppercase dark:text-blue-400 text-blue-600">
                      Core Engine
                    </span>
                  </div>
                </div>
              </div>

              {/* Orbital Dots */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1.5 h-1.5 bg-blue-500 rounded-full"
                  animate={{
                    rotate: 360,
                  }}
                  style={{
                    originX: "0px",
                    originY: "130px", // Offset to orbit
                    top: "calc(50% - 130px)",
                    left: "50%",
                  }}
                  transition={{ duration: 10 + i, repeat: Infinity, ease: "linear" }}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
