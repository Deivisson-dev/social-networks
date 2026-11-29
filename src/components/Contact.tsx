import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { EMAIL } from '../data/portfolio';
import type { TranslationDict } from '../data/i18n';
import { useLocalClock } from '../hooks/useLocalClock';
import { MagneticButton } from './MagneticButton';
import { SpotlightCard } from './SpotlightCard';

interface ContactProps {
  t: TranslationDict;
  repos: number;
  onCopyEmail: () => void;
}

function AnimatedCounter({ value }: { value: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    if (!inView) return;

    const start = performance.now();
    const duration = 900;
    let raf = 0;

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        raf = window.requestAnimationFrame(step);
      }
    };

    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [inView, value, prefersReduced]);

  return (
    <strong ref={ref} className="text-[var(--text)] tabular-nums">
      {display}
    </strong>
  );
}

export function Contact({ t, repos, onCopyEmail }: ContactProps) {
  const prefersReduced = useReducedMotion();
  const clock = useLocalClock();
  const [copiedLocal, setCopiedLocal] = useState(false);

  function handleCopy() {
    onCopyEmail();
    setCopiedLocal(true);
    window.setTimeout(() => setCopiedLocal(false), 1800);
  }

  return (
    <section id="contato" className="pb-16 pt-20 sm:pt-24">
      <div className="mx-auto w-full max-w-[1080px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <SpotlightCard
            spotlightSize={480}
            className="rounded-[22px] px-5 py-11 text-center sm:px-8 sm:py-14"
          >
            {/* Breathing Top Aura Glow */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReduced
                  ? undefined
                  : { opacity: [0.65, 1, 0.65], scale: [1, 1.08, 1] }
              }
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 0%, var(--accent-soft), transparent 65%)',
              }}
            />

            <div className="relative z-10">
              <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
                {t.contactKicker}
              </span>

              <h2 className="mt-2.5 text-[clamp(1.6rem,3vw,2.25rem)] font-extrabold tracking-[-0.03em] text-[var(--text)]">
                {t.contactTitle}
              </h2>

              <p className="mx-auto mt-3 max-w-[50ch] text-[0.96rem] text-[var(--text-secondary)]">
                {t.contactDesc}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <MagneticButton>
                  <motion.a
                    href={`mailto:${EMAIL}`}
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    className="btn-sheen group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[var(--btn-primary-bg)] px-5.5 text-sm font-semibold text-[var(--btn-primary-text)] shadow-[0_12px_28px_-10px_var(--accent-glow)] transition-colors hover:bg-[var(--btn-primary-hover)]"
                  >
                    <span>{t.contactSend}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </motion.a>
                </MagneticButton>

                <MagneticButton>
                  <motion.button
                    type="button"
                    onClick={handleCopy}
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    className="glass-panel inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4.5 text-sm font-semibold text-[var(--text)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copiedLocal ? (
                        <motion.span
                          key="ok"
                          initial={{ scale: 0.7, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.7, opacity: 0 }}
                          className="inline-flex items-center gap-2 text-[var(--emerald)]"
                        >
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>{t.heroCopied}</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="addr"
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.9, opacity: 0 }}
                          className="inline-flex items-center gap-2"
                        >
                          <Copy className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                          <span className="break-all sm:break-normal">{EMAIL}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </MagneticButton>
              </div>

              <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-2.5 font-mono text-xs text-[var(--text-muted)]">
                <span>
                  Arapiraca, AL · <strong className="text-[var(--text)] tabular-nums">{clock}</strong> BRT
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <AnimatedCounter value={repos} /> <span>{t.publicRepos}</span>
                </span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
