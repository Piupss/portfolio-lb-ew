import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Layers, ExternalLink, ArrowRight, X, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { PROJECTS } from '../data/content.js';

export default function Projects({ onOpenContact }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projetos" className="bg-[#0e0e0e] py-20 lg:py-28 text-white relative overflow-hidden border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            <Layers className="h-3.5 w-3.5 text-[#22D3EE]" />
            Experiência Comprovada
          </div>
          
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Projetos recentes e <span className="text-[#22D3EE]">sistemas reais</span>
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-white/60">
            Conheça alguns dos tipos de plataformas, aplicações e landing pages que projetamos e desenvolvemos com foco em resultado.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => {
            return (
              <motion.article
                key={project.id}
                id={`project-card-${project.id}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#121212] shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#22D3EE]/60 hover:bg-[#161616] hover:shadow-2xl hover:shadow-[#22D3EE]/10 cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div>
                  {/* Project Image Container with Zoom effect */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#181818]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 transition-opacity group-hover:opacity-90" />
                    
                    {/* Category pill */}
                    <div className="absolute top-3.5 left-3.5">
                      <span className="inline-flex items-center rounded-full bg-black/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md border border-white/15 shadow-sm">
                        {project.category}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg bg-black/80 text-white shadow-md border border-white/10 transition-transform group-hover:scale-110">
                      <ExternalLink className="h-4 w-4 text-[#22D3EE]" />
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-[#22D3EE] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    
                    <p className="mt-2.5 text-sm text-white/60 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Chips */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 4).map((tag, idx) => (
                        <span
                          key={idx}
                          className="rounded-lg bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-white/80 border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="rounded-lg bg-white/[0.04] px-2 py-1 text-xs font-medium text-white/40 border border-white/10">
                          +{project.tags.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Action Link */}
                <div className="border-t border-white/10 px-6 py-4 bg-white/[0.02] flex items-center justify-between">
                  <span className="text-xs font-bold text-white/50 group-hover:text-[#22D3EE] transition-colors">
                    Ver detalhes do projeto
                  </span>
                  <div className="flex items-center gap-1 text-xs font-semibold text-[#22D3EE]">
                    <span>Explorar</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Global CTA below projects */}
        <div className="mt-14 text-center">
          <button
            onClick={() => onOpenContact('Portfólio / Ideia de Projeto')}
            className="inline-flex items-center gap-2.5 rounded-xl bg-[#7C3AED] px-7 py-4 text-base font-semibold text-white shadow-lg shadow-[#7C3AED]/20 transition-all duration-300 hover:bg-[#6D28D9] hover:shadow-[#7C3AED]/35 hover:-translate-y-0.5"
          >
            <Sparkles className="h-5 w-5" />
            <span>Quero um Projeto Semelhante para Minha Empresa</span>
          </button>
        </div>

      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#121212] text-white shadow-2xl z-10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Cover Image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-md transition-transform hover:scale-110 border border-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute bottom-4 left-4">
                  <span className="rounded-full bg-black/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md border border-white/10">
                    {selectedProject.category}
                  </span>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed">
                  {selectedProject.description}
                </p>

                {/* Highlights */}
                {selectedProject.highlights && (
                  <div className="mt-6 rounded-2xl bg-white/[0.02] p-4 border border-white/10">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-3">
                      Destaques do Desenvolvimento
                    </h4>
                    <div className="space-y-2">
                        {selectedProject.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80">
                          <CheckCircle2 className="h-4 w-4 text-[#22D3EE] shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tech Chips */}
                <div className="mt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-2.5">
                    Tecnologias & Arquitetura
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg bg-white/[0.04] px-3 py-1 text-xs font-semibold text-white/90 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Footer Buttons */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="w-full sm:w-auto rounded-xl border border-white/10 px-5 py-2.5 text-sm font-semibold text-white/70 hover:bg-white/5 hover:text-white"
                  >
                    Fechar
                  </button>

                  <button
                    onClick={() => {
                      const projTitle = selectedProject.title;
                      setSelectedProject(null);
                      onOpenContact(`Projeto Inspirador: ${projTitle}`);
                    }}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#7C3AED]/30 hover:bg-[#6D28D9]"
                  >
                    <span>Solicitar Projeto Como Este</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
