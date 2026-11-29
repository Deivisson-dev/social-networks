<div align="center">

# Deivisson Rocha — Portfólio

**Portfólio pessoal *one-page* em tema Dark Cyan & Glassmorphism com zero dependências de build.**

[![Deploy](https://img.shields.io/badge/Live-social--networks--jet.vercel.app-06080d?style=for-the-badge&logo=vercel&logoColor=38bdf8)](https://social-networks-jet.vercel.app/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-38BDF8?style=for-the-badge)](./LICENSE)

<br />

<img src="./assets/preview.png" alt="Preview do portfólio de Deivisson Rocha" width="800" />

</div>

---

## Sobre

Portfólio pessoal estruturado em seções navegáveis (**Início**, **Habilidades**, **Projetos**, **Experiências & Formação** e **Contato**) construído com HTML, CSS moderno e JavaScript vanilla — sem frameworks ou etapas de build — pronto para deploy instantâneo na Vercel ou GitHub Pages.

### Principais recursos

- **Navegação fixa com Scrollspy** — barra superior responsiva com destaque automático da seção ativa e menu mobile.
- **Hero interativo** — efeito de digitação (*typewriter*) alternando papéis reais, foto com halo luminoso, botões de ação e ícones sociais.
- **Minhas Habilidades com filtro por categoria** — 16 tecnologias organizadas em cards *glassmorphism* filtráveis entre `Todas`, `Backend`, `Frontend` e `Dados & Infra`.
- **Meus Projetos** — cards horizontais destacando `emendas-data-lake` (arquitetura medalhão com MinIO, Airflow, Trino, Hive e Superset), `emendas-tres-bancos` (benchmark PostgreSQL × MongoDB × Cassandra até 1,54M linhas) e `plant-disease-pdi` (visão computacional clássica em Python).
- **Timeline de Experiências & Formação** — linha do tempo vertical alternada no desktop e adaptada para mobile.
- **Dark / Light Mode + Bilíngue (PT-BR / EN)** — preferências persistidas em `localStorage`, cópia de e-mail em 1 clique, relógio ao vivo de Arapiraca (BRT) e métricas públicas do GitHub com cache.

---

## Estrutura do projeto

```text
portfolio/
├── index.html          # Estrutura completa (Hero, Habilidades, Projetos, Experiências, Contato)
├── styles.css          # Tokens Dark/Light, glassmorphism, timeline e responsividade
├── script.js           # Typewriter, filtro de habilidades, scrollspy, PT/EN, tema e clipboard
├── assets/
│   ├── avatar.jpg      # Foto de perfil
│   ├── favicon.svg     # Monograma vetorial
│   ├── og-image.png    # Card Open Graph (1200×630)
│   └── preview.png     # Preview para o README
├── LICENSE
└── README.md
```

---

## Como rodar localmente

```bash
python3 -m http.server 8000
# ou
npx serve .
```

Acesse `http://localhost:8000`.

---

## Licença

Distribuído sob a licença MIT. Veja [LICENSE](./LICENSE) para mais informações.
