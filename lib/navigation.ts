export type NavigationLink = {
  label: string;
  href: string;
  description: string;
};

export type NavigationMenu = {
  label: "Intelligence" | "Product" | "Solutions" | "Learn";
  id: string;
  introduction: string;
  items: NavigationLink[];
};

export const navigationMenus: NavigationMenu[] = [
  {
    label: "Intelligence",
    id: "intelligence",
    introduction: "Practical intelligence that works with your context, not apart from it.",
    items: [
      { label: "Intelligence overview", href: "/brain", description: "See how connected context supports everyday work." },
      { label: "Agents", href: "/brain/agents", description: "Give repeatable responsibilities to a capable digital teammate." },
      { label: "Artifacts", href: "/brain/artifacts", description: "Turn a conversation into something structured and useful." },
      { label: "Skills", href: "/brain/skills", description: "Shape intelligence around the way your team operates." },
      { label: "Cloud agents", href: "/brain/cloud-agents", description: "Delegate focused tasks that can run independently." },
      { label: "Ambient agents", href: "/brain/ambient-agents", description: "Let helpful work happen quietly in the background." },
      { label: "Subagents", href: "/brain/subagents", description: "Break complex assignments into coordinated specialties." },
      { label: "AI workflows", href: "/brain/workflows", description: "Connect decisions and actions into a dependable flow." },
      { label: "Browser automation", href: "/brain/browser-automation", description: "Move browser-based routines forward with less repetition." },
      { label: "Custom apps", href: "/brain/custom-apps", description: "Create purposeful tools from your team’s own ideas." },
      { label: "Max", href: "/brain/max", description: "Explore a more capable way to work through hard problems." },
      { label: "AI notetaker", href: "/brain/ai-notetaker", description: "Keep clear records of conversations and next steps." },
      { label: "Voice", href: "/brain/voice", description: "Capture thoughts and direction without reaching for a keyboard." },
      { label: "Context engine", href: "/brain/context-engine", description: "Ground every response in the work that matters." },
      { label: "Enterprise search", href: "/brain/enterprise-search", description: "Find answers across your organization’s shared knowledge." },
      { label: "AI projects", href: "/brain/projects", description: "Bring intelligent assistance into plans and delivery." },
      { label: "Creative studio", href: "/brain/creative-studio", description: "Develop early ideas into clear creative directions." },
      { label: "Process miner", href: "/solutions/process-miner", description: "Understand how work moves and where it gets stuck." },
    ],
  },
  {
    label: "Product",
    id: "product",
    introduction: "A flexible set of tools for planning, making, and sharing work.",
    items: [
      { label: "Tasks", href: "/features/tasks", description: "Make ownership and next steps easy to see." },
      { label: "Dashboards", href: "/features/dashboards", description: "Bring the signals you need into one clear view." },
      { label: "Kanban board", href: "/features/kanban-board", description: "Move work through stages with a visual flow." },
      { label: "Gantt chart view", href: "/features/gantt-chart-view", description: "Understand timing, dependencies, and the road ahead." },
      { label: "Views", href: "/features/views", description: "Look at the same work in the way that suits you." },
      { label: "Goals", href: "/features/goals", description: "Connect daily progress to a shared destination." },
      { label: "Sprints", href: "/features/sprints", description: "Plan focused cycles and learn from each one." },
      { label: "Chat", href: "/features/chat", description: "Keep conversations close to the work they inform." },
      { label: "Sync-up", href: "/features/sync-up", description: "Make team check-ins shorter and more useful." },
      { label: "Inbox", href: "/features/inbox", description: "Sort updates and decide what deserves attention." },
      { label: "Clips", href: "/features/clips", description: "Share context with quick, clear screen recordings." },
      { label: "Docs", href: "/features/docs", description: "Write, organize, and refine ideas together." },
      { label: "Sheets", href: "/features/sheets", description: "Work with structured information in a familiar format." },
      { label: "Notepad", href: "/features/notepad", description: "Keep a simple place for thoughts and rough notes." },
      { label: "Whiteboards", href: "/features/whiteboards", description: "Give early thinking room to take shape visually." },
      { label: "Mind maps", href: "/features/mind-maps", description: "Connect ideas and explore how they relate." },
      { label: "Knowledge management", href: "/features/knowledge-management", description: "Make useful knowledge easier to maintain and find." },
      { label: "Forms", href: "/features/forms", description: "Collect consistent input without the back-and-forth." },
      { label: "Calendar", href: "/features/calendar", description: "See plans and commitments in the context of time." },
      { label: "Scheduling", href: "/features/scheduling", description: "Find time together with less coordination." },
      { label: "Automations", href: "/features/automations", description: "Let routine handoffs happen reliably on their own." },
      { label: "Project time tracking", href: "/features/project-time-tracking", description: "Understand where effort goes across your projects." },
      { label: "All features", href: "/features", description: "Explore the complete Northstar toolkit." },
      { label: "Integrations", href: "/integrations", description: "Bring the tools you already use into the picture." },
      { label: "Download", href: "/download", description: "Keep Northstar close on your preferred device." },
      { label: "On-demand demo", href: "/on-demand-demo", description: "Take a self-paced look at a more organized workday." },
    ],
  },
  {
    label: "Solutions",
    id: "solutions",
    introduction: "A shared foundation that adapts to different teams and ambitions.",
    items: [
      { label: "Teams overview", href: "/teams", description: "Find a clearer rhythm for any kind of team." },
      { label: "Project management", href: "/teams/project-management", description: "Coordinate scope, timing, and ownership in one place." },
      { label: "Software teams", href: "/teams/software", description: "Move from idea to release with shared technical context." },
      { label: "Operations", href: "/teams/operations", description: "Build reliable processes that are easy to improve." },
      { label: "IT & PMO", href: "/teams/it-pmo", description: "Balance service, governance, and strategic delivery." },
      { label: "Marketing", href: "/teams/marketing", description: "Take campaigns from brief to launch without losing the thread." },
      { label: "Human resources", href: "/teams/human-resources", description: "Create thoughtful employee experiences and clear processes." },
      { label: "Sales", href: "/teams/sales", description: "Keep relationships, follow-ups, and handoffs moving." },
      { label: "Enterprise", href: "/plans/enterprise", description: "Support complex organizations with clarity and control." },
      { label: "Startups", href: "/teams/startup", description: "Build good habits without slowing down a growing team." },
      { label: "Small business suite", href: "/companies/small-business-suite", description: "Run daily operations with fewer disconnected tools." },
      { label: "Nonprofits", href: "/teams/non-profit", description: "Direct more energy toward your mission and community." },
      { label: "Healthcare", href: "/teams/health", description: "Coordinate administrative work with care and consistency." },
      { label: "Education", href: "/teams/education", description: "Bring learning initiatives and operations into alignment." },
      { label: "Creative agencies", href: "/teams/creative-agencies", description: "Give client work and creative thinking a shared home." },
      { label: "Construction", href: "/teams/construction", description: "Keep plans, field updates, and decisions connected." },
      { label: "Industries", href: "/industries", description: "Explore approaches shaped around different kinds of work." },
      { label: "Certified agents", href: "/ai-solutions/certified-agents", description: "Discover trusted expertise for intelligent ways of working." },
    ],
  },
  {
    label: "Learn",
    id: "learn",
    introduction: "Ideas, guidance, and practical support for doing better work together.",
    items: [
      { label: "Videos", href: "/videos", description: "Watch concise lessons on building a better workspace." },
      { label: "Webinars", href: "/webinars", description: "Join thoughtful conversations about modern teamwork." },
      { label: "Blog", href: "/blog", description: "Read original perspectives on work, clarity, and craft." },
      { label: "Customer stories", href: "/customers", description: "See how teams create their own Northstar practices." },
      { label: "Guides", href: "/resources/guides", description: "Work through practical playbooks at your own pace." },
      { label: "Partners", href: "/partners", description: "Find people who can help shape your setup." },
      { label: "Professional services", href: "/professional-services", description: "Get expert guidance for a thoughtful rollout." },
      { label: "Support services", href: "/support-services", description: "Keep your workspace healthy with responsive help." },
      { label: "On-demand demo", href: "/on-demand-demo", description: "Explore the product whenever the time is right." },
    ],
  },
];

export const pricingLink = { label: "Pricing", href: "/pricing" };
export const accountLinks = {
  login: { label: "Log in", href: "/login" },
  signup: { label: "Get started", href: "/signup" },
};

export type FooterGroup = {
  title: string;
  links: Array<Pick<NavigationLink, "label" | "href">>;
};

export const footerGroups: FooterGroup[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Integrations", href: "/integrations" },
      { label: "Templates", href: "/templates" },
      { label: "Download", href: "/download" },
      { label: "Import", href: "/import" },
      { label: "Security", href: "/security" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Videos", href: "/videos" },
      { label: "Webinars", href: "/webinars" },
      { label: "Customer stories", href: "/customers" },
      { label: "Guides", href: "/resources/guides" },
      { label: "Events", href: "/events" },
      { label: "Community", href: "/community" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
      { label: "Brand", href: "/brand" },
      { label: "Research", href: "/research" },
      { label: "Reviews", href: "/reviews" },
      { label: "Partners", href: "/partners" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Compare", href: "/compare" },
      { label: "Professional services", href: "/professional-services" },
      { label: "Support services", href: "/support-services" },
      { label: "On-demand demo", href: "/on-demand-demo" },
      { label: "Contact sales", href: "/contact/contact-sales" },
      { label: "Build progress", href: "/build-progress" },
    ],
  },
];
