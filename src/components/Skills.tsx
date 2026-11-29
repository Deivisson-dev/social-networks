import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SKILLS } from '../data/portfolio';
import type { TranslationDict } from '../data/i18n';
import type { Language, SkillCategory } from '../types/portfolio';
import { SkillIcon } from './Icons';
import { SpotlightCard } from './SpotlightCard';

interface SkillsProps {
  t: TranslationDict;
  lang: Language;
}

export function Skills({ t, lang }: SkillsProps) {
  const [filter, setFilter] = useState<SkillCategory>('all');

  const filters: { id: SkillCategory; label: string }[] = [
    { id: 'all', label: t.filterAll },
    { id: 'backend', label: t.filterBackend },
    { id: 'frontend', label: t.filterFrontend },
    { id: 'infra', label: t.filterInfra },
  ];

  const visibleSkills =
    filter === 'all' ? SKILLS : SKILLS.filter((skill) => skill.category === filter);

  return (
    <section id="habilidades" className="py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1080px] px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-11 max-w-[620px] text-center"
        >
          <h2 className="text-[clamp(1.85rem,3.6vw,2.55rem)] font-extrabold leading-[1.15] tracking-[-0.03em]">
            <span>{t.skillsPrefix}</span>{' '}
            <span className="text-[var(--accent)]">{t.skillsHighlight}</span>
          </h2>
          <p className="mt-3 text-[0.96rem] text-[var(--text-secondary)]">{t.skillsSub}</p>
        </motion.div>

        {/* Animated Sliding Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          role="tablist"
          aria-label="Filtrar habilidades por categoria"
          className="mb-8 flex flex-wrap items-center justify-center gap-2"
        >
          {filters.map((item) => {
            const isActive = filter === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(item.id)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                className={`relative rounded-full border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[var(--accent)] text-[var(--accent)]'
                    : 'border-[var(--border)] bg-[var(--glass)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full bg-[var(--accent-soft)] shadow-[0_0_20px_-6px_var(--accent-glow)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Layout-Animated Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, idx) => (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, scale: 0.88, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{
                  layout: { type: 'spring', stiffness: 360, damping: 28 },
                  duration: 0.35,
                  delay: Math.min(idx * 0.03, 0.28),
                }}
                whileHover={{ y: -5 }}
              >
                <SpotlightCard
                  spotlightSize={220}
                  className="flex items-center gap-3.5 rounded-[14px] px-4.5 py-4"
                >
                  <motion.span
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.12 }}
                    transition={{ duration: 0.45 }}
                    className="relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[rgba(56,189,248,0.22)] bg-[var(--accent-soft)] text-[var(--accent)] transition-transform duration-300 group-hover:scale-110 group-hover:border-[var(--accent)]"
                    aria-hidden="true"
                  >
                    <SkillIcon id={skill.id} />
                  </motion.span>
                  <div className="relative z-10 flex min-w-0 flex-col">
                    <span className="text-[0.94rem] font-bold tracking-[-0.01em] text-[var(--text)]">
                      {skill.name}
                    </span>
                    <span className="font-mono text-[0.72rem] text-[var(--text-muted)]">
                      {skill.sub[lang]}
                    </span>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
