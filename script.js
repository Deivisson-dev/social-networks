(() => {
  'use strict';

  const TRANSLATIONS = {
    pt: {
      share: 'Compartilhar',
      shareAria: 'Copiar link da página',
      themeAria: 'Alternar tema claro e escuro',
      langAria: 'Switch language to English',
      availability: 'Aberto a colaborações open source',
      role: 'Software Developer @ Prefeitura de Arapiraca · Ciência da Computação @ UFAL',
      bio: 'Construindo plataformas digitais para gestão pública com Laravel, Vue, React e Docker. Focado em arquitetura limpa, ferramentas de produtividade e software open source.',
      locationLabel: 'Localização',
      country: 'Brasil',
      githubDesc: 'Código aberto, experimentos e projetos acadêmicos',
      publicRepos: 'repos públicos',
      followers: 'seguidores',
      linkedinDesc: 'Trajetória e conexões',
      instagramDesc: 'Dia a dia e bastidores',
      directContact: 'Contato direto',
      emailTitle: 'Vamos conversar',
      sendEmail: 'Enviar e-mail',
      copyEmail: 'Copiar',
      copiedBtn: 'Copiado',
      stackTitle: 'Stack principal',
      projectsKicker: 'Portfólio & Código',
      projectsTitle: 'Projetos em destaque',
      viewAll: 'Ver todos',
      projLake: 'Data lake em arquitetura medalhão (Bronze → Prata → Ouro) com MinIO, Hive, Trino, Airflow e Superset sobre emendas + IBGE.',
      projBench: 'Benchmark de modelagem e performance entre PostgreSQL, MongoDB e Cassandra até 1,54 milhão de linhas (variação de até 40×).',
      projPdi: 'Detecção e quantificação de doenças em folhas com PDI clássico (OpenCV, scikit-image e SVM/RandomForest).',
      projNotes: 'Aplicação de notas rápidas com transcrição de áudio para texto construída com React, TypeScript e Vite.',
      shortcutTheme: 'tema',
      shortcutLang: 'idioma',
      shortcutCopy: 'e-mail',
      toastEmailCopied: 'E-mail copiado para a área de transferência!',
      toastLinkCopied: 'Link da página copiado!',
      toastThemeLight: 'Tema claro ativado',
      toastThemeDark: 'Tema escuro ativado',
      toastLangChanged: 'Idioma alterado para Português',
    },
    en: {
      share: 'Share',
      shareAria: 'Copy page link',
      themeAria: 'Toggle light and dark theme',
      langAria: 'Alternar idioma para Português',
      availability: 'Open to open-source collaborations',
      role: 'Software Developer @ Prefeitura de Arapiraca · CS Student @ UFAL',
      bio: 'Building digital platforms for public administration with Laravel, Vue, React, and Docker. Focused on clean architecture, developer tooling, and open source.',
      locationLabel: 'Location',
      country: 'Brazil',
      githubDesc: 'Open source, experiments, and academic work',
      publicRepos: 'public repos',
      followers: 'followers',
      linkedinDesc: 'Career & connections',
      instagramDesc: 'Daily life & code',
      directContact: 'Direct contact',
      emailTitle: "Let's talk",
      sendEmail: 'Send email',
      copyEmail: 'Copy',
      copiedBtn: 'Copied',
      stackTitle: 'Core stack',
      projectsKicker: 'Portfolio & Code',
      projectsTitle: 'Featured projects',
      viewAll: 'View all',
      projLake: 'Medallion data lake (Bronze → Silver → Gold) with MinIO, Hive, Trino, Airflow, and Superset integrating parliamentary amendments + IBGE.',
      projBench: 'Data modeling & performance benchmark across PostgreSQL, MongoDB, and Cassandra up to 1.54M rows (up to 40× modeling delta).',
      projPdi: 'Plant leaf disease detection and quantification using classical image processing (OpenCV, scikit-image, SVM/RandomForest).',
      projNotes: 'Fast voice-to-text note-taking web app built with React, TypeScript, and Vite, deployed on Vercel.',
      shortcutTheme: 'theme',
      shortcutLang: 'lang',
      shortcutCopy: 'email',
      toastEmailCopied: 'Email copied to clipboard!',
      toastLinkCopied: 'Page link copied!',
      toastThemeLight: 'Light theme enabled',
      toastThemeDark: 'Dark theme enabled',
      toastLangChanged: 'Language switched to English',
    },
  };

  let currentLang = getInitialLang();
  let toastTimer = null;

  function getInitialLang() {
    try {
      const saved = localStorage.getItem('dr-lang');
      if (saved === 'pt' || saved === 'en') return saved;
    } catch (_) {}
    return navigator.language && navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'pt';
  }

  /* Toast Helper */
  const toastEl = document.getElementById('toast');
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2200);
  }

  /* Apply Language */
  function applyLanguage(lang, notify = false) {
    currentLang = lang;
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.pt;
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key]) el.setAttribute('aria-label', dict[key]);
    });

    const langLabel = document.getElementById('lang-label');
    const langToggle = document.getElementById('lang-toggle');
    if (langLabel) langLabel.textContent = lang.toUpperCase();
    if (langToggle) langToggle.setAttribute('aria-label', dict.langAria);

    try {
      localStorage.setItem('dr-lang', lang);
    } catch (_) {}

    if (notify) showToast(dict.toastLangChanged);
  }

  /* Theme Toggle */
  function toggleTheme(notify = true) {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'light' ? '#f6f7f9' : '#09090b');

    try {
      localStorage.setItem('dr-theme', next);
    } catch (_) {}

    if (notify) {
      const dict = TRANSLATIONS[currentLang];
      showToast(next === 'light' ? dict.toastThemeLight : dict.toastThemeDark);
    }
  }

  /* Clipboard Helper */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  /* Copy Email */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  async function handleCopyEmail() {
    if (!copyEmailBtn) return;
    const email = copyEmailBtn.dataset.email || 'deivisson.profissional@gmail.com';
    const labelSpan = copyEmailBtn.querySelector('span');
    const dict = TRANSLATIONS[currentLang];

    try {
      await copyText(email);
      showToast(dict.toastEmailCopied);
      if (labelSpan) {
        labelSpan.textContent = dict.copiedBtn;
        setTimeout(() => {
          labelSpan.textContent = TRANSLATIONS[currentLang].copyEmail;
        }, 1800);
      }
    } catch (_) {
      window.location.href = `mailto:${email}`;
    }
  }

  /* Share Page */
  const shareBtn = document.getElementById('share-btn');
  async function handleShare() {
    const url = window.location.href;
    const dict = TRANSLATIONS[currentLang];
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Deivisson Rocha — Software Developer',
          text: dict.role,
          url,
        });
        return;
      } catch (_) {}
    }
    try {
      await copyText(url);
      showToast(dict.toastLinkCopied);
    } catch (_) {}
  }

  /* Live Arapiraca Clock (America/Maceio = UTC-3) */
  function updateLocalClock() {
    const clockEl = document.getElementById('local-time');
    if (!clockEl) return;
    try {
      const formatter = new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'America/Maceio',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      clockEl.textContent = formatter.format(new Date());
    } catch (_) {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      clockEl.textContent = `${hh}:${mm}`;
    }
  }

  /* Live GitHub Stats (cached in sessionStorage to respect rate limits) */
  async function refreshGitHubStats() {
    const reposEl = document.getElementById('gh-repos');
    const followersEl = document.getElementById('gh-followers');
    if (!reposEl || !followersEl) return;

    const cacheKey = 'dr-gh-stats-v1';
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (typeof parsed.public_repos === 'number') reposEl.textContent = String(parsed.public_repos);
        if (typeof parsed.followers === 'number') followersEl.textContent = String(parsed.followers);
        return;
      }
    } catch (_) {}

    try {
      const res = await fetch('https://api.github.com/users/Deivisson-dev', {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) return;
      const data = await res.json();
      if (typeof data.public_repos === 'number') reposEl.textContent = String(data.public_repos);
      if (typeof data.followers === 'number') followersEl.textContent = String(data.followers);
      try {
        sessionStorage.setItem(
          cacheKey,
          JSON.stringify({ public_repos: data.public_repos, followers: data.followers })
        );
      } catch (_) {}
    } catch (_) {
      // Silently keep baked-in fallback metrics
    }
  }

  /* Subtle Spotlight Mouse Tracking (Desktop Pointer Only) */
  function initSpotlight() {
    const supportsHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!supportsHover || reducedMotion) return;

    document.querySelectorAll('.card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    });
  }

  /* Wire Up Events & Shortcuts */
  document.getElementById('theme-toggle')?.addEventListener('click', () => toggleTheme(true));
  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'pt' ? 'en' : 'pt', true);
  });
  copyEmailBtn?.addEventListener('click', handleCopyEmail);
  shareBtn?.addEventListener('click', handleShare);

  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    const key = e.key.toLowerCase();
    if (key === 't') toggleTheme(true);
    if (key === 'l') applyLanguage(currentLang === 'pt' ? 'en' : 'pt', true);
    if (key === 'c') handleCopyEmail();
  });

  /* Dynamic Footer Year */
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Init */
  applyLanguage(currentLang, false);
  updateLocalClock();
  setInterval(updateLocalClock, 15000);
  refreshGitHubStats();
  initSpotlight();
})();
