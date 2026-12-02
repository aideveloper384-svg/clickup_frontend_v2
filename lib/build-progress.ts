export type PromptStatus = "pending" | "in_progress" | "done";

export type BuildPrompt = {
  id: number;
  title: string;
  description: string;
  status: PromptStatus;
};

export const buildPrompts: BuildPrompt[] = [
  {
    id: 0,
    title: "Establish the Next.js foundation",
    description: "Set up the App Router, TypeScript, Tailwind CSS, shared layout, and verification workflow.",
    status: "done",
  },
  {
    id: 1,
    title: "Build shared site navigation",
    description: "Create the reusable navigation and footer for the public site.",
    status: "done",
  },
  {
    id: 2,
    title: "Migrate the home route",
    description: "Develop the permanent home page with original Northstar content.",
    status: "done",
  },
  {
    id: 3,
    title: "Migrate pricing and feature routes",
    description: "Build original pricing, grouped FAQs, demo request, and sales contact experiences.",
    status: "done",
  },
  {
    id: 4,
    title: "Build the feature directory and detail routes",
    description: "Create the grouped feature directory and 22 individually authored feature pages.",
    status: "done",
  },
  {
    id: 5,
    title: "Extend the feature catalog",
    description: "Add original smaller-capability entries to the feature directory and dynamic routes.",
    status: "done",
  },
  {
    id: 6,
    title: "Migrate team and industry routes",
    description: "Add solution pages for teams, companies, and industries.",
    status: "pending",
  },
  {
    id: 7,
    title: "Migrate template routes",
    description: "Create the template collection and individual template pages.",
    status: "pending",
  },
  {
    id: 8,
    title: "Migrate contact routes",
    description: "Add the sales contact and demo request experiences without authentication.",
    status: "pending",
  },
  {
    id: 9,
    title: "Migrate integration routes",
    description: "Build the integration directory and integration detail pages.",
    status: "pending",
  },
  {
    id: 10,
    title: "Migrate editorial routes",
    description: "Move the blog collection and article pages into the App Router.",
    status: "pending",
  },
  {
    id: 11,
    title: "Migrate customer and media routes",
    description: "Add customer stories, videos, and webinars using original content.",
    status: "pending",
  },
  {
    id: 12,
    title: "Migrate resource routes",
    description: "Build resource, guide, report, and partner collections.",
    status: "pending",
  },
  {
    id: 13,
    title: "Migrate comparison routes",
    description: "Create comparison collections and detail pages with independent copy.",
    status: "pending",
  },
  {
    id: 14,
    title: "Migrate company and event routes",
    description: "Add company, career, community, press, research, and event pages.",
    status: "pending",
  },
  {
    id: 15,
    title: "Migrate service routes",
    description: "Add professional services, support services, and product release pages.",
    status: "pending",
  },
  {
    id: 16,
    title: "Migrate policy routes",
    description: "Create original policy and accessibility pages without imported legal content.",
    status: "pending",
  },
  {
    id: 17,
    title: "Complete final quality checks",
    description: "Verify routes, accessibility, responsive layouts, and the production build.",
    status: "pending",
  },
];
