<div align="center">

# Deivisson Rocha — Portfólio

**Portfólio pessoal *one-page* em tema Dark Cyan & Glassmorphism construído com React, Vite, TypeScript, Tailwind CSS e Framer Motion.**

[![Deploy](https://img.shields.io/badge/Live-social--networks--jet.vercel.app-06080d?style=for-the-badge&logo=vercel&logoColor=38bdf8)](https://social-networks-jet.vercel.app/)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](#)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](#)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](#)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-38BDF8?style=for-the-badge)](./LICENSE)

<br />

<img src="./public/assets/preview.png" alt="Preview do portfólio de Deivisson Rocha" width="800" />

</div>

---

## Sobre

Portfólio pessoal estruturado em seções navegáveis (**Início**, **Habilidades**, **Projetos**, **Experiências & Formação** e **Contato**), refatorado para uma stack moderna com **React + Vite + TypeScript + Tailwind CSS + Framer Motion**, com animações fluidas e suporte completo a `prefers-reduced-motion`.

### Principais recursos e animações

- **Fundo interativo vivo** — constelação de partículas em `<canvas>` responsiva ao ponteiro do mouse, orbes luminosos flutuantes e *spotlight* ambiente adaptados ao tema claro e escuro.
- **Navegação fixa com Scrollspy, barra de progresso e Command Palette (`Ctrl+K` / `⌘K`)** — barra de progresso de leitura no topo, sublinhado deslizante animado (`layoutId`), paleta de comandos pelo teclado e menu mobile com transição suave.
- **Hero coreografado + Faixa de Destaques** — entrada escalonada com *blur-in*, efeito *typewriter* nos papéis (`PWDEV`, `Prefeitura de Arapiraca`, `UFAL`), botões magnéticos com brilho (*sheen*), retrato flutuante com halo cônico giratório e métricas animadas.
- **Habilidades com layout animado** — 16 tecnologias em cards *spotlight* filtráveis (`Todas`, `Backend`, `Frontend`, `Dados & Infra`) com reorganização fluida via `AnimatePresence` + `layoutId`.
- **Projetos com previews interativos e modal de estudo de caso** — cards com inclinação 3D, terminais bilíngues interativos (fluxo Medalhão clicável, seletor de escala `15K` vs `1,54M` no benchmark e pipeline PDI linha a linha) e modal animado com arquitetura e métricas.
- **Timeline vinculada ao scroll** — linha central luminosa que se preenche dinamicamente conforme a rolagem (`useScroll` + `useSpring`) com experiências na **PWDEV**, **Prefeitura de Arapiraca**, **UFAL** e **Open Source**.
- **Dark / Light Mode + Bilíngue (PT-BR / EN)** — preferências persistidas em `localStorage`, cópia de e-mail com feedback animado, relógio ao vivo de Arapiraca (BRT) e contador animado de repositórios públicos do GitHub.

---

## Estrutura do projeto

```text
social-networks/
├── index.html                  # Entrada HTML (SEO, Open Graph e anti-flash de tema)
├── public/
│   └── assets/                 # avatar.jpg, favicon.svg, og-image.png, preview.png
├── src/
│   ├── main.tsx                # Bootstrap React
│   ├── App.tsx                 # Composição principal + MotionConfig
│   ├── index.css               # Tailwind v4, tokens Dark/Light e keyframes
│   ├── types/                  # Tipagens TypeScript do portfólio
│   ├── data/                   # Dicionário PT/EN e dados de skills, projetos e experiências
│   ├── hooks/                  # useTheme, useLanguage, useScrollSpy, useTypewriter, clock e GitHub
│   └── components/             # AmbientBackground, Header, Hero, Skills, Projects, Experience, Contact, Footer, SpotlightCard, MagneticButton, Toast
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## Como rodar localmente

```bash
npm install
npm run dev
```

Para gerar o build de produção:

```bash
npm run build
npm run preview
```

---

## Licença

Distribuído sob a licença MIT. Veja [LICENSE](./LICENSE) para mais informações.
