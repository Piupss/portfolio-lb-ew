import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({ id, tone = 'base', className = '', children }) {
  const bg = tone === 'surface' ? 'bg-surface' : 'bg-base';
  return (
    <section id={id} className={`${bg} py-16 lg:py-[120px] scroll-mt-16 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Pill({ icon: Icon, children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-brand-cyan-dim px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-brand-cyan">
      {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
      {children}
    </span>
  );
}

export function Highlight({ text, highlight }) {
  if (!highlight || !text.includes(highlight)) return text;
  const [a, b] = text.split(highlight);
  return (<>{a}<span className="text-brand-cyan">{highlight}</span>{b}</>);
}

export function SectionHeader({ label, icon, title, highlight, children }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
      <Pill icon={icon}>{label}</Pill>
      <h2 className="font-display text-[30px] font-bold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-[44px]">
        <Highlight text={title} highlight={highlight} />
      </h2>
      {children && <p className="max-w-[720px] text-base leading-relaxed text-ink-2 sm:text-lg">{children}</p>}
    </div>
  );
}

const VARIANTS = {
  primary: 'bg-brand-violet text-ink hover:bg-brand-violet-hover shadow-lg shadow-brand-violet/25',
  secondary: 'bg-raised text-ink border border-line-strong hover:border-brand-cyan',
  light: 'bg-ink text-base hover:bg-white',
};

export function Button({ variant = 'primary', arrow = true, full = false, as: Tag = 'button', className = '', children, ...props }) {
  return (
    <Tag
      className={`group inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-4 text-base font-semibold transition-all duration-200 active:scale-[0.98] ${full ? 'w-full' : 'w-full sm:w-auto'} ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {arrow && variant !== 'secondary' && <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
    </Tag>
  );
}

export function Card({ tone = 'surface', className = '', children, ...props }) {
  const tones = {
    surface: 'bg-surface border-line',
    base: 'bg-base border-line',
    violet: 'bg-brand-violet-dim border-brand-violet',
  };
  return (
    <div className={`rounded-[24px] border p-6 sm:p-7 ${tones[tone]} ${className}`} {...props}>
      {children}
    </div>
  );
}

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay }}
    >
      {children}
    </motion.div>
  );
}

export function ContextPhoto({ name, alt, w, h, className = '', imgClassName = '', priority = false }) {
  const base = '/images/contexto/' + name;
  return (
    <picture>
      <source media="(max-width: 640px)" srcSet={`${base}-mobile.webp`} />
      <img src={`${base}.webp`} alt={alt} width={w} height={h} loading={priority ? 'eager' : 'lazy'} decoding="async" className={`h-full w-full object-cover ${imgClassName} ${className}`} />
    </picture>
  );
}

export function scrollToId(e, href, offset = 72) {
  e.preventDefault();
  const el = document.querySelector(href);
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - offset, behavior: 'smooth' });
}

export function Avatar({ dev, size = 72 }) {
  const style = { width: size, height: size };
  if (dev.avatar) {
    return <img src={dev.avatar} alt={dev.name} style={style} className="shrink-0 rounded-full border border-brand-cyan object-cover" />;
  }
  return (
    <div style={style} aria-label={dev.name} role="img" className="flex shrink-0 items-center justify-center rounded-full border border-brand-cyan bg-brand-violet-dim font-display text-2xl font-bold text-brand-cyan">
      {dev.initials}
    </div>
  );
}
