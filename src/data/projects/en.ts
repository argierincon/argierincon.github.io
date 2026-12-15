import type { ProjectItem } from "../types";

export const projects: readonly ProjectItem[] = [
  {
    id: "proyecto-inventario",
    meta: "INDUSTRIAL SYSTEMS · WEB · BACKEND",
    title: "Inventory and Process Manager",
    shortTitle: "Inventory Manager",
    description:
      "Automation of stock flows and industrial shrinkage control. A robust transactional system designed for manufacturing plants with real-time synchronization and advanced reporting.",
    highlights: [
      "Real-time shrinkage and stock control",
      "Clean architecture with Spring Boot and JPA",
      "Analytics panel for operational efficiency",
      "REST API documented with OpenAPI / Swagger",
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
      { label: "View on GitHub", href: "#contacto", variant: "primary" },
      { label: "Live demo", href: "#contacto", variant: "secondary" },
    ],
    illustrationLabel: "ILLUSTRATIVE UI",
    collapsedTone: "sheet",
    buttonTone: "red",
  },
  {
    id: "proyecto-reservas",
    meta: "BACKEND · APIs · ARCHITECTURE",
    title: "Booking and Scheduling API",
    shortTitle: "Booking and Scheduling API",
    description:
      "Backend service designed to manage availability, shifts, and bookings with consistent business validations and clear endpoint documentation.",
    highlights: [
      "Availability and concurrency control",
      "Modular and maintainable architecture",
      "Data validation and structured error handling",
      "Containerization ready for test and production environments",
    ],
    tags: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Docker"],
    actions: [
      { label: "View on GitHub", href: "#contacto", variant: "primary" },
    ],
    illustrationLabel: "ILLUSTRATIVE UI",
    collapsedTone: "sheet",
    buttonTone: "red",
  },
  {
    id: "proyecto-panel",
    meta: "FULL STACK · INTERFACE · DATA",
    title: "Full Stack Operations Dashboard",
    shortTitle: "Full Stack Operations Dashboard",
    description:
      "Operational interface connected to backend services to monitor statuses, query records, and speed up daily decision-making.",
    highlights: [
      "Reusable components and responsive design",
      "Seamless integration with REST services",
      "Clear visualization of key indicators",
      "Foundation ready to scale new views",
    ],
    tags: ["TypeScript", "React", "Tailwind CSS", "Spring Boot", "MySQL"],
    actions: [
      { label: "View on GitHub", href: "#contacto", variant: "primary" },
      { label: "Live demo", href: "#contacto", variant: "secondary" },
    ],
    illustrationLabel: "ILLUSTRATIVE UI",
    collapsedTone: "yellow",
    buttonTone: "blue",
  },
  {
    id: "proyecto-panel",
    meta: "FULL STACK · INTERFACE · DATA",
    title: "Full Stack Operations Dashboard",
    shortTitle: "Full Stack Operations Dashboard",
    description:
      "Operational interface connected to backend services to monitor statuses, query records, and speed up daily decision-making.",
    highlights: [
      "Reusable components and responsive design",
      "Seamless integration with REST services",
      "Clear visualization of key indicators",
      "Foundation ready to scale new views",
    ],
    tags: ["TypeScript", "React", "Tailwind CSS", "Spring Boot", "MySQL"],
    actions: [
      { label: "View on GitHub", href: "#contacto", variant: "primary" },
      { label: "Live demo", href: "#contacto", variant: "secondary" },
    ],
    illustrationLabel: "ILLUSTRATIVE UI",
    collapsedTone: "yellow",
    buttonTone: "blue",
  },
];
