
import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="pt-24 pb-12 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900 transition-colors">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-xl text-white">
                P
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                PRIMAR<span className="text-blue-500">TECH</span>
              </span>
            </a>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              Pionnier de l'innovation technologique en Afrique. Nous créons des solutions digitales qui façonnent demain.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-6">Liens rapides</h4>
            <ul className="space-y-4">
              {['Accueil', 'Services', 'Portfolio', 'À propos', 'Blog'].map(link => (
                <li key={link}>
                  <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white transition-colors flex items-center group">
                    <ArrowUpRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-6">Nos services</h4>
            <ul className="space-y-4">
              {['Développement Web', 'Mobile Apps', 'Cybersécurité', 'Cloud Computing', 'Data Analytics'].map(service => (
                <li key={service}>
                  <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-6">Newsletter</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">Restez informé de nos dernières innovations et actualités.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors text-slate-900 dark:text-white"
              />
              <button className="absolute right-2 top-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold transition-colors">
                OK
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 dark:border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Primartech. Tous droits réservés.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-xs text-slate-500 hover:text-slate-300">Mentions légales</a>
            <a href="#" className="text-xs text-slate-500 hover:text-slate-300">Confidentialité</a>
            <a href="#" className="text-xs text-slate-500 hover:text-slate-300">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
