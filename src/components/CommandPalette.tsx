import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Code2,
  Compass,
  Copy,
  ExternalLink,
  FolderGit2,
  Home,
  Languages,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
} from 'lucide-react';
import { NAV_SECTIONS, SOCIAL_LINKS } from '../data/portfolio';
import type { TranslationDict } from '../data/i18n';
import type { Theme } from '../types/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  t: TranslationDict;
  theme: Theme;
  onToggleTheme: () => void;
  onToggleLang: () => void;
  onCopyEmail: () => void;
}

interface CommandItem {
  id: string;
  group: 'nav' | 'actions' | 'social';
  label: string;
  hint?: string;
  icon: typeof Home;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  t,
  theme,
  onToggleTheme,
  onToggleLang,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const navIcons = {
      inicio: Home,
      habilidades: Sparkles,
      projetos: FolderGit2,
      experiencias: Briefcase,
      contato: Mail,
    };

    const navItems: CommandItem[] = NAV_SECTIONS.map((sec) => ({
      id: `nav-${sec.id}`,
      group: 'nav',
      label: t[sec.key],
      hint: `#${sec.id}`,
      icon: navIcons[sec.id] ?? Compass,
      run: () => {
        const target = document.getElementById(sec.id);
        target?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'act-theme',
        group: 'actions',
        label: t.cmdToggleTheme,
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-lang',
        group: 'actions',
        label: t.cmdToggleLang,
        icon: Languages,
        run: () => {
          onToggleLang();
          onClose();
        },
      },
      {
        id: 'act-email',
        group: 'actions',
        label: t.cmdCopyEmail,
        icon: Copy,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
    ];

    const socialItems: CommandItem[] = SOCIAL_LINKS.filter((s) => s.external).map((link) => ({
      id: `social-${link.id}`,
      group: 'social',
      label: link.label,
      hint: link.href.replace(/^https?:\/\/(www\.)?/, ''),
      icon: link.id === 'github' ? Code2 : ExternalLink,
      run: () => {
        window.open(link.href, '_blank', 'noopener,noreferrer');
        onClose();
      },
    }));

    return [...navItems, ...actionItems, ...socialItems];
  }, [t, theme, onToggleTheme, onToggleLang, onCopyEmail, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q)),
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, filtered, selectedIndex, onClose]);

  const groupLabels: Record<CommandItem['group'], string> = {
    nav: t.cmdGroupNav,
    actions: t.cmdGroupActions,
    social: t.cmdGroupSocial,
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[220] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[540px] overflow-hidden rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-alt)] shadow-[0_24px_64px_-16px_rgba(0,0,0,0.75)]"
          >
            {/* Search Bar */}
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.cmdPlaceholder}
                className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <kbd className="rounded-md border border-[var(--border)] bg-[var(--glass)] px-1.5 py-0.5 font-mono text-[0.68rem] text-[var(--text-muted)]">
                ESC
              </kbd>
            </div>

            {/* Results List */}
            <div className="max-h-[340px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-[var(--text-muted)]">{t.cmdEmpty}</p>
              ) : (
                (['nav', 'actions', 'social'] as const).map((group) => {
                  const groupItems = filtered.filter((item) => item.group === group);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <div className="px-3 py-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        {groupLabels[group]}
                      </div>
                      {groupItems.map((item) => {
                        const globalIdx = filtered.indexOf(item);
                        const isSelected = globalIdx === selectedIndex;
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setSelectedIndex(globalIdx)}
                            onClick={item.run}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                                : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 font-medium">
                              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>{item.label}</span>
                            </span>
                            {item.hint && (
                              <span className="truncate font-mono text-[0.7rem] text-[var(--text-muted)]">
                                {item.hint}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hint */}
            <div className="border-t border-[var(--border)] bg-[var(--glass)] px-4 py-2 font-mono text-[0.68rem] text-[var(--text-muted)]">
              {t.cmdHint}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
