import type { TimelineEntry } from "../types";

export const timeline: readonly TimelineEntry[] = [
  {
    side: "left",
    year: "2025",
    milestone: "Modelo de suscripción y accesos",
    period: "FEBRERO 2025 — MARZO 2025",
    role: "Full Stack Developer",
    company: "Rumbo",
    domain: "Lima, Perú · eCommerce / Coworking",
    description:
      "Construí y evolucioné funcionalidades clave de la plataforma e-commerce en Next.js, TypeScript y Tailwind. Desarrollé una landing page de 8 secciones interactivas, conectando interfaz, lógica de negocio y backend. Implementé autenticación con Auth0, middlewares protegidos y redirección por roles, refactoricé el simulador de compra (cálculo de precios, IGV y prorrateo), reforcé el flujo con la pasarela de pagos y la sincronización de suscripciones vía API con Zustand y Axios, y creé vistas administrativas con reportes en CSV.",
    tags: ["Next.js", "TypeScript", "Auth0", "Zustand", "REST APIs"],
    accentColor: "lunar-yellow",
  },
  {
    side: "right",
    year: "2024",
    milestone: "Operación omnicanal en vivo",
    period: "DICIEMBRE 2023 — ABRIL 2024",
    role: "Frontend Developer",
    company: "Securitec",
    domain: "Contrato Temporal · Contact Center",
    description:
      "Contribuí a modernizar el núcleo frontend de su plataforma de contact center omnicanal para gestionar operaciones de voz y mensajería en tiempo real. Evolucioné módulos con código heredado migrando componentes de Vue 2 a Vue 3, gestionando estado con Vuex y Pinia e integrando APIs REST en Python. Refactoricé el Workspace de agentes hacia el nuevo diseño, amplié la personalización del WebChat (marca, colores, horarios y avatares) y desarrollé nuevos nodos de configuración para el IVR (los flujos de respuesta automática por voz/menús telefónicos).",
    tags: ["Vue 3", "TypeScript", "Pinia", "Vuex", "SASS", "REST API"],
    accentColor: "lunar-yellow",
  },
  {
    side: "left",
    year: "2023",
    milestone: "Estandarización y reutilización",
    period: "DICIEMBRE 2022 — JUNIO 2023",
    role: "Frontend Developer",
    company: "Lúcuma Labs",
    domain: "Lima, Perú · JSON-Driven UI",
    description:
      "Participé en el desarrollo frontend en 4 proyectos distintos, para una reconocidad Universidad en Perú: convalidación de carreras, comparador de carreras, quiz vocacional y un gestor de landings interactivas con 7 tipos de landing pages. Construí el gestor bajo una arquitectura JSON-driven en Nuxt 3, Vue y TypeScript con +40 componentes reutilizables, formularios dinámicos validados con VeeValidate y Yup, y un store centralizado con Pinia. Además, conduje entrevistas técnicas y asumí el liderazgo de las nuevas incorporaciones al equipo.",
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
    milestone: "Evolución hacia SaaS escalable",
    period: "MARZO 2021 — SEPTIEMBRE 2022",
    role: "Full Stack Developer",
    company: "Blooz",
    domain: "Lima, Perú · Logística Última Milla",
    description:
      "Impulsé la evolución de una plataforma de logística y micrologística desde un sistema tradicional hacia un entorno SaaS multi-tenant, abarcando frontend, backend y procesos de equipo. Desarrollé componentes reutilizables en Vue y Nuxt con Vuex (incluyendo calculadora de envíos, calificación de repartidores e integración con Google Maps), construí un microservicio en Node.js y Express.js conectado al API de WhatsApp para notificaciones automáticas de pedidos, diseñé prototipos móviles en Figma y desplegué en AWS CloudFront, además de impulsar Scrum, Git Flow, Jira/Confluence, Slack, code reviews, coordinación con un equipo extranjero y entrevistas técnicas para Frontend Developer y Sales Executive.",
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
