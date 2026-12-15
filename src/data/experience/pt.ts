import type { TimelineEntry } from "../types";

export const timeline: readonly TimelineEntry[] = [
  {
    side: "left",
    year: "2025",
    milestone: "Modelo de subscrição e acessos",
    period: "FEVEREIRO 2025 — MARÇO 2025",
    role: "Full Stack Developer",
    company: "Rumbo",
    domain: "Lima, Peru · eCommerce / Coworking",
    description:
      "Construí e evoluí funcionalidades-chave da plataforma de e-commerce em Next.js, TypeScript e Tailwind. Desenvolvi uma landing page de 8 secções interativas, ligando a interface, a lógica de negócio e o backend. Implementei autenticação com Auth0, middlewares protegidos e redirecionamento por perfis, refatorei o simulador de compra (cálculo de preços, IVA e rateio), reforcei o fluxo com o gateway de pagamentos e a sincronização de subscrições via API com Zustand e Axios, e criei vistas administrativas com relatórios em CSV.",
    tags: ["Next.js", "TypeScript", "Auth0", "Zustand", "REST APIs"],
    accentColor: "lunar-yellow",
  },
  {
    side: "right",
    year: "2024",
    milestone: "Operação omnicanal em tempo real",
    period: "DEZEMBRO 2023 — ABRIL 2024",
    role: "Frontend Developer",
    company: "Securitec",
    domain: "Contrato Temporário · Contact Center",
    description:
      "Contribuí para modernizar o núcleo frontend da sua plataforma de contact center omnicanal, com o objetivo de gerir operações de voz e mensagens em tempo real. Evoluí módulos com código legado, migrando componentes de Vue 2 para Vue 3, gerindo o estado com Vuex e Pinia e integrando APIs REST em Python. Refatorei o Workspace dos agentes para o novo design, ampliei a personalização do WebChat (marca, cores, horários e avatares) e desenvolvi novos nós de configuração para o IVR (os fluxos de resposta automática por voz/menus telefónicos).",
    tags: ["Vue 3", "TypeScript", "Pinia", "Vuex", "SASS", "REST API"],
    accentColor: "lunar-yellow",
  },
  {
    side: "left",
    year: "2023",
    milestone: "Normalização e reutilização",
    period: "DEZEMBRO 2022 — JUNHO 2023",
    role: "Frontend Developer",
    company: "Lúcuma Labs",
    domain: "Lima, Peru · JSON-Driven UI",
    description:
      "Participei no desenvolvimento frontend em 4 projetos distintos, para uma universidade reconhecida no Peru: validação de cursos, comparador de cursos, quiz vocacional e um gestor de landings interativas com 7 tipos de landing pages. Construí o gestor com uma arquitetura JSON-driven em Nuxt 3, Vue e TypeScript com mais de 40 componentes reutilizáveis, formulários dinâmicos validados com VeeValidate e Yup, e uma store centralizada com Pinia. Além disso, conduzi entrevistas técnicas e assumi a liderança das novas incorporações na equipa.",
    tags: [
      "Vue.js",
      "Nuxt 3",
      "TypeScript",
      "Pinia",
      "VeeValidate",
      "SendGrid",
    ],
    accentColor: "lunar-yellow",
  },
  {
    side: "right",
    year: "2021 — 2022",
    milestone: "Evolução para SaaS escalável",
    period: "MARÇO 2021 — SETEMBRO 2022",
    role: "Full Stack Developer",
    company: "Blooz",
    domain: "Lima, Peru · Logística de Última Milha",
    description:
      "Impulsionei a evolução de uma plataforma de logística e micrologística, passando de um sistema tradicional para um ambiente SaaS multi-tenant, abrangendo frontend, backend e processos de equipa. Desenvolvi componentes reutilizáveis em Vue e Nuxt com Vuex (incluindo calculadora de envios, avaliação de estafetas e integração com o Google Maps), construí um microsserviço em Node.js e Express.js ligado à API do WhatsApp para notificações automáticas de encomendas, concebi protótipos móveis em Figma e fiz o deploy em AWS CloudFront. Além disso, promovi Scrum, Git Flow, Jira/Confluence, Slack, code reviews, coordenação com uma equipa estrangeira e entrevistas técnicas para funções de Frontend Developer e Sales Executive.",
    tags: [
      "Vue",
      "Nuxt",
      "Vuex",
      "Node.js",
      "Google Maps API",
      "AWS CloudFront",
    ],
    accentColor: "lunar-yellow",
  },
];
