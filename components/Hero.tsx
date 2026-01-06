
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div id="home" className="relative h-screen w-full flex flex-col justify-center items-center text-center overflow-hidden">
      {/* High-End Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          alt="High-end brick architecture" 
          className="w-full h-full object-cover" 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=90&w=2400"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl w-full px-6 flex flex-col lg:flex-row items-center justify-between text-left">
        <div className="max-w-3xl animate-in fade-in slide-in-from-left-10 duration-1000">
          <div className="inline-flex items-center space-x-3 mb-6 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-white text-xs font-bold uppercase tracking-[0.3em]">Meisterbetrieb aus Leidenschaft</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter font-display leading-[0.9]">
            Perfektion in <br />
            <span className="text-primary italic">Stein & Fuge.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 font-light max-w-xl mb-10 leading-relaxed">
            Ihr Spezialist für exklusive Verfugung, fachgerechte Sanierung und professionelle Fassadenreinigung.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <a 
              href="#projects" 
              className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white px-12 py-5 rounded-full font-bold text-lg transition-all shadow-2xl hover:shadow-primary/50 transform hover:-translate-y-1 flex items-center justify-center group"
            >
              Unsere Referenzen
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a 
              href="#contact" 
              className="w-full sm:w-auto bg-white hover:bg-neutral-light text-secondary px-12 py-5 rounded-full font-bold text-lg transition-all shadow-xl flex items-center justify-center"
            >
              Angebot anfragen
            </a>
          </div>
        </div>

        {/* Experience Badge for Desktop */}
        <div className="hidden lg:flex flex-col space-y-4 animate-in fade-in zoom-in duration-1000 delay-300">
           <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 shadow-2xl">
              <div className="text-primary text-5xl font-black font-display mb-1">15+</div>
              <div className="text-white text-sm font-bold uppercase tracking-widest">Jahre Erfahrung</div>
           </div>
           <div className="bg-primary/20 backdrop-blur-xl p-8 rounded-3xl border border-primary/30 shadow-2xl">
              <div className="text-white text-5xl font-black font-display mb-1">500+</div>
              <div className="text-white/80 text-sm font-bold uppercase tracking-widest">Projekte</div>
           </div>
        </div>
      </div>

      {/* Bottom Features Bar */}
      <div className="absolute bottom-0 left-0 w-full bg-white/5 backdrop-blur-md border-t border-white/10 py-6 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-white/70 text-sm font-bold tracking-widest uppercase">
          <div className="flex items-center space-x-3">
            <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" /><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h.01a1 1 0 100-2H10zm3 0a1 1 0 000 2h.01a1 1 0 100-2H13zM7 13a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h.01a1 1 0 100-2H10zm3 0a1 1 0 000 2h.01a1 1 0 100-2H13z" clipRule="evenodd" /></svg>
            <span>DIN-Zertifizierte Qualität</span>
          </div>
          <div className="flex items-center space-x-3">
            <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            <span>Meisterbetrieb</span>
          </div>
          <div className="flex items-center space-x-3">
            <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" /></svg>
            <span>Termingerechte Ausführung</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
