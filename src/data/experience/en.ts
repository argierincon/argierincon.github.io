import type { TimelineEntry } from "../types";

export const timeline: readonly TimelineEntry[] = [
  {
    side: "left",
    year: "2025",
    milestone: "Subscription model and access control",
    period: "FEBRUARY 2025 — MARCH 2025",
    role: "Full Stack Developer",
    company: "Rumbo",
    domain: "Lima, Peru · eCommerce / Coworking",
    description:
      "I built and evolved key features of the e-commerce platform in Next.js, TypeScript, and Tailwind. I developed an 8-section interactive landing page, connecting the UI, business logic, and backend. I implemented Auth0 authentication, protected middlewares, and role-based redirects, refactored the purchase simulator (price calculation, VAT, and proration), strengthened the flow with the payment gateway and subscription synchronization via API using Zustand and Axios, and created admin views with CSV reports.",
    tags: ["Next.js", "TypeScript", "Auth0", "Zustand", "REST APIs"],
    accentColor: "lunar-yellow",
  },
  {
    side: "right",
    year: "2024",
    milestone: "Live omnichannel operation",
    period: "DECEMBER 2023 — APRIL 2024",
    role: "Frontend Developer",
    company: "Securitec",
    domain: "Temporary Contract · Contact Center",
    description:
      "I helped modernize the frontend core of its omnichannel contact center platform to manage voice and messaging operations in real time. I evolved legacy modules by migrating components from Vue 2 to Vue 3, managing state with Vuex and Pinia, and integrating REST APIs in Python. I refactored the agent Workspace to the new design, expanded WebChat customization (branding, colors, schedules, and avatars), and developed new configuration nodes for the IVR (automatic voice-response/phone-menu flows).",
    tags: ["Vue 3", "TypeScript", "Pinia", "Vuex", "SASS", "REST API"],
    accentColor: "lunar-yellow",
  },
  {
    side: "left",
    year: "2023",
    milestone: "Standardization and reuse",
    period: "DECEMBER 2022 — JUNE 2023",
    role: "Frontend Developer",
    company: "Lúcuma Labs",
    domain: "Lima, Peru · JSON-Driven UI",
    description:
      "I took part in frontend development across 4 different projects for a well-known university in Peru: degree validation, degree comparison, a vocational quiz, and an interactive landing manager with 7 types of landing pages. I built the manager on a JSON-driven architecture in Nuxt 3, Vue, and TypeScript with 40+ reusable components, dynamic forms validated with VeeValidate and Yup, and a centralized Pinia store. I also conducted technical interviews and led the onboarding of new team members.",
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
    milestone: "Evolution toward scalable SaaS",
    period: "MARCH 2021 — SEPTEMBER 2022",
    role: "Full Stack Developer",
    company: "Blooz",
    domain: "Lima, Peru · Last-Mile Logistics",
    description:
      "I drove the evolution of a logistics and micro-logistics platform from a traditional system to a multi-tenant SaaS environment, spanning frontend, backend, and team processes. I developed reusable components in Vue and Nuxt with Vuex (including a shipping calculator, courier rating, and Google Maps integration), built a microservice in Node.js and Express.js connected to the WhatsApp API for automatic order notifications, designed mobile prototypes in Figma, and deployed to AWS CloudFront. I also promoted Scrum, Git Flow, Jira/Confluence, Slack, code reviews, coordination with an international team, and technical interviews for Frontend Developer and Sales Executive roles.",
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
