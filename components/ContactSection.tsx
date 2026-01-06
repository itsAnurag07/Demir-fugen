
import React from 'react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="relative py-24 bg-secondary text-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 -skew-x-12 transform translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div>
              <div className="w-16 h-16 mb-8 border-2 border-primary text-primary rounded-xl flex items-center justify-center text-3xl font-bold font-display shadow-lg bg-white/5">
                FD
              </div>
              <h2 className="text-4xl md:text-5xl font-black font-display mb-6">
                Kostenloses <span className="text-primary italic">Angebot</span> einholen!
              </h2>
              <p className="text-gray-400 text-xl max-w-lg leading-relaxed">
                Haben Sie ein konkretes Projekt oder benötigen Sie eine fachkundige Beratung? 
                Wir sind nur einen Anruf entfernt.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-5">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-gray-400 font-bold uppercase text-xs tracking-widest mb-1">Jetzt anrufen</h4>
                  <a href="tel:01742572667" className="text-2xl md:text-3xl font-black text-white hover:text-primary transition-colors tracking-tight">
                    0174 2572667
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-5">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-gray-400 font-bold uppercase text-xs tracking-widest mb-1">Unser Standort</h4>
                  <p className="text-xl font-bold">Musterstadt & Umgebung</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Contact Form */}
          <div className="bg-white rounded-3xl p-10 shadow-2xl">
            <h3 className="text-secondary text-2xl font-extrabold mb-8 flex items-center">
              Schnellanfrage
              <span className="ml-3 h-1 w-10 bg-primary"></span>
            </h3>
            <form className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Ihr Name" 
                  className="w-full bg-neutral-light border-none rounded-xl px-5 py-4 text-secondary focus:ring-2 focus:ring-primary outline-none transition-all"
                />
                <input 
                  type="tel" 
                  placeholder="Telefonnummer" 
                  className="w-full bg-neutral-light border-none rounded-xl px-5 py-4 text-secondary focus:ring-2 focus:ring-primary outline-none transition-all"
                />
              </div>
              <input 
                type="email" 
                placeholder="E-Mail Adresse" 
                className="w-full bg-neutral-light border-none rounded-xl px-5 py-4 text-secondary focus:ring-2 focus:ring-primary outline-none transition-all"
              />
              <textarea 
                rows={4} 
                placeholder="Wie können wir Ihnen helfen?" 
                className="w-full bg-neutral-light border-none rounded-xl px-5 py-4 text-secondary focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
              ></textarea>
              <button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-5 rounded-xl transition-all shadow-lg hover:shadow-primary/30 uppercase tracking-widest text-sm"
              >
                Anfrage unverbindlich senden
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
