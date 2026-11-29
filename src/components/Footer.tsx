import { motion } from 'framer-motion';
import type { TranslationDict } from '../data/i18n';

interface FooterProps {
  t: TranslationDict;
}

export function Footer({ t }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[var(--border)] py-6">
      <div className="mx-auto flex w-full max-w-[1080px] flex-wrap items-center justify-center gap-3 px-4 text-center text-[0.82rem] text-[var(--text-muted)] sm:justify-between sm:px-6 sm:text-left">
        <p>
          © {year} Deivisson Rocha. {t.footerNote}
        </p>
        <motion.a
          href="#inicio"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="font-mono text-xs font-medium text-[var(--accent)] hover:underline"
        >
          {t.backTop}
        </motion.a>
      </div>
    </footer>
  );
}
