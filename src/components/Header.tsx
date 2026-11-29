import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Command, Moon, Sun } from 'lucide-react';
import { NAV_SECTIONS } from '../data/portfolio';
import type { TranslationDict } from '../data/i18n';
import type { Language, SectionId, Theme } from '../types/portfolio';

interface HeaderProps {
  activeSection: SectionId;
  lang: Language;
  theme: Theme;
  t: TranslationDict;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
}

export function Header({
  activeSection,
  lang,
  theme,
  t,
  onToggleLang,
  onToggleTheme,
  onOpenCommand,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-[100] border-b border-[var(--border)] backdrop-blur-xl transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'var(--header-bg-scrolled)' : 'var(--header-bg)',
        boxShadow: scrolled ? '0 10px 30px -18px rgba(0, 0, 0, 0.45)' : 'none',
      }}
    >
      {/* Scroll Progress Glow Bar */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left"
        style={{
          scaleX,
          background: 'linear-gradient(90deg, var(--accent-strong), var(--accent), var(--accent-bright))',
          boxShadow: '0 0 12px var(--accent-glow)',
        }}
      />

      <div className="mx-auto flex h-[70px] w-full max-w-[1080px] items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo */}
        <motion.a
          href="#inicio"
          aria-label="Deivisson Rocha — Início"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="font-mono text-[0.96rem] font-semibold tracking-tight whitespace-nowrap"
        >
          <span className="text-[var(--text-muted)]">&lt;</span>
          Deivisson
          <span className="text-[var(--accent)]">.dev</span>
          <span className="text-[var(--text-muted)]">/&gt;</span>
        </motion.a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegação principal">
          {NAV_SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`relative py-1.5 text-[0.9rem] font-medium transition-colors duration-200 ${
                  isActive ? 'text-[var(--text)]' : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                }`}
              >
                {t[sec.key]}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent-glow)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            onClick={onOpenCommand}
            whileHover={{ y: -1, scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Abrir paleta de comandos (Ctrl+K)"
            title="Ctrl + K"
            className="hidden h-[34px] items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--glass)] px-3 font-mono text-[0.72rem] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent)] sm:inline-flex cursor-pointer"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span>K</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={onToggleLang}
            whileHover={{ y: -1, scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Alternar idioma"
            className="inline-flex h-[34px] items-center justify-center rounded-full border border-[var(--border)] bg-[var(--glass)] px-3 font-mono text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={lang}
                initial={{ y: -8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 8, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                {lang.toUpperCase()}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            onClick={onToggleTheme}
            whileHover={{ y: -1, scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Alternar tema"
            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[var(--border)] bg-[var(--glass)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="inline-flex"
                >
                  <Sun className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, scale: 0.5, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: -90, scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="inline-flex"
                >
                  <Moon className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Mobile Hamburger Button */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[var(--border)] bg-[var(--glass)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent)] md:hidden cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <motion.line
                x1="4"
                x2="20"
                animate={menuOpen ? { y1: 12, y2: 12, rotate: 45 } : { y1: 7, y2: 7, rotate: 0 }}
                style={{ originX: '12px', originY: '12px' }}
                transition={{ duration: 0.22 }}
              />
              <motion.line
                x1="4"
                y1="12"
                x2="20"
                y2="12"
                animate={{ opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0 : 1 }}
                transition={{ duration: 0.16 }}
              />
              <motion.line
                x1="4"
                x2="20"
                animate={menuOpen ? { y1: 12, y2: 12, rotate: -45 } : { y1: 17, y2: 17, rotate: 0 }}
                style={{ originX: '12px', originY: '12px' }}
                transition={{ duration: 0.22 }}
              />
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Navegação mobile"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-[76px] z-50 flex flex-col gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-alt)] p-4 shadow-[var(--shadow)] backdrop-blur-xl md:hidden"
          >
            {NAV_SECTIONS.map((sec, i) => {
              const isActive = activeSection === sec.id;
              return (
                <motion.a
                  key={sec.id}
                  href={`#${sec.id}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.2 }}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--accent-soft)]/50 hover:text-[var(--text)]'
                  }`}
                >
                  {t[sec.key]}
                </motion.a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
