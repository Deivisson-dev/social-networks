import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BarChart3, Code2, Database, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import type { TranslationDict } from '../data/i18n';
import type { Language, ProjectItem } from '../types/portfolio';
import { GitHubIcon } from './Icons';
import { ProjectModal } from './ProjectModal';
import { SpotlightCard } from './SpotlightCard';

interface ProjectsProps {
  t: TranslationDict;
  lang: Language;
}

function ProjectEyebrowIcon({ id }: { id: ProjectItem['id'] }) {
  if (id === 'datalake') return <Database className="h-4 w-4" aria-hidden="true" />;
  if (id === 'tresbancos') return <BarChart3 className="h-4 w-4" aria-hidden="true" />;
  return <Code2 className="h-4 w-4" aria-hidden="true" />;
}

/* 1. Interactive & Bilingual Medallion Architecture Terminal */
function MedallionTerminal({ lang }: { lang: Language }) {
  const prefersReduced = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || paused) return;
    const id = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % 3);
    }, 1800);
    return () => window.clearInterval(id);
  }, [prefersReduced, paused]);

  const stages = [
    {
      label: 'BRONZE',
      sub: lang === 'pt' ? 'CSV + API IBGE · Parquet' : 'CSV + IBGE API · Parquet',
      status:
        lang === 'pt'
          ? 'Ingestão bruta particionada em S3 (MinIO)'
          : 'Raw partitioned ingestion into S3 (MinIO)',
      border: 'rgba(217, 119, 6, 0.5)',
      bg: 'rgba(217, 119, 6, 0.1)',
      glow: '0 0 24px -4px rgba(251, 191, 36, 0.45)',
      color: '#fbbf24',
    },
    {
      label: lang === 'pt' ? 'PRATA' : 'SILVER',
      sub: lang === 'pt' ? '100% match · 5.571 mun.' : '100% match · 5,571 cities',
      status:
        lang === 'pt'
          ? 'Limpeza, tipagem e junção com códigos IBGE'
          : 'Cleaning, typing & IBGE municipality join',
      border: 'rgba(148, 163, 184, 0.5)',
      bg: 'rgba(148, 163, 184, 0.11)',
      glow: '0 0 24px -4px rgba(226, 232, 240, 0.38)',
      color: '#e2e8f0',
    },
    {
      label: lang === 'pt' ? 'OURO' : 'GOLD',
      sub: 'Star Schema · Superset',
      status:
        lang === 'pt'
          ? 'Fato & dimensões prontas no Trino SQL'
          : 'Fact & dimension tables ready in Trino SQL',
      border: 'rgba(56, 189, 248, 0.55)',
      bg: 'rgba(56, 189, 248, 0.14)',
      glow: '0 0 26px -4px rgba(56, 189, 248, 0.5)',
      color: '#38bdf8',
    },
  ];

  const currentStage = stages[activeStage];

  return (
    <div
      className="flex w-full flex-col"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-center gap-1.5 border-b border-slate-400/15 bg-white/[0.025] px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
        <span className="ml-2 truncate font-mono text-[0.72rem] text-slate-400">
          dag: emendas_medalhao · MinIO + Trino
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-3 p-4.5 font-mono text-[0.78rem] text-slate-200">
        <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5">
          {stages.map((stage, idx) => {
            const isCurrent = !prefersReduced && activeStage === idx;
            return (
              <div key={stage.label} className="contents">
                <motion.button
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  onMouseEnter={() => setActiveStage(idx)}
                  animate={{
                    scale: isCurrent ? 1.05 : 1,
                    boxShadow: isCurrent ? stage.glow : '0 0 0px transparent',
                  }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  style={{ borderColor: stage.border, backgroundColor: stage.bg }}
                  className="flex flex-col gap-1 rounded-[10px] border px-2 py-2.5 text-center cursor-pointer"
                >
                  <span
                    className="text-[0.68rem] font-bold tracking-[0.06em]"
                    style={{ color: stage.color }}
                  >
                    {stage.label}
                  </span>
                  <span className="text-[0.6rem] leading-[1.3] text-slate-400">{stage.sub}</span>
                </motion.button>

                {idx < 2 && (
                  <motion.span
                    animate={
                      !prefersReduced && activeStage === idx
                        ? { x: [0, 3, 0], color: '#38bdf8', opacity: [0.6, 1, 0.6] }
                        : { x: 0, color: '#64748b', opacity: 0.65 }
                    }
                    transition={{ duration: 0.9, repeat: activeStage === idx ? Infinity : 0 }}
                    className="text-sm font-bold"
                  >
                    →
                  </motion.span>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5 rounded-lg border border-sky-400/18 bg-sky-400/[0.07] px-2.5 py-2 text-[0.72rem] text-slate-300">
          <span className="text-[0.66rem] font-bold" style={{ color: currentStage.color }}>
            {currentStage.label}
          </span>
          <span className="truncate">{currentStage.status}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {['Airflow DAG', 'Parquet Snappy', lang === 'pt' ? '6 containers' : '6 containers'].map(
            (badge) => (
              <span
                key={badge}
                className="rounded-full border border-green-500/25 bg-green-500/12 px-2.5 py-0.5 text-[0.68rem] text-green-400"
              >
                {badge}
              </span>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

/* 2. Interactive Scale-Switching Benchmark Terminal */
function BenchmarkTerminal({ lang }: { lang: Language }) {
  const [scale, setScale] = useState<'15k' | '1.5m'>('1.5m');

  const datasets = {
    '1.5m': {
      title: lang === 'pt' ? 'AN1 · 1.544.200 linhas' : 'AN1 · 1,544,200 rows',
      rows: [
        { name: 'PostgreSQL 3FN', pct: 14, val: '144 ms', color: '#38bdf8' },
        { name: 'MongoDB emb.', pct: 38, val: lang === 'pt' ? '1.527 ms' : '1,527 ms', color: '#4ade80' },
        { name: 'Cassandra scan', pct: 68, val: lang === 'pt' ? '9.231 ms' : '9,231 ms', color: '#a78bfa' },
        { name: 'MongoDB $lookup', pct: 100, val: lang === 'pt' ? '61.313 ms' : '61,313 ms', color: '#fb7185' },
      ],
      badge1: lang === 'pt' ? '40× via modelagem' : '40× via modeling',
    },
    '15k': {
      title: lang === 'pt' ? 'AN1 · 15.000 linhas' : 'AN1 · 15,000 rows',
      rows: [
        { name: 'PostgreSQL 3FN', pct: 10, val: '8 ms', color: '#38bdf8' },
        { name: 'MongoDB emb.', pct: 22, val: '19 ms', color: '#4ade80' },
        { name: 'Cassandra scan', pct: 46, val: '94 ms', color: '#a78bfa' },
        { name: 'MongoDB $lookup', pct: 78, val: '312 ms', color: '#fb7185' },
      ],
      badge1: lang === 'pt' ? '39× já em 15k' : '39× even at 15K',
    },
  };

  const active = datasets[scale];

  return (
    <div className="flex w-full flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-slate-400/15 bg-white/[0.025] px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-red-500" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-500" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-green-500" />
          <span className="ml-2 truncate font-mono text-[0.7rem] text-slate-400">
            {active.title}
          </span>
        </div>

        {/* Interactive Scale Switcher */}
        <div
          className="inline-flex shrink-0 rounded-full border border-slate-600/40 bg-slate-900/70 p-0.5 font-mono text-[0.64rem]"
          role="group"
          aria-label="Scale switcher"
        >
          {(['15k', '1.5m'] as const).map((key) => {
            const selected = scale === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setScale(key)}
                className={`rounded-full px-2 py-0.5 transition-colors cursor-pointer ${
                  selected
                    ? 'bg-sky-400/20 font-semibold text-sky-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {key === '15k' ? '15K' : '1.54M'}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-3 p-4.5 font-mono text-[0.78rem] text-slate-200">
        <div className="flex flex-col gap-2.5">
          {active.rows.map((row, idx) => (
            <div
              key={row.name}
              className="grid grid-cols-[112px_1fr_68px] items-center gap-2.5 text-[0.68rem]"
            >
              <span className="whitespace-nowrap text-slate-300">{row.name}</span>
              <div className="h-2 overflow-hidden rounded-full bg-slate-400/15">
                <motion.div
                  initial={{ width: '0%' }}
                  whileInView={{ width: `${row.pct}%` }}
                  animate={{ width: `${row.pct}%` }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.72,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ backgroundColor: row.color }}
                  className="bench-shimmer h-full rounded-full"
                />
              </div>
              <span className="text-right text-slate-400 tabular-nums">{row.val}</span>
            </div>
          ))}
        </div>

        <div className="mt-1 flex flex-wrap gap-2">
          {[active.badge1, '58k writes/s'].map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-green-500/25 bg-green-500/12 px-2.5 py-0.5 text-[0.68rem] text-green-400"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 3. Bilingual Animated Classical CV Terminal */
function PdiTerminal({ lang }: { lang: Language }) {
  const steps =
    lang === 'pt'
      ? [
          { tag: '01', text: 'Segmentação HSV + Otsu & Morfologia' },
          { tag: '02', text: 'Extração: Cor · GLCM · LBP · Forma' },
          { tag: '03', text: 'Classificador: SVM / RandomForest' },
        ]
      : [
          { tag: '01', text: 'HSV Segmentation + Otsu & Morphology' },
          { tag: '02', text: 'Features: Color · GLCM · LBP · Shape' },
          { tag: '03', text: 'Classifier: SVM / RandomForest' },
        ];

  return (
    <div className="flex w-full flex-col">
      <div className="flex items-center gap-1.5 border-b border-slate-400/15 bg-white/[0.025] px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
        <span className="ml-2 font-mono text-[0.72rem] text-slate-400">
          plant-disease-pdi / main.py
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-2.5 p-4.5 font-mono text-[0.76rem] text-slate-200">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.35 }}
        >
          <span className="mr-1.5 text-sky-400">$</span>
          <span>python main.py --dataset PlantVillage</span>
          <span className="animate-blink ml-1 inline-block h-3.5 w-1.5 align-middle bg-sky-400" />
        </motion.div>

        {steps.map((step, idx) => (
          <motion.div
            key={step.tag}
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.42,
              delay: 0.18 + idx * 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex items-center gap-2.5 rounded-lg border border-sky-400/18 bg-sky-400/[0.07] px-2.5 py-1.5 text-slate-300"
          >
            <span className="text-[0.68rem] font-bold text-sky-400">{step.tag}</span>
            <span>{step.text}</span>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4, delay: 0.68 }}
          className="mt-0.5 flex flex-wrap gap-2"
        >
          {[lang === 'pt' ? '38 classes' : '38 classes', 'Classical CV', 'Explainable'].map(
            (badge) => (
              <span
                key={badge}
                className="rounded-full border border-green-500/25 bg-green-500/12 px-2.5 py-0.5 text-[0.68rem] text-green-400"
              >
                {badge}
              </span>
            ),
          )}
        </motion.div>
      </div>
    </div>
  );
}

export function Projects({ t, lang }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projetos" className="py-20 sm:py-24">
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
            <span>{t.projectsPrefix}</span>{' '}
            <span className="text-[var(--accent)]">{t.projectsHighlight}</span>
          </h2>
          <p className="mt-3 text-[0.96rem] text-[var(--text-secondary)]">{t.projectsSub}</p>
        </motion.div>

        {/* Projects Stack */}
        <div className="flex flex-col gap-7">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.62,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5 }}
            >
              <SpotlightCard
                tilt
                spotlightSize={420}
                className="grid grid-cols-1 items-center gap-7 rounded-[22px] p-5 sm:p-7 lg:grid-cols-[1.05fr_0.95fr]"
              >
                {/* Project Info */}
                <div className="relative z-10">
                  <div className="mb-2.5 inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--accent)]">
                    <ProjectEyebrowIcon id={project.id} />
                    <span>{t[project.typeKey]}</span>
                  </div>

                  <h3 className="text-[1.45rem] font-extrabold tracking-[-0.02em] text-[var(--text)]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-[0.93rem] leading-[1.65] text-[var(--text-secondary)]">
                    {t[project.descKey]}
                  </p>

                  <div className="mt-4.5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        whileHover={{ y: -2, scale: 1.04 }}
                        className="rounded-full border border-[var(--border)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[0.73rem] font-medium text-[var(--accent)] transition-colors hover:border-[var(--border-accent)]"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  <div className="mt-5.5 flex flex-wrap items-center gap-2.5">
                    <motion.a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2, scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[var(--border)] bg-slate-400/[0.07] px-4 text-[0.85rem] font-semibold text-[var(--text)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent)]"
                    >
                      <GitHubIcon size={16} />
                      <span>{t.btnCode}</span>
                    </motion.a>

                    <motion.button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      whileHover={{ y: -2, scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[var(--border-accent)] bg-[var(--accent-soft)] px-4 text-[0.85rem] font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[#041018] cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.btnDetails}</span>
                    </motion.button>
                  </div>
                </div>

                {/* Interactive Animated Terminal Preview */}
                <div
                  className="relative z-10 order-first flex aspect-[16/10] items-stretch overflow-hidden rounded-[14px] border border-[var(--border)] lg:order-none"
                  style={{ background: 'linear-gradient(145deg, #0b1220, #070b14)' }}
                >
                  {project.id === 'datalake' && <MedallionTerminal lang={lang} />}
                  {project.id === 'tresbancos' && <BenchmarkTerminal lang={lang} />}
                  {project.id === 'pdi' && <PdiTerminal lang={lang} />}
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.45 }}
          className="mt-9 text-center"
        >
          <motion.a
            href="https://github.com/Deivisson-dev?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-4.5 py-2.5 font-mono text-[0.86rem] font-semibold text-[var(--accent)] transition-colors hover:bg-[rgba(56,189,248,0.18)]"
          >
            <span>{t.moreProjects}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </motion.a>
        </motion.div>
      </div>

      {/* Case-Study Details Modal */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        t={t}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
