import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check } from 'lucide-react';
import { Section, SectionHeader, Card, Button, Reveal } from './ui.jsx';
import { PROJECTS } from '../data/content.js';

// Capa: print real (quando existir) ou bloco neutro com o nome do projeto
function Cover({ project, index, className = '' }) {
  if (project.image) {
    return <img src={project.image} alt={`Print do projeto ${project.title}`} loading="lazy" className={`w-full object-cover object-top ${className}`} />;
  }
  return (
    <div role="img" aria-label={`Projeto ${project.title}`} className={`flex w-full items-end p-5 ${index % 2 ? 'bg-brand-violet-dim' : 'bg-brand-cyan-dim'} ${className}`}>
      <span className="font-display text-lg font-bold leading-tight text-ink">{project.title}</span>
    </div>
  );
}

export default function Projects({ onOpenContact }) {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [selected]);

  return (
    <Section id="projetos" tone="surface">
      <SectionHeader label="Experiência comprovada" title="Projetos recentes e sistemas reais" highlight="sistemas reais">
        Conheça alguns dos tipos de plataformas, aplicações e landing pages que projetamos e desenvolvemos com foco em resultado.
      </SectionHeader>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 0.06} className="flex">
            <article
              id={`project-card-${p.id}`}
              className="group flex w-full cursor-pointer flex-col overflow-hidden rounded-[24px] border border-line bg-base transition-colors hover:border-brand-cyan/60"
            >
              <button type="button" onClick={() => setSelected(p)} className="flex flex-1 flex-col text-left" aria-label={`Ver detalhes: ${p.title}`}>
                <div className="relative">
                  <Cover project={p} index={i} className="h-[160px] sm:h-[180px]" />
                  <span className="absolute left-4 top-4 rounded-full bg-base px-3 py-1.5 text-xs font-semibold text-ink">{p.category}</span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
                  <h3 className="font-display text-[21px] font-bold leading-snug text-ink">{p.title}</h3>
                  <p className="line-clamp-4 text-sm leading-relaxed text-ink-2">{p.description}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    {p.tags.slice(0, 4).map((t) => (
                      <span key={t} className="rounded-lg bg-raised px-2.5 py-1 text-xs font-medium text-ink-2">{t}</span>
                    ))}
                  </div>
                </div>
              </button>
            </article>
          </Reveal>
        ))}

        <Reveal className="flex">
          <Card tone="violet" className="flex w-full flex-col justify-center gap-4">
            <h3 className="font-display text-2xl font-bold leading-tight text-ink">Quer um projeto semelhante para a sua empresa?</h3>
            <p className="text-[15px] text-ink-2">Conte o que você precisa e a gente desenha a solução.</p>
            <Button full className="sm:w-fit" onClick={() => onOpenContact('Projeto semelhante')}>Solicitar Orçamento</Button>
          </Card>
        </Reveal>
      </div>

      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={selected.title}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-line bg-surface"
            >
              <Cover project={selected} index={selected.id} className="h-[180px] rounded-t-[24px]" />
              <button onClick={() => setSelected(null)} aria-label="Fechar detalhes" className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-base/90 text-ink hover:text-brand-cyan">
                <X className="h-5 w-5" />
              </button>
              <div className="flex flex-col gap-4 p-6 sm:p-8">
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-brand-cyan">{selected.category}</span>
                <h3 className="font-display text-2xl font-bold leading-tight text-ink">{selected.title}</h3>
                <p className="text-[15px] leading-relaxed text-ink-2">{selected.description}</p>
                <ul className="flex flex-col gap-2.5">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-[15px] text-ink">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />{h}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {selected.tags.map((t) => <span key={t} className="rounded-lg bg-raised px-2.5 py-1 text-xs font-medium text-ink-2">{t}</span>)}
                </div>
                <Button onClick={() => { const t = selected.title; setSelected(null); onOpenContact(`Projeto: ${t}`); }}>Quero um projeto semelhante</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Section>
  );
}
