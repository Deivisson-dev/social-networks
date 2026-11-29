import { useCallback, useEffect, useRef, useState } from 'react';
import { LazyMotion, MotionConfig, domMax } from 'framer-motion';
import { I18N } from './data/i18n';
import { EMAIL, NAV_SECTIONS } from './data/portfolio';
import { useGitHubRepos } from './hooks/useGitHubRepos';
import { useLanguage } from './hooks/useLanguage';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';
import { AmbientBackground } from './components/AmbientBackground';
import { CommandPalette } from './components/CommandPalette';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';

const SECTION_IDS = NAV_SECTIONS.map((s) => s.id);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { lang, t, toggleLang } = useLanguage();
  const activeSection = useScrollSpy(SECTION_IDS);
  const repos = useGitHubRepos(22);

  const [cmdOpen, setCmdOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current !== null) {
      window.clearTimeout(toastTimer.current);
    }
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2300);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    const next = toggleTheme();
    showToast(next === 'light' ? t.toastLight : t.toastDark);
  }, [toggleTheme, showToast, t]);

  const handleToggleLang = useCallback(() => {
    const next = toggleLang();
    showToast(I18N[next].toastLang);
  }, [toggleLang, showToast]);

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const ta = document.createElement('textarea');
        ta.value = EMAIL;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(t.toastCopied);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }, [showToast, t.toastCopied]);

  return (
    <LazyMotion features={domMax}>
      <MotionConfig reducedMotion="user">
        <AmbientBackground theme={theme} />

        <Header
          activeSection={activeSection}
          lang={lang}
          theme={theme}
          t={t}
          onToggleLang={handleToggleLang}
          onToggleTheme={handleToggleTheme}
          onOpenCommand={() => setCmdOpen(true)}
        />

        <main className="relative z-10">
          <Hero t={t} onCopyEmail={handleCopyEmail} />
          <Highlights t={t} lang={lang} repos={repos} />
          <Skills t={t} lang={lang} />
          <Projects t={t} lang={lang} />
          <Experience t={t} lang={lang} />
          <Contact t={t} repos={repos} onCopyEmail={handleCopyEmail} />
        </main>

        <Footer t={t} />
        <Toast message={toastMsg} />

        <CommandPalette
          open={cmdOpen}
          onClose={() => setCmdOpen(false)}
          t={t}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onToggleLang={handleToggleLang}
          onCopyEmail={handleCopyEmail}
        />
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
