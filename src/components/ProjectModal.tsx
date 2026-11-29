import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Layers, X } from 'lucide-react';
import type { TranslationDict } from '../data/i18n';
import type { Language, ProjectItem } from '../types/portfolio';
import { GitHubIcon } from './Icons';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  t: TranslationDict;
  onClose: () => void;
}

export function ProjectModal({ project, lang, t, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const study = project ? project.caseStudy[lang] : null;

  return (
    <AnimatePresence>
      {project && study && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[210] flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-[680px] overflow-y-auto rounded-[22px] border border-[var(--border-accent)] bg-[var(--bg-alt)] p-6 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.8)] sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--accent)]">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t[project.typeKey]}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-2xl font-extrabold tracking-[-0.025em] text-[var(--text)]"
                >
                  {project.title}
                </h3>
              </div>

              <motion.button
                type="button"
                onClick={onClose}
                whileHover={{ rotate: 90, scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                aria-label={t.modalClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--glass)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {study.summary}
            </p>

            {/* Key Metrics Grid */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {study.metrics.map((m, idx) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05 }}
                  className="rounded-xl border border-[var(--border)] bg-[var(--glass)] p-3 text-center"
                >
                  <div className="font-mono text-base font-bold text-[var(--accent)]">
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-[0.7rem] leading-tight text-[var(--text-muted)]">
                    {m.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Architecture */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                {t.modalArchitecture}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {study.architecture}
              </p>
            </div>

            {/* Highlights */}
            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                {t.modalHighlights}
              </h4>
              <ul className="mt-2.5 flex flex-col gap-2">
                {study.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--emerald)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stack & Action */}
            <div className="mt-6 border-t border-[var(--border)] pt-5">
              <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {t.modalStack}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--border)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <motion.a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-sheen inline-flex h-10 items-center gap-2 rounded-xl bg-[var(--btn-primary-bg)] px-4 text-sm font-semibold text-[var(--btn-primary-text)] shadow-[0_10px_24px_-10px_var(--accent-glow)] hover:bg-[var(--btn-primary-hover)]"
                >
                  <GitHubIcon size={16} />
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
