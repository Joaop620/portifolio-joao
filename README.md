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
- Geist Sans e Geist Mono

## O que o site faz

- **Vitrine com capturas reais** dos sites publicados (em `public/projects/`), numa janela de navegador com a cor de cada marca. Ao passar o mouse, a captura rola a página inteira.
- **Globo em WebGL** com 12.113 pontos gerados a partir do Natural Earth (`scripts/land-points.mjs`). A linha dia/noite é calculada pela posição real do Sol no momento da visita. Ji-Paraná marcada, com arco até Viana do Castelo.
- **Telemetria real**: hora em Ji-Paraná, elevação do Sol, ponto subsolar, distância entre as cidades, commit e data do build, GPU do visitante, FPS.
- **Mapa de sistemas**: grafo arrastável ligando cada projeto às tecnologias, sincronizado com a lista.
- **Console funcional** (`help`, `projetos`, `abrir <n>`, `repos`, `sol`, `sistema`, `contato`, `build`, `log`, `iss`), com histórico e autocompletar. `repos` consulta a API pública do GitHub ao vivo.
- **ISS ao vivo** no globo, com trajetória de ±45 min (api.wheretheiss.at).
- **Commits ao vivo**: mapa de calor e feed a partir da API pública do GitHub, com cache na sessão.
- Atalhos: `1`–`4` seções, `0` topo, `/` console. Página 404 temática.
- Busca rápida com `⌘K`, mira com coordenadas do cursor, sequência de inicialização com dados do navegador.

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
