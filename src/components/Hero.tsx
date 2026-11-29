import { useRef, useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, Check, Mail } from 'lucide-react';
import { EMAIL, SOCIAL_LINKS } from '../data/portfolio';
import type { TranslationDict } from '../data/i18n';
import { useTypewriter } from '../hooks/useTypewriter';
import { SocialIcon } from './Icons';
import { MagneticButton } from './MagneticButton';

interface HeroProps {
  t: TranslationDict;
  onCopyEmail: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero({ t, onCopyEmail }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const typingText = useTypewriter(t.roles);
  const [copiedLocal, setCopiedLocal] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const avatarStageRef = useRef<HTMLDivElement>(null);

  // Subtle scroll parallax for the portrait
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const visualOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);

  // Interactive 3D tilt for the hero portrait
  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const tiltX = useSpring(tiltXRaw, { stiffness: 180, damping: 18 });
  const tiltY = useSpring(tiltYRaw, { stiffness: 180, damping: 18 });

  function handlePortraitMove(e: MouseEvent<HTMLDivElement>) {
    if (prefersReduced || !avatarStageRef.current) return;
    const rect = avatarStageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltXRaw.set(-py * 16);
    tiltYRaw.set(px * 16);
  }

  function handlePortraitLeave() {
    tiltXRaw.set(0);
    tiltYRaw.set(0);
  }

  function handleCopy() {
    onCopyEmail();
    setCopiedLocal(true);
    window.setTimeout(() => setCopiedLocal(false), 1800);
  }

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative flex min-h-[min(100dvh,860px)] items-center pt-28 pb-16 sm:pt-32"
    >
      <div className="mx-auto grid w-full max-w-[1080px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.85fr] lg:gap-14">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          {/* Status Badge */}
          <motion.div variants={itemVariants} className="mb-5 inline-flex">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--accent)] shadow-[0_0_24px_-8px_var(--accent-glow)]">
              <span className="radar-dot" aria-hidden="true" />
              <span>{t.heroBadge}</span>
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-[clamp(2.25rem,4.8vw,3.65rem)] font-extrabold leading-[1.1] tracking-[-0.035em]"
          >
            <span>{t.heroGreeting}</span>{' '}
            <span className="accent-shimmer inline-block">Deivisson Rocha</span>
          </motion.h1>

          {/* Typewriter Role */}
          <motion.p
            variants={itemVariants}
            aria-live="off"
            className="mt-3.5 min-h-[2.2rem] text-[clamp(1.15rem,2.2vw,1.55rem)] font-bold text-[var(--text)]"
          >
            <span>{t.heroPrefix}</span>{' '}
            <span className="text-[var(--accent)]">{typingText}</span>
            <span className="animate-blink ml-0.5 font-normal text-[var(--accent)]" aria-hidden="true">
              |
            </span>
          </motion.p>

          {/* Bio */}
          <motion.p
            variants={itemVariants}
            className="mx-auto mt-4 max-w-[54ch] text-base leading-[1.72] text-[var(--text-secondary)] lg:mx-0"
          >
            {t.heroBio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <MagneticButton>
              <motion.a
                href="#projetos"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="btn-sheen group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[var(--btn-primary-bg)] px-5.5 text-sm font-semibold text-[var(--btn-primary-text)] shadow-[0_12px_28px_-10px_var(--accent-glow)] transition-colors hover:bg-[var(--btn-primary-hover)]"
              >
                <span>{t.heroCtaProjects}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
              </motion.a>
            </MagneticButton>

            <MagneticButton>
              <motion.button
                type="button"
                onClick={handleCopy}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                data-email={EMAIL}
                className="glass-panel inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold text-[var(--text)] hover:text-[var(--accent)] cursor-pointer"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copiedLocal ? (
                    <motion.span
                      key="copied"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                      className="inline-flex items-center gap-2 text-[var(--emerald)]"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>{t.heroCopied}</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ scale: 0.85, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.85, opacity: 0 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{t.heroCtaEmail}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </MagneticButton>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="mt-7 flex items-center justify-center gap-3 lg:justify-start"
            aria-label="Redes sociais"
          >
            {SOCIAL_LINKS.map((link, idx) => (
              <MagneticButton key={link.id} strength={0.32}>
                <motion.a
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  aria-label={link.label}
                  title={link.title}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.52 + idx * 0.06, type: 'spring', stiffness: 360, damping: 20 }}
                  whileHover={{ y: -4, scale: 1.12, rotate: idx % 2 === 0 ? -6 : 6 }}
                  whileTap={{ scale: 0.92 }}
                  className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[var(--border)] bg-[var(--glass)] text-[var(--accent)] transition-colors duration-200 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#041018] hover:shadow-[0_0_26px_-4px_var(--accent-glow)]"
                >
                  <SocialIcon id={link.id} />
                </motion.a>
              </MagneticButton>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Portrait Visual */}
        <motion.div
          style={prefersReduced ? undefined : { y: visualY, opacity: visualOpacity }}
          initial={{ opacity: 0, scale: 0.84, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="order-first flex flex-col items-center justify-center lg:order-none"
        >
          <motion.div
            ref={avatarStageRef}
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            animate={prefersReduced ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            style={
              prefersReduced
                ? undefined
                : { rotateX: tiltX, rotateY: tiltY, transformPerspective: 900, transformStyle: 'preserve-3d' }
            }
            className="relative flex flex-col items-center"
          >
            {/* Glowing Orbiting Halo */}
            <div className="avatar-halo-ring">
              <img
                src="/assets/avatar.jpg"
                alt="Foto de perfil de Deivisson Rocha"
                width={310}
                height={310}
                loading="eager"
                decoding="async"
                className="relative z-[1] h-[220px] w-[220px] rounded-full border-4 border-[var(--bg)] object-cover sm:h-[260px] sm:w-[260px] lg:h-[300px] lg:w-[300px]"
              />
            </div>

            {/* Floating Stack Chip */}
            <motion.div
              animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
              style={prefersReduced ? undefined : { translateZ: 28 }}
              className="relative z-[2] -mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--bg-alt)] px-4 py-2 font-mono text-xs font-medium text-[var(--text)] shadow-[var(--shadow-glow)]"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]" aria-hidden="true" />
              <span>Laravel · Vue · React · TS · Docker</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Scroll Hint */}
      <motion.a
        href="#habilidades"
        aria-label="Rolar para Habilidades"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 hidden h-11 w-6 -translate-x-1/2 justify-center md:flex"
      >
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 10, 0], opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="h-7 w-0.5 rounded-full"
          style={{ background: 'linear-gradient(to bottom, var(--accent), transparent)' }}
          aria-hidden="true"
        />
      </motion.a>
    </section>
  );
}
