# João Crestani — Portfólio

Portfólio pessoal de **João Paulo Crestani Ferreira**, Analista de Sistemas e Desenvolvedor Web de Ji-Paraná (RO).

## Stack

- **Next.js 16** (App Router, exportação estática) + **React 19**
- **TypeScript** strict
- **Tailwind CSS v4** (tokens em OKLCH, `@theme`)
- **Motion** (ex-Framer Motion) para animações e springs
- **Lenis** para smooth scroll
- **WebGL puro** — shader de aurora com domain-warping que reage ao mouse
- Fontes **Geist Sans / Geist Mono**
- Deploy automático no **GitHub Pages** via GitHub Actions

## Recursos

- Paleta de comandos `⌘K` / `Ctrl+K`
- Terminal animado no hero
- Cards de projeto em bento grid com tilt 3D e spotlight que segue o cursor
- Barra de progresso de scroll, marquee de tecnologias, timeline
- SEO com JSON-LD (`Person`), Open Graph e respeito a `prefers-reduced-motion`

## Editar conteúdo

Tudo fica em [`src/data/profile.ts`](src/data/profile.ts): bio, links (LinkedIn, e-mail, WhatsApp), projetos, stack e timeline.

## Rodar localmente

```bash
npm install
npm run dev
```

## Deploy

Todo push na `main` publica no GitHub Pages. Ative em **Settings → Pages → Source: GitHub Actions**.
