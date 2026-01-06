
import React from 'react';
import { PROJECTS } from '../constants';

const ProjectsGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {PROJECTS.map((project, index) => (
        <div 
          key={project.id}
          className={`group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 flex flex-col`}
        >
          {/* Image Container with Overlay */}
          <div className="relative h-64 lg:h-80 overflow-hidden">
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity"></div>
            
            <div className="absolute top-4 left-4">
              <span className="px-4 py-1.5 bg-white/20 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest rounded-full border border-white/30">
                {project.category}
              </span>
            </div>
            
            <div className="absolute bottom-6 left-6 right-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="text-white text-2xl font-black font-display leading-tight mb-2 drop-shadow-lg">
                {project.title}
              </h3>
              <div className="w-12 h-1 bg-primary group-hover:w-full transition-all duration-700"></div>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-8 flex flex-col flex-grow">
            <p className="text-gray-500 leading-relaxed text-sm mb-6 flex-grow italic">
              "{project.description}"
            </p>
            <div className="flex items-center justify-between pt-6 border-t border-gray-50">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Referenz #{project.id.padStart(3, '0')}</span>
              <button className="w-10 h-10 rounded-full border border-primary/20 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Dynamic CTA Card */}
      <div className="bg-secondary rounded-3xl p-10 flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-neutral-dark transition-all duration-500 shadow-xl overflow-hidden relative">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
        <div className="w-20 h-20 bg-primary text-white rounded-2xl flex items-center justify-center mb-8 rotate-3 group-hover:rotate-12 transition-transform shadow-2xl">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </div>
        <h3 className="text-3xl font-black font-display text-white mb-4">Haben Sie Fragen?</h3>
        <p className="text-white/60 mb-8 max-w-[200px]">Wir beraten Sie gerne zu Ihrem individuellen Projekt.</p>
        <a href="#contact" className="bg-white text-secondary px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-primary hover:text-white transition-all">
          Nachricht senden
        </a>
      </div>
    </div>
  );
};

export default ProjectsGrid;
