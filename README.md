<div align="center">

# Abdul Aziz Abir

**Freelancer & Web Developer**

[![Live Site](https://img.shields.io/badge/Live-heyabir.bro.bd-0a0a0a?style=for-the-badge)](https://heyabir.bro.bd)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-abirboss8055.github.io-1a1a1a?style=for-the-badge&logo=github)](https://abirboss8055.github.io)
[![Auto Sync](https://github.com/abirboss8055/abirboss8055.github.io/actions/workflows/sync-repos.yml/badge.svg)](https://github.com/abirboss8055/abirboss8055.github.io/actions/workflows/sync-repos.yml)

*A classic monochrome editorial portfolio with smooth animations, an interactive orbital project showcase, and automated GitHub repository syncing.*

</div>

---

## Highlights

- **Classic Monochrome Aesthetic:** High-contrast Noir (dark) and Paper (light) themes with `Cormorant Garamond`, `Inter`, and `JetBrains Mono` typography.
- **Animated Orbital Project Showcase:** Interactive rotating dial displaying public repositories with counter-rotating node indices, category filters, auto-orbit controls, and direct links to live demos and source code.
- **Automated Repository Sync:** A scheduled GitHub Actions workflow (`sync-repos.yml`) runs every 6 hours (or on manual trigger) to fetch public repositories from GitHub and update `repos.json` automatically.
- **Zero-Build Static Architecture:** Pure HTML, CSS, and vanilla JavaScript hosted on GitHub Pages with custom domain DNS (`heyabir.bro.bd`).

---

## Project Structure

```text
.
├── .github/workflows/
│   └── sync-repos.yml      # Scheduled & manual GitHub Actions repo sync
├── scripts/
│   └── sync-repos.mjs      # Fetches public repos and generates repos.json
├── index.html              # Semantic portfolio layout
├── styles.css              # Classic monochrome styling & animations
├── script.js               # Orbital showcase, filters, theme toggle & dynamic loader
├── repos.json              # Auto-synced repository catalog
├── CNAME                   # Custom domain (heyabir.bro.bd)
└── .nojekyll               # Direct static serving on GitHub Pages
```

---

## Auto-Sync Workflow

Whenever a new public repository is published under [`@abirboss8055`](https://github.com/abirboss8055):
1. The `Sync GitHub Repositories` workflow runs every 6 hours (or immediately via **Actions -> Run workflow**).
2. `scripts/sync-repos.mjs` fetches non-fork public repositories, classifies them, and writes `repos.json`.
3. Changes are committed automatically if any new or updated repositories are detected.

---

## Connect

- **Website:** [heyabir.bro.bd](https://heyabir.bro.bd)
- **Email:** [heyabdulazizabir@gmail.com](mailto:heyabdulazizabir@gmail.com)
- **GitHub:** [github.com/abirboss8055](https://github.com/abirboss8055)
- **Facebook:** [facebook.com/abdulazizabir8055](https://www.facebook.com/abdulazizabir8055/)
