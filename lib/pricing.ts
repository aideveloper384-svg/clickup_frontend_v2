export type BillingCycle = "monthly" | "yearly";

export type Plan = {
  id: string;
  name: string;
  monthly: number;
  yearly: number;
  description: string;
  features: string[];
  cta: string;
  href: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    monthly: 0,
    yearly: 0,
    description: "A thoughtful starting point for personal projects and small ideas.",
    features: ["Up to 3 active projects", "Tasks, docs, and chat", "7-day activity history"],
    cta: "Start with Free",
    href: "/signup",
  },
  {
    id: "core",
    name: "Core",
    monthly: 12,
    yearly: 9,
    description: "A clear foundation for small teams building a shared rhythm.",
    features: ["Unlimited active projects", "Timeline and board views", "90-day activity history"],
    cta: "Choose Core",
    href: "/signup",
  },
  {
    id: "business",
    name: "Business",
    monthly: 24,
    yearly: 19,
    description: "Connected planning for teams with more moving parts.",
    features: ["Goals and team dashboards", "Automations and forms", "Northstar intelligence basics"],
    cta: "Choose Business",
    href: "/signup",
    featured: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthly: 39,
    yearly: 31,
    description: "Control, guidance, and flexibility for complex organizations.",
    features: ["Advanced access controls", "Audit-ready activity history", "A dedicated launch partner"],
    cta: "Talk to sales",
    href: "/contact/contact-sales",
  },
  {
    id: "max",
    name: "Max",
    monthly: 69,
    yearly: 55,
    description: "The broadest Northstar toolkit for ambitious, connected work.",
    features: ["Expanded intelligent agents", "Custom workspaces and roles", "Priority research sessions"],
    cta: "Choose Max",
    href: "/signup",
  },
];

export type ComparisonValue = string | boolean;

export type ComparisonRow = {
  label: string;
  values: ComparisonValue[];
};

export const comparisonRows: ComparisonRow[] = [
  { label: "Active projects", values: ["Up to 3", "Unlimited", "Unlimited", "Unlimited", "Unlimited"] },
  { label: "Tasks, docs, and chat", values: [true, true, true, true, true] },
  { label: "Timeline and board views", values: [false, true, true, true, true] },
  { label: "Goals and team dashboards", values: [false, false, true, true, true] },
  { label: "Northstar intelligence", values: [false, false, "Core context", "Organization context", "Organization context"] },
  { label: "Intelligent agents", values: [false, false, "2 included", "5 included", "Expanded access"] },
  { label: "Custom roles and permissions", values: [false, false, false, true, true] },
  { label: "Activity history", values: ["7 days", "90 days", "1 year", "Extended", "Extended"] },
  { label: "Guided workspace setup", values: [false, false, false, true, true] },
  { label: "Support", values: ["Community", "Standard", "Priority", "Dedicated", "Priority"] },
];
