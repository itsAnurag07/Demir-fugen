
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsGrid from './components/ProjectsGrid';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-light overflow-x-hidden">
      <Navbar isScrolled={isScrolled} />
      <Hero />
      
      <main>
        {/* Trust Bar */}
        <div className="py-12 bg-white border-b border-gray-100 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-center text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-8">Zertifizierte Partner & Qualität</p>
            <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all">
              <div className="text-2xl font-black font-display text-secondary">METTEN</div>
              <div className="text-2xl font-black font-display text-secondary">ROECKE</div>
              <div className="text-2xl font-black font-display text-secondary">WEBER</div>
              <div className="text-2xl font-black font-display text-secondary">SAKRET</div>
              <div className="text-2xl font-black font-display text-secondary">QUICK-MIX</div>
            </div>
          </div>
        </div>

        {/* Services Section with 9 Core Services for a balanced 3x3 grid */}
        <section id="services" className="py-24 px-4 bg-white">
           <div className="max-w-7xl mx-auto">
             <div className="text-center mb-20">
               <h2 className="text-4xl md:text-5xl font-extrabold font-display text-secondary mb-4">
                 Unsere <span className="text-primary">Leistungen</span>
               </h2>
               <div className="w-24 h-1.5 bg-primary mx-auto"></div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
               {[
                 { 
                   title: 'Verfugung', 
                   desc: 'Hochpräzise Fugenarbeiten für Klinker-, Naturstein- und Riemchenfassaden. Wir sorgen für das perfekte Finish Ihres Bauwerks.', 
                   icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
                   img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'
                 },
                 { 
                   title: 'Sanierung', 
                   desc: 'Behutsame Instandsetzung geschädigter Fugen und Steine. Wir erhalten historische Substanz und steigern den Gebäudewert.', 
                   icon: 'M13 10V3L4 14h7v7l9-11h-7z',
                   img: 'https://images.unsplash.com/photo-1541913080-214307ec37e9?auto=format&fit=crop&q=80&w=800'
                 },
                 { 
                   title: 'Reinigung', 
                   desc: 'Schonende Fassadenreinigung mit modernsten Verfahren. Wir befreien Ihre Steine von Umweltschmutz, Algen und Moos.', 
                   icon: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z',
                   img: 'https://images.unsplash.com/photo-1621905252507-b354bcadcabc?auto=format&fit=crop&q=80&w=800'
                 },
                 { 
                   title: 'Imprägnierung', 
                   desc: 'Wirksamer Schutz vor eindringender Feuchtigkeit durch professionelle Hydrophobierung. Verhindert Frostschäden und Ausblühungen.', 
                   icon: 'M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4a2 2 0 012-2m16 0h-2m-2 0H6m-2 0H2',
                   img: 'https://images.unsplash.com/photo-1504307651254-35680f3366d4?auto=format&fit=crop&q=80&w=800'
                 },
                 { 
                   title: 'Riss-Sanierung', 
                   desc: 'Strukturelle Instandsetzung von Mauerwerksrissen. Wir sichern die Statik Ihres Gebäudes durch fachgerechte Injektionen und Vernadelung.', 
                   icon: 'M13 10V3L4 14h7v7l9-11h-7z',
                   img: 'https://images.unsplash.com/photo-1590059345ce1-252f440a430d?auto=format&fit=crop&q=80&w=800'
                 },
                 { 
                   title: 'Klinker & Riemchen', 
                   desc: 'Fachgerechte Verarbeitung von Klinkern und modernen Riemchen. Wir gestalten Ihre Fassade nach individuellen Wünschen.', 
                   icon: 'M4 5h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zM4 11h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2a1 1 0 011-1zM4 17h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2a1 1 0 011-1z',
                   img: 'https://images.unsplash.com/photo-1523413555809-0fb8a4a2c71c?auto=format&fit=crop&q=80&w=800'
                 },
                 { 
                   title: 'Graffitientfernung', 
                   desc: 'Schnelle und rückstandslose Entfernung von Graffitis. Wir schützen Ihre Oberflächen nachhaltig vor erneuten Verunreinigungen.', 
                   icon: 'M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z',
                   img: 'https://images.unsplash.com/photo-1579227114347-15d08fc37cae?auto=format&fit=crop&q=80&w=800'
                 },
                 { 
                   title: 'Sandstrahltechnik', 
                   desc: 'Professionelle Untergrundvorbereitung und Reinigung durch Sandstrahlen. Ideal für hartnäckige Verschmutzungen auf Stein.', 
                   icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
                   img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800'
                 },
                 { 
                   title: 'Denkmalpflege', 
                   desc: 'Restaurierung von historischen Gebäuden unter strenger Einhaltung des Denkmalschutzes. Wir bewahren Geschichte.', 
                   icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5',
                   img: 'https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?auto=format&fit=crop&q=80&w=800'
                 }
               ].map((service) => (
                 <div key={service.title} className="flex flex-col h-full overflow-hidden rounded-[2.5rem] bg-neutral-light border border-gray-100 hover:border-primary/20 transition-all duration-500 hover:shadow-2xl group">
                   <div className="h-64 overflow-hidden relative">
                     <img 
                       src={service.img} 
                       alt={service.title} 
                       className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent"></div>
                     <div className="absolute bottom-6 left-8 flex items-center space-x-2">
                        <div className="h-1 w-8 bg-primary"></div>
                        <span className="text-white font-bold uppercase tracking-widest text-xs">Meisterqualität</span>
                     </div>
                   </div>
                   <div className="p-10 flex-grow flex flex-col">
                     <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-primary shadow-xl mb-8 -mt-20 relative z-10 group-hover:bg-primary group-hover:text-white transition-all duration-500 transform group-hover:-translate-y-2">
                       <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} /></svg>
                     </div>
                     <h3 className="text-2xl font-black text-secondary mb-4 font-display leading-tight">{service.title}</h3>
                     <p className="text-gray-600 leading-relaxed mb-8 text-sm">{service.desc}</p>
                     <div className="mt-auto">
                       <a href="#contact" className="text-primary font-bold text-xs uppercase tracking-widest inline-flex items-center group/link">
                         Jetzt anfragen
                         <svg className="w-4 h-4 ml-2 group-hover/link:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                       </a>
                     </div>
                   </div>
                 </div>
               ))}
             </div>
           </div>
        </section>

        {/* Projects Section with Live Context */}
        <section id="projects" className="py-24 px-4 bg-neutral-light">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-extrabold font-display text-secondary mb-4">
                Referenzen & <span className="text-primary">Projektes</span>
              </h2>
              <div className="w-24 h-1.5 bg-primary mx-auto mb-6"></div>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                Entdecken Sie unsere jüngsten Arbeiten. Von der modernen Stadtvilla bis hin zur Sanierung historischer Denkmäler.
              </p>
            </div>
            
            <ProjectsGrid />
          </div>
        </section>

        {/* About Section with High-Res Background Textures */}
        <section id="about" className="py-32 px-4 bg-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-neutral-light -z-0 hidden lg:block"></div>
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
            <div className="relative">
              <div className="rounded-[3rem] overflow-hidden shadow-2xl z-10 relative group">
                <img 
                  src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=1200" 
                  alt="High-end masonry detail" 
                  className="w-full h-[650px] object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              {/* Floating Award/Trust element */}
              <div className="absolute -bottom-10 -left-10 bg-secondary p-8 rounded-3xl shadow-2xl text-white hidden md:block border border-white/10">
                 <div className="flex items-center space-x-4">
                    <div className="text-5xl font-black text-primary">Meister</div>
                    <div className="h-12 w-px bg-white/20"></div>
                    <div className="text-xs uppercase tracking-[0.3em] font-bold leading-tight">
                       Zertifizierter<br />Fachbetrieb
                    </div>
                 </div>
              </div>
            </div>

            <div className="space-y-10 lg:pl-10">
              <div>
                <h3 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Tradition trifft Moderne</h3>
                <h2 className="text-4xl md:text-6xl font-black font-display text-secondary leading-[1.1] mb-6">
                  Wir setzen auf <span className="text-primary">Beständigkeit.</span>
                </h2>
                <p className="text-gray-600 text-xl leading-relaxed">
                  Mit über 15 Jahren Erfahrung in der Branche ist der Fugbetrieb Demir Ihr verlässlicher Partner für alle Fragen rund um das Mauerwerk. Wir kombinieren bewährte Handwerkstechniken mit modernsten Materialien.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { title: 'Qualität', desc: 'Nur beste Materialien' },
                  { title: 'Pünktlichkeit', desc: 'Termingerechte Übergabe' },
                  { title: 'Präzision', desc: 'Millimetergenaue Arbeit' },
                  { title: 'Beratung', desc: 'Individuelle Lösungen' }
                ].map((item) => (
                  <div key={item.title} className="flex items-start space-x-4">
                    <div className="mt-1 w-2 h-2 rounded-full bg-primary shrink-0"></div>
                    <div>
                      <h4 className="font-black text-secondary uppercase text-sm tracking-widest">{item.title}</h4>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="pt-6">
                <button className="bg-primary hover:bg-primary-dark text-white px-12 py-5 rounded-full font-bold transition-all shadow-xl hover:shadow-primary/40 flex items-center group text-lg">
                  Kostenlose Beratung anfordern
                  <svg className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
              </div>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
