import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { EXPERIENCES } from '../data/portfolio';
import type { TranslationDict } from '../data/i18n';
import type { Language } from '../types/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface ExperienceProps {
  t: TranslationDict;
  lang: Language;
}

export function Experience({ t, lang }: ExperienceProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="experiencias" className="py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1080px] px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-12 max-w-[620px] text-center"
        >
          <h2 className="text-[clamp(1.85rem,3.6vw,2.55rem)] font-extrabold leading-[1.15] tracking-[-0.03em]">
            <span className="text-[var(--accent)]">{t.expHighlight}</span>{' '}
            <span>{t.expSuffix}</span>
          </h2>
          <p className="mt-3 text-[0.96rem] text-[var(--text-secondary)]">{t.expSub}</p>
        </motion.div>

        {/* Scroll-Animated Vertical Timeline */}
        <div
          ref={timelineRef}
          className="relative mx-auto flex max-w-[920px] flex-col gap-7"
        >
          {/* Base Track Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-3 top-0 w-[2px] md:left-1/2 md:-translate-x-1/2"
            style={{
              background:
                'linear-gradient(to bottom, transparent, var(--border) 12%, var(--border) 88%, transparent)',
            }}
          />

          {/* Scroll-Linked Glowing Progress Spine */}
          <motion.div
            aria-hidden="true"
            className="absolute bottom-0 left-3 top-0 w-[2px] origin-top md:left-1/2 md:-translate-x-1/2"
            style={{
              scaleY: prefersReduced ? 1 : lineScaleY,
              background:
                'linear-gradient(to bottom, var(--accent-strong), var(--accent), var(--accent-bright))',
              boxShadow: '0 0 14px var(--accent-glow)',
            }}
          />

          {EXPERIENCES.map((exp, idx) => {
            const isLeft = exp.side === 'left';
            return (
              <div
                key={exp.id}
                className={`relative w-full pl-10 md:w-1/2 ${
                  isLeft
                    ? 'md:self-start md:pl-0 md:pr-9'
                    : 'md:self-end md:pl-9 md:pr-0'
                }`}
              >
                {/* Pulsing Timeline Node */}
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 20, delay: 0.12 }}
                  className={`absolute left-[6px] top-[26px] z-10 h-3.5 w-3.5 rounded-full border-[3px] border-[var(--bg)] bg-[var(--accent)] shadow-[0_0_0_4px_var(--accent-soft),0_0_16px_var(--accent-glow)] ${
                    isLeft ? 'md:left-auto md:-right-[7px]' : 'md:-left-[7px]'
                  }`}
                />

                {/* Animated Timeline Card */}
                <motion.div
                  initial={{
                    opacity: 0,
                    x: prefersReduced ? 0 : isLeft ? -28 : 28,
                    y: 16,
                  }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.58,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                >
                  <SpotlightCard spotlightSize={280} className="rounded-[14px] p-6">
                    <div className="relative z-10">
                      <span className="mb-2.5 inline-block rounded-full bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[0.72rem] font-semibold text-[var(--accent)]">
                        {t[exp.dateKey]}
                      </span>

                      <h3 className="text-[1.18rem] font-bold tracking-[-0.02em] text-[var(--text)]">
                        {t[exp.roleKey]}
                      </h3>

                      <p className="mt-0.5 text-[0.86rem] font-medium text-[var(--accent)]">
                        {t[exp.orgKey]}
                      </p>

                      <p className="mt-2.5 text-[0.89rem] leading-[1.62] text-[var(--text-secondary)]">
                        {t[exp.descKey]}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {exp.tags[lang].map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[var(--border)] px-2.5 py-1 font-mono text-[0.7rem] text-[var(--text-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
