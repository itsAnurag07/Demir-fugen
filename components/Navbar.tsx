
import React, { useState } from 'react';
import { NAV_ITEMS } from '../constants';

interface NavbarProps {
  isScrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-xl py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-3 group cursor-pointer">
          <div className={`w-10 h-10 border-2 ${isScrolled ? 'border-primary text-primary' : 'border-white text-white'} flex items-center justify-center font-bold font-display transition-colors rounded-lg group-hover:bg-primary group-hover:text-white`}>
            FD
          </div>
          <span className={`font-display font-extrabold text-xl tracking-tighter ${isScrolled ? 'text-secondary' : 'text-white'}`}>
            Demir <span className="text-primary">Fugen</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`px-4 py-2 rounded-lg font-bold text-sm uppercase tracking-wider transition-all hover:bg-primary hover:text-white ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-4 bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-full font-bold text-sm uppercase tracking-widest shadow-lg transition-all transform hover:scale-105 active:scale-95"
          >
            Anfrage senden
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`lg:hidden p-2 rounded-lg ${isScrolled ? 'text-secondary' : 'text-white'}`}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 bg-secondary/95 backdrop-blur-md transition-transform duration-500 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} z-40 flex flex-col justify-center items-center`}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className="py-4 text-white text-2xl font-display font-bold uppercase tracking-widest hover:text-primary transition-colors"
          >
            {item.label}
          </a>
        ))}
        <button 
          onClick={() => setIsMobileMenuOpen(false)}
          className="mt-12 text-primary font-bold text-lg border-2 border-primary px-8 py-3 rounded-full hover:bg-primary hover:text-white transition-all"
        >
          Menü schließen
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
