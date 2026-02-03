
import React from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-blue-600/5 blur-[120px] -z-10" />
      <div className="container mx-auto px-6">
        <div className="bg-white dark:bg-slate-900/50 backdrop-blur-xl p-8 md:p-16 rounded-[40px] border border-slate-100 dark:border-slate-800 shadow-2xl dark:shadow-none">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4">Contactez-nous</h2>
              <h3 className="text-4xl md:text-5xl font-bold mb-8 text-slate-900 dark:text-white">Prêt à lancer votre projet ?</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-12 text-lg">
                Parlons de vos idées. Notre équipe est là pour vous accompagner dans votre transformation technologique.
              </p>

              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-500 mr-6">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 text-slate-900 dark:text-white">Nos bureaux</h4>
                    <p className="text-slate-600 dark:text-slate-400">Cocody Angré, 7ème Tranche, Abidjan</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-500 mr-6">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 text-slate-900 dark:text-white">Téléphone</h4>
                    <p className="text-slate-600 dark:text-slate-400">+225 01 02 03 04 05</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-500 mr-6">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 text-slate-900 dark:text-white">Email</h4>
                    <p className="text-slate-600 dark:text-slate-400">contact@primartech.net</p>
                  </div>
                </div>
              </div>
            </div>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Nom complet</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 text-slate-900 dark:text-white transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Email professionnel</label>
                  <input 
                    type="email" 
                    className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 text-slate-900 dark:text-white transition-colors"
                    placeholder="john@entreprise.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Sujet</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 text-slate-900 dark:text-white transition-colors"
                  placeholder="Comment pouvons-nous vous aider ?"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 text-slate-900 dark:text-white transition-colors resize-none"
                  placeholder="Parlez-nous de votre projet..."
                />
              </div>
              <button className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center space-x-2 transform active:scale-[0.98]">
                <span>Envoyer le message</span>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
