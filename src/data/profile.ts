// Conteúdo do site. Edite este arquivo para atualizar textos, links e projetos.

export const profile = {
  name: "João Paulo Crestani Ferreira",
  short: "João Crestani",
  handle: "Joaop620",
  role: "Analista de Sistemas e Desenvolvedor Web",
  education: "Graduado em Análise e Desenvolvimento de Sistemas",
  city: "Ji-Paraná, RO, Brasil",
  coords: "10°52′S 61°56′W",
  geo: { lat: -10.8777, lon: -61.9322 },
  // Ligações exibidas no globo: lugares onde há projetos entregues.
  connections: [{ label: "Viana do Castelo, PT", lat: 41.6932, lon: -8.8329, project: "Cantinho da Agonia" }],
  timezone: "America/Porto_Velho",
  available: true,
  links: {
    github: "https://github.com/Joaop620",
    source: "https://github.com/Joaop620/portifolio-joao",
    // Preencha para exibir na seção de contato:
    email: "",
    linkedin: "",
    whatsapp: "", // apenas números, com DDI. Ex.: 5569999999999
  },
};

export type Project = {
  title: string;
  type: string;
  year: string;
  description: string;
  stack: string[];
  repo: string;
  live?: string;
};

const gh = (r: string) => `https://github.com/Joaop620/${r}`;

export const projects: Project[] = [
  {
    title: "Coletivo Respirartes",
    type: "Site institucional",
    year: "2026",
    description: "Site oficial do Coletivo Respirartes, Ponto de Cultura de Ji-Paraná (RO).",
    stack: ["HTML", "CSS", "JavaScript"],
    repo: gh("respirartes-site"),
  },
  {
    title: "Cantinho da Agonia",
    type: "Reservas diretas",
    year: "2026",
    description:
      "Site de reservas diretas para a casa T2 Cantinho da Agonia, em Viana do Castelo, Portugal. HTML, CSS e JavaScript puros, com backend serverless opcional.",
    stack: ["JavaScript", "Serverless"],
    repo: gh("cantinho-da-agonia"),
  },
  {
    title: "Juá Agency",
    type: "Site de agência",
    year: "2026",
    description: "Site institucional para a Juá Agency.",
    stack: ["TypeScript"],
    repo: gh("site-jua-agency"),
  },
  {
    title: "Chácara Divina Luz",
    type: "Site institucional",
    year: "2026",
    description: "Site da Chácara Divina Luz.",
    stack: ["HTML", "CSS"],
    repo: gh("chacara-divina-luz"),
  },
  {
    title: "TasksMonthly",
    type: "Automação",
    year: "2026",
    description: "Scripts para rotinas mensais.",
    stack: ["Shell"],
    repo: gh("tasksmonthly"),
  },
  {
    title: "Lua Design",
    type: "Portfólio",
    year: "2025",
    description: "Site portfólio feito para uma designer.",
    stack: ["TypeScript"],
    repo: gh("lua-design-portfolio"),
  },
  {
    title: "Calculadora Angular",
    type: "Aplicação",
    year: "2025",
    description: "Primeiro projeto feito em Angular.",
    stack: ["Angular", "TypeScript"],
    repo: gh("calculadora-angular"),
  },
  {
    title: "To-Do List",
    type: "Aplicação",
    year: "2025",
    description: "Lista de tarefas.",
    stack: ["JavaScript"],
    repo: gh("To-Do-List"),
  },
  {
    title: "OrganoFamiliar",
    type: "Aplicação",
    year: "2024",
    description: "Organograma feito para organização familiar.",
    stack: ["JavaScript"],
    repo: gh("OrganoFamiliar"),
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "Linguagens", items: ["TypeScript", "JavaScript", "HTML", "CSS", "SQL", "Shell"] },
  { group: "Frameworks", items: ["Next.js", "React", "Angular", "Tailwind CSS"] },
  { group: "Ferramentas", items: ["Git", "GitHub Actions", "Vercel", "Figma"] },
  { group: "Sistemas", items: ["Levantamento de requisitos", "Modelagem de dados", "UML"] },
];
