import type { AboutContent } from "../types";

export const about: AboutContent = {
  header: {
    greeting: "Hi,",
    name: "I'm Argie Rincón",
    subtitle:
      "Full Stack Java Developer with a background in Business Administration, focused on building software centered on solving real problems.",
    badge: "5 years of experience",
    imageAlt: "Illustration of Argie Rincón working at her desk",
  },
  trajectory: {
    chip: "Career",
    intro: [
      { text: "I have been designing and developing", strong: true },
      {
        text: " functional digital products for 5 years, connecting business logic with a smooth user experience; combining process analysis and strategic organization with web development, implementing architectures tailored to each project's needs, and building Java APIs with Spring Boot alongside interactive interfaces in React and Vue, always aiming for each delivery to be maintainable and, above all, useful to its users.",
      },
    ],
    projects: [
      {
        text: "I took part in the development and evolution of more than 21 projects, across enterprise solutions and personal initiatives",
        strong: true,
      },
      {
        text: ", ranging from logistics systems that migrated to multi-tenant SaaS models, e-commerce platforms, and omnichannel contact centers, to web applications and landing managers for universities.",
      },
    ],
    leadership: [
      {
        text: "Throughout my career I have contributed both to technical implementation and to agile workflows and process optimization. In addition, ",
      },
      {
        text: "I have led technical interviews and taken on the technical leadership",
        strong: true,
      },
      {
        text: " of new team members, providing them with continuous support in their tasks.",
      },
    ],
    chips: ["+21 Projects", "Technical leadership", "Continuous learning"],
    galleryAria: "Featured projects gallery",
  },
  personal: {
    chip: "My personal side",
    intro: [
      { text: "I am passionate about creating", strong: true },
      {
        text: ", starting from a specific need, grounding ideas, and executing the necessary steps until the solution becomes a product that adds tangible value. ",
      },
      {
        text: "I believe planning is essential, but taking action is what truly turns a plan into results.",
        strong: true,
      },
    ],
    galleryAria: "Personal side gallery",
    story: [
      {
        text: "In my personal life, I am a loving wife and an artist.",
        strong: true,
      },
      {
        text: " Beyond code, I keep expressing my creativity by designing and knitting unique garments, building and performing characters in theater, and, from time to time, playing my favorite songs on the flute. And to slow down and reconnect with my purpose, meditation and mindfulness spaces have become my favorite tools.",
      },
    ],
    skills: [
      {
        text: "Thanks to Theatrical Improvisation and Mindfulness",
        strong: true,
      },
      {
        text: " I have incorporated new skills that I now apply daily in my personal and professional life, such as ",
      },
      { text: "co-creation and active listening", strong: true },
      { text: ", and above all " },
      { text: "calm", strong: true },
      { text: " in changing environments." },
    ],
  },
  closing: {
    goal: "My goal is to help you turn ideas and business needs into digital products ready to hit the market and create value from day one.",
    ctaTitle: "Let's start building your project today!",
    ctaButton: "Let's talk!",
  },
  projectSlideAlts: [
    "CoderPlace social network",
    "End-to-end logistics platform",
    "Electoral transparency and informed voting platform",
    "Order manager for last-mile logistics",
    "Route manager for last-mile logistics",
    "Dynamic landing generator",
    "Web portal for a university institution",
    "Omnichannel contact center platform",
    "E-commerce platform for a coworking space",
    "Timer for exercise and mindfulness sessions",
    "Looping audio segments for listening practice",
    "App to show a daily motivational quote",
  ],
  personalSlideAlts: [
    "Knitting and designing garments by hand",
    "Preparing scripts and theater characters",
    "Practicing meditation and mindfulness",
  ],
};
