# João Crestani

Portfólio de João Paulo Crestani Ferreira, analista de sistemas e desenvolvedor web em Ji-Paraná (RO).

## Stack

- Next.js 16 (App Router, exportação estática) e React 19
- TypeScript em modo strict
- Tailwind CSS v4
- Motion para transições
- Lenis para rolagem
- Three.js com shaders GLSL próprios para o globo
- Canvas 2D para o grafo de projetos (simulação de forças própria)
- IBM Plex Sans e IBM Plex Mono (via Fontsource, sem depender do Google Fonts no build)

## O que o site faz

- **Projetos** com capturas de página inteira dos sites publicados (em `public/projects/`). Ao passar o mouse, a imagem rola a página.
- **Globo em WebGL** com 12.113 pontos gerados a partir do Natural Earth (`scripts/land-points.mjs`). A iluminação é calculada pela posição real do Sol no momento da visita. Ji-Paraná marcada, com arco até Viana do Castelo e a ISS na posição atual (api.wheretheiss.at).
- **Atividade**: mapa de calor e commits recentes lidos da API pública do GitHub, com cache na sessão.
- **Tecnologias por projeto**: grafo arrastável ligando cada projeto às tecnologias usadas.
- **Terminal** com comandos (`help`, `projetos`, `abrir <n>`, `repos`, `log`, `iss`, `sol`, `sistema`, `contato`, `build`), histórico e autocompletar.
- Atalhos: `1` a `4` para as seções, `0` para o topo, `/` para o terminal e `⌘K` para a busca.

## Conteúdo

Textos, links, projetos e stack ficam em `src/data/profile.ts`. Para exibir e-mail, LinkedIn ou WhatsApp na seção de contato, basta preencher os campos em `links`.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Publicação

- Produção: https://portifolio-joao-zeta.vercel.app (Vercel, deploy automático a cada push na `main`).
- GitHub Pages (opcional): workflow manual em `.github/workflows/deploy.yml`. Requer ativar Settings > Pages > Source: GitHub Actions.
