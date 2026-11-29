import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Briefcase, Database, GitBranch, Layers } from 'lucide-react';
import type { TranslationDict } from '../data/i18n';
import type { Language } from '../types/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface HighlightsProps {
  t: TranslationDict;
  lang: Language;
  repos: number;
}

interface MetricCounterProps {
  target: number;
  suffix?: string;
  decimals?: number;
  lang: Language;
}

function MetricCounter({ target, suffix = '', decimals = 0, lang }: MetricCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [val, setVal] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (prefersReduced) {
      setVal(target);
      return;
    }
    if (!inView) return;

    const start = performance.now();
    const duration = 1050;
    let raf = 0;

    const step = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(eased * target);
      if (p < 1) {
        raf = window.requestAnimationFrame(step);
      } else {
        setVal(target);
      }
    };

    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [inView, target, prefersReduced]);

  const formatted = new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(decimals === 0 ? Math.round(val) : val);

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export function Highlights({ t, lang, repos }: HighlightsProps) {
  const items = [
    {
      id: 'prod',
      icon: Briefcase,
      target: 2,
      suffix: lang === 'pt' ? '+ anos' : '+ yrs',
      decimals: 0,
      label: t.statProductionLabel,
      sub: t.statProductionSub,
    },
    {
      id: 'bench',
      icon: Database,
      target: 1.54,
      suffix: 'M',
      decimals: 2,
      label: t.statBenchLabel,
      sub: t.statBenchSub,
    },
    {
      id: 'lake',
      icon: Layers,
      target: 5571,
      suffix: '',
      decimals: 0,
      label: t.statLakeLabel,
      sub: t.statLakeSub,
    },
    {
      id: 'repos',
      icon: GitBranch,
      target: repos,
      suffix: '+',
      decimals: 0,
      label: t.statReposLabel,
      sub: t.statReposSub,
    },
  ];

  return (
    <section aria-label="Destaques" className="pb-6 pt-2">
      <div className="mx-auto w-full max-w-[1080px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
              >
                <SpotlightCard
                  spotlightSize={240}
                  className="flex flex-col gap-1.5 rounded-[16px] p-5"
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="text-[1.75rem] font-extrabold leading-none tracking-[-0.03em] text-[var(--accent)]">
                      <MetricCounter
                        target={item.target}
                        suffix={item.suffix}
                        decimals={item.decimals}
                        lang={lang}
                      />
                    </span>
                    <span
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(56,189,248,0.2)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <span className="relative z-10 mt-1 text-sm font-bold text-[var(--text)]">
                    {item.label}
                  </span>
                  <span className="relative z-10 font-mono text-[0.71rem] text-[var(--text-muted)]">
                    {item.sub}
                  </span>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
