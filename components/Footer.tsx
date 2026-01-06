
import React from 'react';
import { NAV_ITEMS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 border-2 border-white text-white flex items-center justify-center font-bold font-display rounded-lg">
                FD
              </div>
              <span className="font-display font-black text-3xl tracking-tighter">
                Fugbetrieb Demir
              </span>
            </div>
            <p className="text-white/80 max-w-sm leading-relaxed mb-8">
              Ihr kompetenter Partner für hochwertige Fugarbeiten und Fassadenpflege. 
              Wir verbinden handwerkliche Tradition mit modernster Technik.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'instagram', 'linkedin'].map((social) => (
                <a 
                  key={social} 
                  href="#" 
                  className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-primary transition-all duration-300"
                >
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-current mask-icon" />
                  {/* Note: Icon usage placeholder, using characters/text as fallback for this example */}
                  <span className="text-xs font-bold uppercase">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 border-b border-white/20 pb-4">Navigation</h4>
            <ul className="space-y-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-white/70 hover:text-white hover:translate-x-2 transition-all inline-block">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 border-b border-white/20 pb-4">Rechtliches</h4>
            <ul className="space-y-4">
              {['Impressum', 'Datenschutzerklärung', 'AGB', 'Widerrufsrecht'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/70 hover:text-white hover:translate-x-2 transition-all inline-block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/20 flex flex-col md:flex-row justify-between items-center text-sm text-white/60">
          <p>© 2024 Fugbetrieb Demir. Alle Rechte vorbehalten.</p>
          <div className="mt-4 md:mt-0 flex items-center space-x-6">
             <p className="flex items-center">
               <span className="material-icons mr-1">location_on</span>
               Deutschland
             </p>
             <p>Design & Entwicklung: Team FD</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
