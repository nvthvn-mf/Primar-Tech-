
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Send, Mail, Phone, MapPin, MessageSquare, 
  Calendar, CheckCircle2, Clock, Globe, ArrowRight 
} from 'lucide-react';

const contactMethods = [
  {
    icon: <Mail className="w-6 h-6" />,
    title: "Email",
    value: "contact@primartech.net",
    desc: "Réponse sous 24h ouvrées.",
    color: "bg-blue-500"
  },
  {
    icon: <Phone className="w-6 h-6" />,
    title: "Téléphone",
    value: "+225 01 02 03 04 05",
    desc: "Lun-Ven, 9h - 18h.",
    color: "bg-purple-500"
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: "Bureaux",
    value: "Abidjan, Côte d'Ivoire",
    desc: "Cocody 7ème Tranche.",
    color: "bg-emerald-500"
  }
];

const faqs = [
  { q: "Quels sont vos délais de réponse ?", a: "Notre équipe commerciale vous contacte généralement sous 24 heures pour planifier un premier appel de découverte." },
  { q: "Travaillez-vous avec des startups ?", a: "Oui, nous avons des programmes d'incubation technique spécifiques pour les startups à fort potentiel." },
  { q: "Proposez-vous de la maintenance ?", a: "Absolument. Tous nos projets incluent une garantie de maintenance et un support évolutif." }
];

const projectTypes = ['Web', 'Mobile', 'Logiciel', 'Cyber', 'Audit', 'IA'];

export const ContactPage: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Formulaire soumis avec le type :", selectedType);
    // Logique d'envoi ici
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-32 overflow-hidden"
    >
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-[20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          
          {/* Header Section */}
          <div className="text-center mb-20">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-6xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tighter mb-8">
                Parlons de votre <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-500">Prochaine Victoire.</span>
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Vous avez l'ambition, nous avons l'expertise technique. Remplissez le formulaire et transformons vos idées en réalité.
              </p>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Column: Info & FAQ */}
            <div className="lg:col-span-5 space-y-12">
              <div className="grid gap-6">
                {contactMethods.map((method, i) => (
                  <motion.div
                    key={i}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                    className="flex items-center p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl group hover:border-blue-500/50 transition-all"
                  >
                    <div className={`w-14 h-14 rounded-2xl ${method.color} text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                      {method.icon}
                    </div>
                    <div className="ml-6">
                      <h4 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-1">{method.title}</h4>
                      <div className="text-xl font-black text-slate-900 dark:text-white mb-1">{method.value}</div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{method.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="p-8 rounded-[40px] bg-slate-900 text-white relative overflow-hidden">
                <div className="relative z-10">
                  <h4 className="text-2xl font-bold mb-6">FAQ Rapide</h4>
                  <div className="space-y-6">
                    {faqs.map((faq, i) => (
                      <div key={i} className="border-b border-white/10 pb-4 last:border-0">
                        <div className="font-bold text-blue-400 mb-2">{faq.q}</div>
                        <p className="text-sm text-slate-400 leading-relaxed">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-600/20 blur-3xl" />
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-7"
            >
              <div className="bg-white dark:bg-slate-900 rounded-[50px] p-8 md:p-12 border border-slate-100 dark:border-slate-800 shadow-2xl relative overflow-hidden">
                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider pl-1">Nom Complet</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Ex: Marc Koffi"
                        className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800 transition-all text-slate-900 dark:text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider pl-1">Email Professionnel</label>
                      <input 
                        type="email" 
                        required
                        placeholder="Ex: marc@entreprise.com"
                        className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-100 dark:border-slate-800 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800 transition-all text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider pl-1">
                      Type de Projet {selectedType && <span className="text-blue-500 lowercase font-medium ml-2">— sélectionné: {selectedType}</span>}
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {projectTypes.map((type) => {
                        const isSelected = selectedType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setSelectedType(type)}
                            className={`px-6 py-2 rounded-full border-2 transition-all text-sm font-bold flex items-center gap-2 ${
                              isSelected 
                                ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/30 scale-105' 
                                : 'border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-blue-500/50 hover:text-blue-500'
                            }`}
                          >
                            {isSelected && <CheckCircle2 size={14} />}
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider pl-1">Votre Message</label>
                    <textarea 
                      rows={5}
                      required
                      placeholder="Décrivez brièvement votre projet et vos objectifs..."
                      className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-100 dark:border-slate-800 rounded-3xl px-6 py-4 focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800 transition-all text-slate-900 dark:text-white resize-none"
                    />
                  </div>

                  <div className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400">
                    <CheckCircle2 size={18} className="text-blue-500" />
                    <span>En soumettant, vous acceptez notre politique de confidentialité.</span>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-6 bg-slate-900 dark:bg-blue-600 text-white rounded-3xl font-black text-xl shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-3 group"
                  >
                    <span>Envoyer la demande</span>
                    <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>

                {/* Glass decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-[60px] pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
