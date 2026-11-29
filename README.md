<div align="center">

# social-networks

**Hub pessoal de links, projetos e contato em arquitetura Bento Grid.**

[![Deploy](https://img.shields.io/badge/Live-social--networks--jet.vercel.app-09090b?style=for-the-badge&logo=vercel&logoColor=white)](https://social-networks-jet.vercel.app/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-58A6FF?style=for-the-badge)](./LICENSE)

<br />

<img src="./assets/preview.png" alt="Preview da página social-networks de Deivisson Rocha" width="760" />

</div>

---

## Sobre

Página pessoal estilo *link-in-bio* construída sem frameworks ou dependências de build, priorizando carregamento instantâneo, acessibilidade e consistência visual com o perfil do GitHub ([`@Deivisson-dev`](https://github.com/Deivisson-dev)).

### Principais recursos

- **Layout Bento Grid responsivo** — grade modular de 4 colunas no desktop, 2 no tablet e adaptada para mobile.
- **Dark Mode & Light Mode** — tema escuro como padrão com alternância instantânea persistida em `localStorage` (sem *flash* no carregamento).
- **Bilíngue (PT-BR / EN)** — alternância em tempo real de todo o conteúdo sem recarregar a página.
- **Dados dinâmicos leves** — relógio em tempo real no fuso de Arapiraca (`America/Maceio · BRT`) e métricas públicas do GitHub com cache em `sessionStorage` e fallback estático.
- **Micro-interações e produtividade** — efeito *spotlight* nos cards, cópia de e-mail e link com 1 clique, toast acessível (`aria-live`) e atalhos de teclado (`T` tema, `L` idioma, `C` copiar e-mail).
- **SEO & Social Sharing** — Open Graph, Twitter Card, favicon SVG e HTML semântico com suporte a `prefers-reduced-motion`.
- **Zero dependências** — apenas HTML, CSS moderno e JavaScript vanilla, com deploy automático na Vercel.

---

## Referências de design e arquitetura

O redesign foi inspirado em referências modernas de hubs pessoais para desenvolvedores:

- **[Bento Grids](https://bentogrids.com/)** & **[openbento](https://github.com/yoanbernabeu/openbento)** — organização modular em cards de proporções variadas.
- **[LittleLink](https://github.com/sethcottle/littlelink)** & **[craftzdog/link-in-bio](https://github.com/craftzdog/link-in-bio)** — simplicidade estática, performance imediata e zero manutenção.
- **Estética GitHub Dark / Linear / Vercel** — superfícies em camadas de grafite (`#09090b` / `#141418`), bordas sutis e tipografia *Plus Jakarta Sans* + *JetBrains Mono*.

---

## Estrutura do projeto

```text
social-networks/
├── index.html          # Marcação semântica, SEO/Open Graph e estrutura Bento
├── styles.css          # Design tokens (dark/light), grid responsivo e animações
├── script.js           # Tema, idioma PT/EN, relógio BRT, GitHub API e clipboard
├── assets/
│   ├── avatar.jpg      # Foto de perfil otimizada
│   ├── favicon.svg     # Monograma vetorial
│   ├── og-image.png    # Card Open Graph (1200×630)
│   └── preview.png     # Captura de tela para documentação
├── LICENSE
└── README.md
```

---

## Como rodar localmente

Como o projeto é 100% estático, basta abrir `index.html` ou subir um servidor HTTP local:

```bash
# Python
python3 -m http.server 8000

# ou Node.js
npx serve .
```

Acesse `http://localhost:8000`.

---

## Licença

Distribuído sob a licença MIT. Veja [LICENSE](./LICENSE) para mais informações.
