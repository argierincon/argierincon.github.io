import type { ProjectItem } from "../types";

export const projects: readonly ProjectItem[] = [
  {
    id: "proyecto-inventario",
    meta: "SISTEMAS INDUSTRIAIS · WEB · BACKEND",
    title: "Gestor de Inventário e Processos",
    shortTitle: "Gestor de Inventário",
    description:
      "Automatização de fluxos de stock e controlo de quebras industriais. Sistema transacional robusto concebido para fábricas, com sincronização em tempo real e relatórios avançados.",
    highlights: [
      "Controlo de quebras e stock em tempo real",
      "Arquitetura limpa com Spring Boot e JPA",
      "Painel analítico de eficiência operacional",
      "API REST documentada com OpenAPI / Swagger",
    ],
    tags: [
      "Java 25",
      "Spring Boot",
      "MySQL",
      "React",
      "Docker",
      "REST APIs",
      "Hibernate",
    ],
    actions: [
      { label: "Ver no GitHub", href: "#contacto", variant: "primary" },
      { label: "Demo ao vivo", href: "#contacto", variant: "secondary" },
    ],
    illustrationLabel: "ILLUSTRATIVE UI",
    collapsedTone: "sheet",
    buttonTone: "red",
  },
  {
    id: "proyecto-reservas",
    meta: "BACKEND · APIs · ARQUITETURA",
    title: "API de Reservas e Turnos",
    shortTitle: "API de Reservas e Turnos",
    description:
      "Serviço backend concebido para gerir disponibilidade, turnos e reservas, com validações de negócio consistentes e documentação clara dos endpoints.",
    highlights: [
      "Controlo de disponibilidade e concorrência",
      "Arquitetura modular e de fácil manutenção",
      "Validação de dados e tratamento estruturado de erros",
      "Containerização pronta para ambientes de teste e produção",
    ],
    tags: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Docker"],
    actions: [
      { label: "Ver no GitHub", href: "#contacto", variant: "primary" },
    ],
    illustrationLabel: "ILLUSTRATIVE UI",
    collapsedTone: "sheet",
    buttonTone: "red",
  },
  {
    id: "proyecto-panel",
    meta: "FULL STACK · INTERFACE · DADOS",
    title: "Painel Operacional Full Stack",
    shortTitle: "Painel Operacional Full Stack",
    description:
      "Interface operacional ligada a serviços backend para monitorizar estados, consultar registos e agilizar a tomada de decisões diárias.",
    highlights: [
      "Componentes reutilizáveis e design responsivo",
      "Integração fluida com serviços REST",
      "Visualização clara de indicadores-chave",
      "Base preparada para escalar novas vistas",
    ],
    tags: ["TypeScript", "React", "Tailwind CSS", "Spring Boot", "MySQL"],
    actions: [
      { label: "Ver no GitHub", href: "#contacto", variant: "primary" },
      { label: "Demo ao vivo", href: "#contacto", variant: "secondary" },
    ],
    illustrationLabel: "ILLUSTRATIVE UI",
    collapsedTone: "yellow",
    buttonTone: "blue",
  },
  {
    id: "proyecto-panel",
    meta: "FULL STACK · INTERFACE · DADOS",
    title: "Painel Operacional Full Stack",
    shortTitle: "Painel Operacional Full Stack",
    description:
      "Interface operacional ligada a serviços backend para monitorizar estados, consultar registos e agilizar a tomada de decisões diárias.",
    highlights: [
      "Componentes reutilizáveis e design responsivo",
      "Integração fluida com serviços REST",
      "Visualização clara de indicadores-chave",
      "Base preparada para escalar novas vistas",
    ],
    tags: ["TypeScript", "React", "Tailwind CSS", "Spring Boot", "MySQL"],
    actions: [
      { label: "Ver no GitHub", href: "#contacto", variant: "primary" },
      { label: "Demo ao vivo", href: "#contacto", variant: "secondary" },
    ],
    illustrationLabel: "ILLUSTRATIVE UI",
    collapsedTone: "yellow",
    buttonTone: "blue",
  },
];
