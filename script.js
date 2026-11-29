(() => {
  'use strict';

  const I18N = {
    pt: {
      navHome: 'Início',
      navSkills: 'Habilidades',
      navProjects: 'Projetos',
      navExp: 'Experiências',
      navContact: 'Contato',
      heroBadge: 'Arapiraca, AL · Aberto a colaborações',
      heroGreeting: 'Oi, eu sou',
      heroPrefix: 'Eu sou',
      heroBio: 'Desenvolvedor de software na Prefeitura de Arapiraca e estudante de Ciência da Computação na UFAL. Construo plataformas digitais com Laravel, Vue, React e Docker, transformando requisitos complexos em software limpo e funcional.',
      heroCtaProjects: 'Ver Projetos',
      heroCtaEmail: 'Copiar E-mail',
      skillsPrefix: 'Minhas',
      skillsHighlight: 'Habilidades',
      skillsSub: 'Tecnologias e ferramentas que utilizo no dia a dia para desenvolver, escalar e manter aplicações web.',
      filterAll: 'Todas',
      filterInfra: 'Dados & Infra',
      projectsPrefix: 'Meus',
      projectsHighlight: 'Projetos',
      projectsSub: 'Seleção de projetos públicos que combinam engenharia de software, interfaces modernas e visão computacional.',
      proj1Type: 'Visão Computacional · UFAL',
      proj1Desc: 'Pipeline completo de detecção e quantificação de doenças em folhas utilizando exclusivamente técnicas clássicas de Processamento Digital de Imagens — sem deep learning — com extração explícita de cor, textura e morfologia sobre o dataset PlantVillage (38 classes).',
      proj2Type: 'Aplicação Web · Produtividade',
      proj2Desc: 'Aplicação de anotações rápidas com suporte a gravação de áudio transcrita automaticamente para texto, busca instantânea em tempo real e persistência local, construída com React, TypeScript e Vite.',
      proj3Type: 'Landing Page · Front-end',
      proj3Desc: 'Landing page responsiva desenvolvida para uma barbearia profissional, com apresentação de serviços, localização integrada, animações suaves e chamada direta para agendamento.',
      btnCode: 'Código',
      moreProjects: 'Explorar todos os repositórios no GitHub',
      expHighlight: 'Experiências',
      expSuffix: '& Formação',
      expSub: 'Trajetória profissional no setor público, formação acadêmica e atuação contínua em projetos de software.',
      exp1Date: 'Atual',
      exp1Role: 'Software Developer',
      exp1Desc: 'Desenvolvimento e manutenção de plataformas digitais que atendem a administração pública municipal, utilizando Laravel, Inertia, Vue.js, PostgreSQL, Docker e automações de CI/CD.',
      exp2Date: 'Em andamento',
      exp2Role: 'Ciência da Computação',
      exp2Desc: 'Graduação em Ciência da Computação com projetos práticos em Processamento Digital de Imagens, Compiladores (Flex & Bison), Modelagem e Performance de Bancos de Dados e Engenharia de Software.',
      exp3Date: '2021 — Atual',
      exp3Role: 'Projetos Web & Open Source',
      exp3Desc: 'Construção contínua de aplicações full-stack, APIs REST, interfaces responsivas e ferramentas de produtividade em código aberto com PHP, TypeScript, React, Vue e Python.',
      contactKicker: 'Vamos conversar',
      contactTitle: 'Tem um projeto ou ideia em mente?',
      contactDesc: 'Aberto a colaborações em open source, projetos de impacto e conexões na área de tecnologia.',
      contactSend: 'Enviar E-mail',
      publicRepos: 'repos públicos',
      footerNote: 'Feito com HTML, CSS e JavaScript.',
      backTop: 'Voltar ao topo ↑',
      toastCopied: 'E-mail copiado para a área de transferência!',
      toastLight: 'Tema claro ativado',
      toastDark: 'Tema escuro ativado',
      toastLang: 'Idioma alterado para Português',
      roles: [
        'Desenvolvedor Full-Stack',
        'Software Developer @ Arapiraca',
        'Estudante de Computação @ UFAL',
        'Entusiasta de Open Source',
      ],
    },
    en: {
      navHome: 'Home',
      navSkills: 'Skills',
      navProjects: 'Projects',
      navExp: 'Experience',
      navContact: 'Contact',
      heroBadge: 'Arapiraca, Brazil · Open to collaborations',
      heroGreeting: "Hi, I'm",
      heroPrefix: "I'm a",
      heroBio: 'Software Developer at Prefeitura de Arapiraca and Computer Science student at UFAL. I build municipal digital platforms with Laravel, Vue, React, and Docker, turning complex requirements into clean, functional software.',
      heroCtaProjects: 'View Projects',
      heroCtaEmail: 'Copy Email',
      skillsPrefix: 'My',
      skillsHighlight: 'Skills',
      skillsSub: 'Technologies and tools I use daily to architect, build, and ship reliable web applications.',
      filterAll: 'All',
      filterInfra: 'Data & Infra',
      projectsPrefix: 'Featured',
      projectsHighlight: 'Projects',
      projectsSub: 'Selected public repositories blending full-stack engineering, modern UI, and computer vision.',
      proj1Type: 'Computer Vision · UFAL',
      proj1Desc: 'End-to-end plant leaf disease detection and quantification pipeline using exclusively classical Digital Image Processing — no deep learning — with explicit color, texture, and morphology features on PlantVillage (38 classes).',
      proj2Type: 'Web App · Productivity',
      proj2Desc: 'Fast note-taking app supporting voice-to-text transcription, instant real-time search, and local persistence, built with React, TypeScript, and Vite.',
      proj3Type: 'Landing Page · Front-end',
      proj3Desc: 'Responsive landing page built for a modern barbershop featuring service catalog, integrated location, smooth motion, and direct booking CTA.',
      btnCode: 'Code',
      moreProjects: 'Explore all repositories on GitHub',
      expHighlight: 'Experience',
      expSuffix: '& Education',
      expSub: 'Professional software work in public administration, CS degree, and ongoing open-source builds.',
      exp1Date: 'Present',
      exp1Role: 'Software Developer',
      exp1Desc: 'Building and maintaining municipal digital platforms serving public administration using Laravel, Inertia, Vue.js, PostgreSQL, Docker, and CI/CD pipelines.',
      exp2Date: 'In progress',
      exp2Role: 'B.Sc. in Computer Science',
      exp2Desc: 'Undergraduate Computer Science student working on Digital Image Processing, Compilers (Flex & Bison), Database Modeling & Performance, and Software Engineering.',
      exp3Date: '2021 — Present',
      exp3Role: 'Web & Open-Source Projects',
      exp3Desc: 'Continuously shipping full-stack apps, REST APIs, responsive interfaces, and open-source developer tools across PHP, TypeScript, React, Vue, and Python.',
      contactKicker: "Let's talk",
      contactTitle: 'Have a project or idea in mind?',
      contactDesc: 'Open to open-source collaborations, impactful engineering challenges, and connecting with fellow builders.',
      contactSend: 'Send Email',
      publicRepos: 'public repos',
      footerNote: 'Built with HTML, CSS & JavaScript.',
      backTop: 'Back to top ↑',
      toastCopied: 'Email copied to clipboard!',
      toastLight: 'Light theme enabled',
      toastDark: 'Dark theme enabled',
      toastLang: 'Language switched to English',
      roles: [
        'Full-Stack Developer',
        'Software Developer @ Arapiraca',
        'CS Student @ UFAL',
        'Open-Source Enthusiast',
      ],
    },
  };

  let currentLang = 'pt';
  try {
    const saved = localStorage.getItem('dr-portfolio-lang');
    if (saved === 'pt' || saved === 'en') currentLang = saved;
  } catch (_) {}

  /* Toast */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
  }

  /* Typewriter Effect */
  const typingEl = document.getElementById('typing-text');
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingTimer = null;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function runTypewriter() {
    if (!typingEl) return;
    const roles = I18N[currentLang].roles;
    if (reducedMotion) {
      typingEl.textContent = roles[0];
      return;
    }
    const word = roles[roleIdx % roles.length];
    if (!isDeleting) {
      charIdx++;
      typingEl.textContent = word.slice(0, charIdx);
      if (charIdx >= word.length) {
        isDeleting = true;
        typingTimer = setTimeout(runTypewriter, 1900);
        return;
      }
      typingTimer = setTimeout(runTypewriter, 62);
    } else {
      charIdx--;
      typingEl.textContent = word.slice(0, charIdx);
      if (charIdx <= 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        typingTimer = setTimeout(runTypewriter, 320);
        return;
      }
      typingTimer = setTimeout(runTypewriter, 34);
    }
  }

  function resetTypewriter() {
    clearTimeout(typingTimer);
    roleIdx = 0;
    const first = I18N[currentLang].roles[0];
    charIdx = first.length;
    isDeleting = true;
    if (typingEl) typingEl.textContent = first;
    if (!reducedMotion) {
      typingTimer = setTimeout(runTypewriter, 3200);
    }
  }

  /* Apply Language */
  function applyLang(lang, notify = false) {
    currentLang = lang;
    const dict = I18N[lang] || I18N.pt;
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    const langLabel = document.getElementById('lang-label');
    if (langLabel) langLabel.textContent = lang.toUpperCase();

    try {
      localStorage.setItem('dr-portfolio-lang', lang);
    } catch (_) {}

    resetTypewriter();
    if (notify) showToast(dict.toastLang);
  }

  /* Theme Toggle */
  function toggleTheme() {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'light' ? '#f8fafc' : '#06080d');
    try {
      localStorage.setItem('dr-portfolio-theme', next);
    } catch (_) {}
    showToast(next === 'light' ? I18N[currentLang].toastLight : I18N[currentLang].toastDark);
  }

  /* Copy Email */
  async function copyEmail(email) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(I18N[currentLang].toastCopied);
    } catch (_) {
      window.location.href = `mailto:${email}`;
    }
  }

  /* Skills Category Filter */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      skillCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* Mobile Nav Drawer */
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  menuToggle?.addEventListener('click', () => {
    const open = navMenu?.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(Boolean(open)));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu?.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  /* Scrollspy Active Nav Link */
  const sections = document.querySelectorAll('section[id]');
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((l) => l.classList.toggle('is-active', l.dataset.section === id));
        });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  /* Live Arapiraca Clock */
  function updateClock() {
    const el = document.getElementById('local-clock');
    if (!el) return;
    try {
      el.textContent = new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'America/Maceio',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
    } catch (_) {}
  }

  /* Live GitHub Repo Count (cached) */
  async function refreshGitHubRepos() {
    const el = document.getElementById('gh-repos');
    if (!el) return;
    const key = 'dr-gh-stats-v1';
    try {
      const cached = sessionStorage.getItem(key);
      if (cached) {
        const data = JSON.parse(cached);
        if (typeof data.public_repos === 'number') el.textContent = String(data.public_repos);
        return;
      }
      const res = await fetch('https://api.github.com/users/Deivisson-dev', {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) return;
      const data = await res.json();
      if (typeof data.public_repos === 'number') el.textContent = String(data.public_repos);
      sessionStorage.setItem(key, JSON.stringify({ public_repos: data.public_repos, followers: data.followers }));
    } catch (_) {}
  }

  /* Bind Events */
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLang(currentLang === 'pt' ? 'en' : 'pt', true);
  });
  document.getElementById('hero-copy-email')?.addEventListener('click', (e) => {
    copyEmail(e.currentTarget.dataset.email || 'deivisson.profissional@gmail.com');
  });
  document.getElementById('contact-copy-email')?.addEventListener('click', (e) => {
    copyEmail(e.currentTarget.dataset.email || 'deivisson.profissional@gmail.com');
  });

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyLang(currentLang, false);
  updateClock();
  setInterval(updateClock, 15000);
  refreshGitHubRepos();
})();
