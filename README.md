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

- **Projetos** com capturas de página inteira dos sites publicados (em `public/projects/`). Ao passar o mouse, ou sozinha no celular, a imagem rola a página.
- **Estudos de caso** em `/projetos/<slug>/` para os projetos com o campo `case` em `src/data/profile.ts`: contexto, o que foi feito, resultado e depoimento.
- **Depoimentos** em `testimonials`, no mesmo arquivo.
- **Contato por WhatsApp**: o número fica em base64 em `profile.links.whatsapp` e o link é montado só no navegador, então o número não aparece na página nem no HTML.
- **Globo em WebGL** com 12.113 pontos gerados a partir do Natural Earth (`scripts/land-points.mjs`), iluminado pela posição real do Sol. Carrega depois do resto da página.
- **Atividade**: commits das últimas 12 semanas lidos direto dos repositórios pela API pública do GitHub, com os dias no fuso de Ji-Paraná.
- **Tecnologias por projeto**: grafo arrastável (só em telas maiores).
- **Terminal** com comandos (`help`, `projetos`, `abrir <n>`, `repos`, `log`, `iss`, `sol`, `sistema`, `contato`, `build`).
- **Vercel Web Analytics** (`@vercel/analytics`). Precisa ser ativado no painel da Vercel, em Analytics.

## Desempenho, SEO e segurança

- Topo animado só com CSS, para o texto aparecer sem esperar o JavaScript.
- Globo carregado depois da página, com resolução limitada e 30 quadros por segundo em aparelhos modestos; o grafo para de animar quando os pontos se acomodam.
- Capturas em duas larguras (640 e 960 px) com `srcset`.
- `sitemap.xml`, `robots.txt`, endereços canônicos e dados estruturados (Person e CreativeWork).
- `vercel.json` com cabeçalhos de segurança (CSP, HSTS, X-Frame-Options e outros) e cache de uma semana para imagens.

## Conteúdo

Textos, links, projetos, estudos de caso, depoimentos e stack ficam em `src/data/profile.ts`. Para trocar o WhatsApp, gere o base64 do número com DDI (`btoa("5569...")` no console do navegador) e cole em `links.whatsapp`.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Publicação

- Produção: https://portifolio-joao-zeta.vercel.app (Vercel, deploy automático a cada push na `main`).
- GitHub Pages (opcional): workflow manual em `.github/workflows/deploy.yml`. Requer ativar Settings > Pages > Source: GitHub Actions.
