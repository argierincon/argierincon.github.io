import type { ProjectItem } from "../types";

export const projects: readonly ProjectItem[] = [
  {
    id: "proyecto-inventario",
    meta: "SISTEMAS INDUSTRIALES · WEB · BACKEND",
    title: "Gestor de Inventario y Procesos",
    shortTitle: "Gestor de Inventario",
    description:
      "Automatización de flujos de stock y control de mermas industriales. Sistema transaccional robusto diseñado para plantas de manufactura con sincronización en tiempo real y reportería avanzada.",
    highlights: [
      "Control de merma y stock en tiempo real",
      "Arquitectura limpia con Spring Boot y JPA",
      "Panel analítico de eficiencia operativa",
      "API REST documentada con OpenAPI / Swagger",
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
      { label: "Ver en GitHub", href: "#contacto", variant: "primary" },
      { label: "Demo en vivo", href: "#contacto", variant: "secondary" },
    ],
    illustrationLabel: "ILLUSTRATIVE UI",
    collapsedTone: "sheet",
    buttonTone: "red",
  },
  {
    id: "proyecto-reservas",
    meta: "BACKEND · APIS · ARQUITECTURA",
    title: "API de Reservas y Turnos",
    shortTitle: "API de Reservas y Turnos",
    description:
      "Servicio backend diseñado para gestionar disponibilidad, turnos y reservas con validaciones de negocio consistentes y documentación clara de endpoints.",
    highlights: [
      "Control de disponibilidad y concurrencia",
      "Arquitectura modular y mantenible",
      "Validación de datos y manejo estructurado de errores",
      "Contenerización lista para entornos de prueba y producción",
    ],
    tags: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Docker"],
    actions: [
      { label: "Ver en GitHub", href: "#contacto", variant: "primary" },
    ],
    illustrationLabel: "ILLUSTRATIVE UI",
    collapsedTone: "sheet",
    buttonTone: "red",
  },
  {
    id: "proyecto-panel",
    meta: "FULL STACK · INTERFAZ · DATOS",
    title: "Panel Operativo Full Stack",
    shortTitle: "Panel Operativo Full Stack",
    description:
      "Interfaz operativa conectada a servicios backend para monitorear estados, consultar registros y agilizar la toma de decisiones diarias.",
    highlights: [
      "Componentes reutilizables y diseño responsive",
      "Integración fluida con servicios REST",
      "Visualización clara de indicadores clave",
      "Base preparada para escalar nuevas vistas",
    ],
    tags: ["TypeScript", "React", "Tailwind CSS", "Spring Boot", "MySQL"],
    actions: [
      { label: "Ver en GitHub", href: "#contacto", variant: "primary" },
      { label: "Demo en vivo", href: "#contacto", variant: "secondary" },
    ],
    illustrationLabel: "ILLUSTRATIVE UI",
    collapsedTone: "yellow",
    buttonTone: "blue",
  },
  {
    id: "proyecto-panel",
    meta: "FULL STACK · INTERFAZ · DATOS",
    title: "Panel Operativo Full Stack",
    shortTitle: "Panel Operativo Full Stack",
    description:
      "Interfaz operativa conectada a servicios backend para monitorear estados, consultar registros y agilizar la toma de decisiones diarias.",
    highlights: [
      "Componentes reutilizables y diseño responsive",
      "Integración fluida con servicios REST",
      "Visualización clara de indicadores clave",
      "Base preparada para escalar nuevas vistas",
    ],
    tags: ["TypeScript", "React", "Tailwind CSS", "Spring Boot", "MySQL"],
    actions: [
      { label: "Ver en GitHub", href: "#contacto", variant: "primary" },
      { label: "Demo en vivo", href: "#contacto", variant: "secondary" },
    ],
    illustrationLabel: "ILLUSTRATIVE UI",
    collapsedTone: "yellow",
    buttonTone: "blue",
  },
];
