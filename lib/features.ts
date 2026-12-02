export type FeatureGroupId = "projects" | "communication" | "knowledge" | "time";

export type FeatureCapability = {
  title: string;
  description: string;
};

export type FeatureFaq = {
  question: string;
  answer: string;
};

export type Feature = {
  slug: string;
  group: FeatureGroupId;
  name: string;
  tagline: string;
  heroTitle: string;
  heroDescription: string;
  visual: {
    label: string;
    title: string;
    items: [string, string, string];
    footer: string;
  };
  capabilities: [FeatureCapability, FeatureCapability, FeatureCapability];
  replaces: [string, string, string];
  faqs: [FeatureFaq, FeatureFaq, FeatureFaq];
  related: [string, string];
  ctaTitle: string;
  ctaDescription: string;
};

export const featureGroups: Array<{
  id: FeatureGroupId;
  name: string;
  title: string;
  description: string;
  slugs: string[];
}> = [
  {
    id: "projects",
    name: "Projects",
    title: "Turn ambition into a plan people can follow.",
    description: "Shape the work, choose a useful perspective, and keep progress connected to the outcome.",
    slugs: ["tasks", "dashboards", "kanban-board", "gantt-chart-view", "views", "goals", "sprints"],
  },
  {
    id: "communication",
    name: "Communication",
    title: "Make every conversation easier to place.",
    description: "Share updates, questions, and decisions without separating them from the work they concern.",
    slugs: ["chat", "sync-up", "inbox", "clips"],
  },
  {
    id: "knowledge",
    name: "Knowledge",
    title: "Give thinking a place to become useful.",
    description: "Move from rough ideas to structured information and durable team knowledge without losing context.",
    slugs: ["docs", "sheets", "notepad", "whiteboards", "mind-maps", "knowledge-management", "forms"],
  },
  {
    id: "time",
    name: "Time",
    title: "Use time with more intention.",
    description: "Coordinate schedules, understand effort, and let dependable routines run without constant attention.",
    slugs: ["calendar", "scheduling", "automations", "project-time-tracking"],
  },
];

export const features: Record<string, Feature> = {
  tasks: {
    slug: "tasks",
    group: "projects",
    name: "Tasks",
    tagline: "Clear ownership for every next step.",
    heroTitle: "Give every next step a clear home.",
    heroDescription: "Northstar Tasks connect action to context, so ownership is obvious, priorities stay grounded, and the reason behind the work never gets lost.",
    visual: { label: "Launch checklist", title: "This week, made clear", items: ["Shape the opening story", "Review the working prototype", "Share the team readout"], footer: "Three owners · one shared direction" },
    capabilities: [
      { title: "Ownership with context", description: "Pair every action with its brief, relevant files, and the conversation that shaped it." },
      { title: "Priorities that explain themselves", description: "Use meaningful status, timing, and effort signals instead of an unexplained wall of urgency." },
      { title: "Progress without the chase", description: "See work move in real time and spend check-ins making decisions rather than collecting updates." },
    ],
    replaces: ["Scattered personal to-do lists", "Status-tracking spreadsheets", "Handoff messages without a home"],
    faqs: [
      { question: "Can a task hold more than a title?", answer: "Yes. A task can carry its brief, owner, timing, discussion, and supporting knowledge so the next person has the full picture." },
      { question: "Can I organize tasks by project?", answer: "Yes. Group actions around projects, outcomes, or teams, then use Views to choose the perspective that helps you work." },
      { question: "Are tasks useful for personal work?", answer: "They are. Start with a simple list and add timing, context, or collaboration only when those details become useful." },
    ],
    related: ["views", "goals"],
    ctaTitle: "Give your next step a little more clarity.",
    ctaDescription: "Begin with one meaningful task and build a plan that explains itself as it grows.",
  },
  dashboards: {
    slug: "dashboards",
    group: "projects",
    name: "Dashboards",
    tagline: "A useful read on the work ahead.",
    heroTitle: "See the signals, not the noise.",
    heroDescription: "Northstar Dashboards bring progress, workload, and decisions into a composed view that helps teams understand where to look next.",
    visual: { label: "Studio pulse", title: "A week at a glance", items: ["Launch readiness · 72%", "Open decisions · 03", "Team capacity · balanced"], footer: "Signals arranged around your priorities" },
    capabilities: [
      { title: "Compose your perspective", description: "Arrange the measures and lists that answer your team’s real questions, not a generic reporting template." },
      { title: "Read change as it happens", description: "Keep summaries connected to live work so the picture updates without another reporting ritual." },
      { title: "Share a common starting point", description: "Give reviews a consistent frame while leaving room to inspect the work behind every signal." },
    ],
    replaces: ["Manually assembled weekly reports", "Disconnected metric snapshots", "Meetings devoted to reading numbers aloud"],
    faqs: [
      { question: "Can different teams have different dashboards?", answer: "Yes. Each team can emphasize the signals that matter to its work while sharing a consistent underlying source of truth." },
      { question: "Can I investigate a surprising number?", answer: "Yes. Dashboards are a starting point for understanding, with a path back to the tasks and plans behind the summary." },
      { question: "Do dashboards require a data specialist?", answer: "No. Begin with a small set of useful signals and refine the composition as your team learns what supports better decisions." },
    ],
    related: ["goals", "views"],
    ctaTitle: "Make your next review more useful.",
    ctaDescription: "Start with three signals your team trusts and let the dashboard grow from there.",
  },
  "kanban-board": {
    slug: "kanban-board",
    group: "projects",
    name: "Kanban board",
    tagline: "A visible flow from start to finish.",
    heroTitle: "Make work flow visible, one stage at a time.",
    heroDescription: "Northstar Kanban boards turn delivery into a shared visual rhythm, helping teams spot congestion, protect focus, and move work deliberately.",
    visual: { label: "Editorial flow", title: "From idea to published", items: ["Drafting · 04", "In review · 02", "Ready to share · 06"], footer: "A bottleneck seen early is easier to solve" },
    capabilities: [
      { title: "Stages with shared meaning", description: "Name the phases your team actually uses so a card’s location says something useful about its state." },
      { title: "Focus through gentle limits", description: "Notice when too much is in motion and finish what matters before opening another thread." },
      { title: "Smoother handoffs", description: "Keep the brief, owner, and latest decision attached as work crosses from one stage to another." },
    ],
    replaces: ["Sticky-note walls no one can find", "Columns in disconnected spreadsheets", "Repeated questions about what is blocked"],
    faqs: [
      { question: "Can we choose our own stages?", answer: "Yes. Build a flow that reflects your process, from a simple three-stage board to a more detailed handoff sequence." },
      { question: "Does a board work beyond software?", answer: "Yes. Editorial, hiring, operations, and client work all benefit when their stages and blockers become visible." },
      { question: "Can the same work appear elsewhere?", answer: "Yes. Use other Views when a list, timeline, or calendar would be more useful without duplicating the underlying work." },
    ],
    related: ["sprints", "views"],
    ctaTitle: "Give your work a flow you can see.",
    ctaDescription: "Map one real process and discover where a clearer stage could make the next handoff easier.",
  },
  "gantt-chart-view": {
    slug: "gantt-chart-view",
    group: "projects",
    name: "Gantt chart view",
    tagline: "Timing, dependencies, and the road ahead.",
    heroTitle: "Turn timing into a shared understanding.",
    heroDescription: "Northstar Gantt charts reveal how work fits together over time, making dependencies and schedule changes easier to discuss before they become surprises.",
    visual: { label: "Release path", title: "A sequence everyone can see", items: ["Research · May 06–10", "Prototype · May 13–20", "Pilot · May 21–24"], footer: "One shift updates the conversation, not just the chart" },
    capabilities: [
      { title: "Dependencies made legible", description: "Show which pieces rely on others and understand the consequence of an early delay." },
      { title: "Changes without the rebuild", description: "Adjust timing while keeping the sequence and its supporting context connected." },
      { title: "Milestones with meaning", description: "Mark the moments that matter and connect them to the work required to reach them." },
    ],
    replaces: ["Static timeline diagrams", "Schedule versions passed around as attachments", "Dependency knowledge held by one person"],
    faqs: [
      { question: "Is a Gantt view only for large projects?", answer: "No. It is useful whenever sequence matters, even for a short launch or a small team coordinating a handful of dependent steps." },
      { question: "Can I show milestones?", answer: "Yes. Mark important outcomes alongside the timed work so the schedule communicates both activity and destination." },
      { question: "What happens when timing changes?", answer: "Update the plan in one place so everyone can discuss the new sequence and its impact with the same information." },
    ],
    related: ["calendar", "tasks"],
    ctaTitle: "Make the road ahead easier to read.",
    ctaDescription: "Map one sequence of work and give every dependency a visible place in the conversation.",
  },
  views: {
    slug: "views",
    group: "projects",
    name: "Views",
    tagline: "The same work through the right lens.",
    heroTitle: "One body of work. More than one way to see it.",
    heroDescription: "Northstar Views let each person choose the perspective that helps them think, while the team keeps one connected version of the work.",
    visual: { label: "One plan, three lenses", title: "Choose what helps right now", items: ["List · details and ownership", "Board · flow and blockers", "Timeline · sequence and timing"], footer: "Different perspectives, never duplicate work" },
    capabilities: [
      { title: "Switch without starting over", description: "Move between structured perspectives while preserving the same owners, updates, and supporting context." },
      { title: "Filter for a focused answer", description: "Narrow the work by a meaningful question instead of making a separate copy for every audience." },
      { title: "Share the useful lens", description: "Save a perspective for a team ritual so everyone arrives at the same organized starting point." },
    ],
    replaces: ["Duplicate lists for different audiences", "One rigid layout for every kind of work", "Manual reshuffling before each meeting"],
    faqs: [
      { question: "Do views create separate copies?", answer: "No. Views are different ways to understand the same work, so an update in one perspective remains visible in the others." },
      { question: "Can I save a filtered view?", answer: "Yes. Keep a useful combination of layout and filters close for recurring reviews or focused personal work." },
      { question: "Which view should I start with?", answer: "Choose the one that answers your immediate question: a list for detail, a board for flow, or a timeline for sequence." },
    ],
    related: ["kanban-board", "dashboards"],
    ctaTitle: "Find the perspective that helps you think.",
    ctaDescription: "Keep one connected plan and let every teammate approach it with a useful lens.",
  },
  goals: {
    slug: "goals",
    group: "projects",
    name: "Goals",
    tagline: "Daily work connected to a destination.",
    heroTitle: "Keep the reason for the work in view.",
    heroDescription: "Northstar Goals connect projects to intended outcomes, helping teams make better tradeoffs and understand what their effort is meant to change.",
    visual: { label: "Team direction", title: "Make research easier to use", items: ["Build the shared library", "Create the contribution ritual", "Review adoption together"], footer: "The outcome stays visible beside the activity" },
    capabilities: [
      { title: "Outcomes before activity", description: "Describe the change you want to create, then organize the work that can plausibly deliver it." },
      { title: "Progress with a story", description: "Pair movement with context so a percentage never has to explain the whole situation on its own." },
      { title: "Better everyday tradeoffs", description: "Use a shared destination to decide what deserves attention and what can wait." },
    ],
    replaces: ["Strategy documents forgotten after kickoff", "Targets detached from daily work", "Updates that report activity without impact"],
    faqs: [
      { question: "What makes a useful Northstar goal?", answer: "A useful goal describes an outcome people can understand and influence, with enough clarity to guide choices about the work." },
      { question: "Can several projects support one goal?", answer: "Yes. Connect related efforts to a shared destination without forcing every project into the same structure." },
      { question: "How often should we review goals?", answer: "Choose a rhythm that fits the work. A regular, thoughtful review is more useful than constant score watching." },
    ],
    related: ["dashboards", "tasks"],
    ctaTitle: "Give the work a destination worth remembering.",
    ctaDescription: "Write one clear outcome and connect the next meaningful step toward it.",
  },
  sprints: {
    slug: "sprints",
    group: "projects",
    name: "Sprints",
    tagline: "Focused cycles with room to learn.",
    heroTitle: "Give each iteration a useful beginning and end.",
    heroDescription: "Northstar Sprints help teams choose a realistic scope, protect a shared cadence, and turn each finished cycle into a better next one.",
    visual: { label: "Cycle 08", title: "A focused two weeks", items: ["Committed · 09 actions", "In motion · 04 actions", "Learnings · 02 notes"], footer: "A cadence for delivery, reflection, and adjustment" },
    capabilities: [
      { title: "Scope with intention", description: "Choose a coherent body of work and make the tradeoffs visible before the cycle begins." },
      { title: "A cadence everyone understands", description: "Keep timing, priorities, and current state in one place throughout the iteration." },
      { title: "Learning built into the finish", description: "Carry observations and unresolved questions forward instead of letting them vanish at the deadline." },
    ],
    replaces: ["Cycle-planning spreadsheets", "Scope decisions buried in meeting notes", "Retrospective ideas lost after the call"],
    faqs: [
      { question: "Do sprints have to last two weeks?", answer: "No. Choose a cadence that gives your team enough time to deliver something meaningful and learn from the result." },
      { question: "Can scope change during a sprint?", answer: "Yes, when the change is intentional. Make the tradeoff visible so the team understands what enters, what leaves, and why." },
      { question: "Can non-engineering teams use sprints?", answer: "Yes. Any team can use a bounded cycle to focus delivery and create a regular moment for reflection." },
    ],
    related: ["kanban-board", "goals"],
    ctaTitle: "Give your next cycle a clearer shape.",
    ctaDescription: "Choose a focused scope, set a humane cadence, and leave room to learn at the finish.",
  },
  chat: {
    slug: "chat",
    group: "communication",
    name: "Chat",
    tagline: "Conversation with its context intact.",
    heroTitle: "Keep the conversation close to the work.",
    heroDescription: "Northstar Chat gives questions, ideas, and decisions a natural place beside the plan, making discussion easier to follow and easier to act on.",
    visual: { label: "Launch studio", title: "A discussion with a next step", items: ["Avery · The opening feels right now", "Jordan · I added the final example", "Decision · Ready for the pilot"], footer: "From a useful exchange to a visible decision" },
    capabilities: [
      { title: "Spaces with a purpose", description: "Organize conversation around teams and projects so the reason for the channel is easy to remember." },
      { title: "Decisions you can find", description: "Keep the conclusion visible rather than letting it disappear beneath the next dozen messages." },
      { title: "A natural path to action", description: "Connect follow-through to the discussion without copying the context into a separate tool." },
    ],
    replaces: ["Project questions scattered across private messages", "Decisions lost in fast-moving channels", "Follow-ups copied into disconnected lists"],
    faqs: [
      { question: "Can chat stay focused on a project?", answer: "Yes. Give each project a purposeful conversation space so its questions and decisions remain easy to place." },
      { question: "How do we keep track of decisions?", answer: "Make the conclusion explicit and connect it to the work, rather than relying on someone to remember which thread contained it." },
      { question: "Does chat replace every meeting?", answer: "Not every meeting. It can handle many quick exchanges while leaving synchronous time for discussion that benefits from being together." },
    ],
    related: ["inbox", "docs"],
    ctaTitle: "Give your next project conversation a home.",
    ctaDescription: "Start with one purposeful channel and keep the path from discussion to action clear.",
  },
  "sync-up": {
    slug: "sync-up",
    group: "communication",
    name: "Sync-up",
    tagline: "A better rhythm for sharing where things stand.",
    heroTitle: "Make check-ins shorter, clearer, and worth having.",
    heroDescription: "Northstar Sync-up gathers thoughtful updates around the work itself, helping teams stay aligned without turning every check-in into a calendar event.",
    visual: { label: "Thursday sync", title: "Three things worth sharing", items: ["Moved · Pilot brief is ready", "Next · Review the onboarding path", "Blocked · Need a final owner"], footer: "Use the meeting for the conversation that remains" },
    capabilities: [
      { title: "Updates with structure", description: "Use a simple rhythm for progress, next steps, and obstacles without prescribing how people write." },
      { title: "Time zones with breathing room", description: "Let teammates contribute when they can think clearly instead of forcing one moment onto every calendar." },
      { title: "Meetings with a better purpose", description: "Arrive with the context already shared and reserve live time for nuance, choices, and support." },
    ],
    replaces: ["Daily status meetings with little discussion", "Long update emails", "Repeated requests for a quick progress note"],
    faqs: [
      { question: "Is Sync-up asynchronous?", answer: "It can be. Teammates can contribute useful updates at different times while preserving a shared rhythm and clear expectations." },
      { question: "Can we still meet in person?", answer: "Yes. Sync-up prepares the context so live conversation can focus on obstacles and decisions rather than recitation." },
      { question: "What makes a good update?", answer: "Name what changed, what comes next, and where help would matter. Short and specific is usually more useful than comprehensive." },
    ],
    related: ["chat", "calendar"],
    ctaTitle: "Give your next check-in some breathing room.",
    ctaDescription: "Share the context thoughtfully and save everyone’s time together for what truly needs it.",
  },
  inbox: {
    slug: "inbox",
    group: "communication",
    name: "Inbox",
    tagline: "Attention, sorted with intention.",
    heroTitle: "Decide what deserves your attention.",
    heroDescription: "Northstar Inbox gathers relevant changes and requests into a calm triage space, helping you respond deliberately and return to focused work.",
    visual: { label: "Your attention", title: "A calmer morning queue", items: ["Review · One decision requested", "Mention · Research question", "Watching · Pilot is ready"], footer: "Clear the queue, not your entire morning" },
    capabilities: [
      { title: "A queue with priorities", description: "Separate direct requests from general awareness so the most human needs rise naturally." },
      { title: "Small actions in the moment", description: "Respond, save for later, or clear an update without losing your place in the wider work." },
      { title: "Awareness on your terms", description: "Choose what earns a notification and let the rest remain available when you want context." },
    ],
    replaces: ["Unread counts that never become decisions", "Notifications scattered across unrelated tools", "Manual lists of messages to revisit"],
    faqs: [
      { question: "Can I control what reaches Inbox?", answer: "Yes. Follow the work that matters to you and adjust notification choices as your role and attention change." },
      { question: "Can I save something for later?", answer: "Yes. Keep a deliberate later queue instead of leaving everything unread as a reminder system." },
      { question: "Does Inbox include every project update?", answer: "It should include what is relevant to you, not every possible event. The aim is useful awareness rather than total noise." },
    ],
    related: ["chat", "notepad"],
    ctaTitle: "Make room for attention that matters.",
    ctaDescription: "Start with a smaller, clearer queue and let focused work take back the rest of the day.",
  },
  clips: {
    slug: "clips",
    group: "communication",
    name: "Clips",
    tagline: "Show the context that is hard to type.",
    heroTitle: "Show the context words leave out.",
    heroDescription: "Northstar Clips make it easy to explain a visual idea, walk through a problem, or share a thoughtful update with voice and motion beside the work.",
    visual: { label: "Prototype walkthrough", title: "A two-minute explanation", items: ["01 · The opening interaction", "02 · Where the flow changes", "03 · One question for review"], footer: "A shared visual starting point, available when needed" },
    capabilities: [
      { title: "Explain the whole picture", description: "Pair what is on screen with your voice so emphasis and nuance do not get flattened into text." },
      { title: "Give feedback a location", description: "Keep the walkthrough beside the design or task it concerns instead of in a separate message chain." },
      { title: "Let people watch when ready", description: "Share enough context to remove a meeting while giving teammates control over their attention." },
    ],
    replaces: ["Long descriptions of visual problems", "Meetings called just to share a screen", "Screen recordings detached from their purpose"],
    faqs: [
      { question: "When is a clip better than a message?", answer: "A clip helps when placement, sequence, or tone would take too long to explain accurately in text." },
      { question: "Can clips support design review?", answer: "Yes. Walk through the current direction, name the decision you need, and keep the resulting feedback connected." },
      { question: "Do teammates need to watch immediately?", answer: "No. Clips preserve context for a time that suits the viewer, making them useful across schedules and time zones." },
    ],
    related: ["whiteboards", "chat"],
    ctaTitle: "Show what you mean, once.",
    ctaDescription: "Replace one difficult explanation with a clear walkthrough your team can revisit.",
  },
  docs: {
    slug: "docs",
    group: "knowledge",
    name: "Docs",
    tagline: "Living writing connected to action.",
    heroTitle: "Write the thinking that moves work forward.",
    heroDescription: "Northstar Docs give briefs, decisions, and shared knowledge a durable home beside the projects they guide.",
    visual: { label: "Project brief", title: "A simpler way to launch", items: ["Purpose · Make the idea understandable", "Audience · Thoughtful small teams", "Decision · Start with one useful ritual"], footer: "Writing, discussion, and next steps in one place" },
    capabilities: [
      { title: "Structure for clear thinking", description: "Use headings, lists, and purposeful sections to make a document easy to scan and easier to use." },
      { title: "Discussion beside the draft", description: "Resolve questions where the relevant sentence lives instead of separating feedback from its context." },
      { title: "A path from words to work", description: "Connect decisions and actions directly to the document so the plan remains alive after publication." },
    ],
    replaces: ["Briefs stranded in personal folders", "Feedback detached from the current draft", "Final documents that never lead to action"],
    faqs: [
      { question: "Can docs stay connected to tasks?", answer: "Yes. Keep the brief beside the actions it informs so changes in direction remain visible to the people delivering them." },
      { question: "Are docs suitable for team knowledge?", answer: "Yes. A document can be a one-time brief or a living page for practices, decisions, and shared understanding." },
      { question: "Can I start with a rough draft?", answer: "Absolutely. Capture the thinking first, then add structure and collaborators as the idea becomes clearer." },
    ],
    related: ["knowledge-management", "notepad"],
    ctaTitle: "Give your next idea a useful page.",
    ctaDescription: "Start with the question, shape the thinking, and keep the resulting action close by.",
  },
  sheets: {
    slug: "sheets",
    group: "knowledge",
    name: "Sheets",
    tagline: "Structured information with its story attached.",
    heroTitle: "Structure information without losing its story.",
    heroDescription: "Northstar Sheets organize the details teams need to compare and maintain while keeping the surrounding purpose and decisions within reach.",
    visual: { label: "Research catalog", title: "Evidence with context", items: ["Interview 014 · Onboarding", "Interview 015 · Planning", "Interview 016 · Handoffs"], footer: "Rows for structure, notes for understanding" },
    capabilities: [
      { title: "Fields for consistent detail", description: "Give recurring information a clear shape so teammates can enter and compare it with confidence." },
      { title: "Useful ways to sort", description: "Arrange the same information around a new question without maintaining another version." },
      { title: "Context beyond the cell", description: "Keep notes and related work nearby when a value needs more explanation than a field can hold." },
    ],
    replaces: ["Unlabeled spreadsheets with hidden logic", "Copies made for every new sorting question", "Structured lists separated from their source notes"],
    faqs: [
      { question: "What belongs in a Northstar sheet?", answer: "Use sheets for recurring structured information such as research records, content inventories, vendor details, or lightweight trackers." },
      { question: "Can I preserve notes beside structured data?", answer: "Yes. The goal is to keep useful structure without separating the information from its human context." },
      { question: "Can teammates maintain a sheet together?", answer: "Yes. Shared fields and a common source make ongoing maintenance clearer than reconciling separate copies." },
    ],
    related: ["forms", "docs"],
    ctaTitle: "Give your information a clearer shape.",
    ctaDescription: "Start with the fields you understand today and let the structure evolve with the questions you ask.",
  },
  notepad: {
    slug: "notepad",
    group: "knowledge",
    name: "Notepad",
    tagline: "A quiet place for unfinished thoughts.",
    heroTitle: "Make room for thoughts before they become plans.",
    heroDescription: "Northstar Notepad is a low-pressure place for observations, outlines, and small reminders that deserve a home before they deserve a project.",
    visual: { label: "Loose thoughts", title: "Thursday, between meetings", items: ["Ask about the quieter onboarding path", "Sketch a better first-run example", "Revisit the note from Avery"], footer: "No structure required until structure helps" },
    capabilities: [
      { title: "Capture without ceremony", description: "Write the thought before choosing its category, owner, or destination." },
      { title: "A personal working rhythm", description: "Keep small observations close without forcing them into the team’s shared structure too early." },
      { title: "Ready when the idea grows", description: "Move a useful thought into a document or task when it earns a wider audience." },
    ],
    replaces: ["Thoughts scattered across paper scraps", "Draft messages written only to save text", "Personal notes with no path into shared work"],
    faqs: [
      { question: "Is Notepad for private drafting?", answer: "It is designed as a personal thinking space where you can develop an idea before deciding what to share." },
      { question: "Can a note become something more structured?", answer: "Yes. When a thought becomes a brief or an action, move it into the appropriate shared context." },
      { question: "Do notes need tags and folders?", answer: "Only if those habits help you. The core experience is deliberately simple so capture never becomes administration." },
    ],
    related: ["docs", "inbox"],
    ctaTitle: "Keep the thought. Skip the ceremony.",
    ctaDescription: "Give your next unfinished idea a quiet place to wait until it is ready for more.",
  },
  whiteboards: {
    slug: "whiteboards",
    group: "knowledge",
    name: "Whiteboards",
    tagline: "Visual thinking without the tidy-up session.",
    heroTitle: "Give ideas room to connect.",
    heroDescription: "Northstar Whiteboards help teams arrange possibilities, map systems, and think spatially before turning the strongest direction into structured work.",
    visual: { label: "Discovery canvas", title: "Where might this idea lead?", items: ["People · needs and motivations", "Process · moments that matter", "Possibilities · directions to test"], footer: "A shared canvas for the shape of the problem" },
    capabilities: [
      { title: "Space for nonlinear thought", description: "Place ideas near one another, explore relationships, and change the arrangement as understanding grows." },
      { title: "A canvas for everyone", description: "Let teammates contribute their perspective without forcing the discussion into a speaking order." },
      { title: "From possibility to plan", description: "Carry the chosen direction into tasks and documents without redrawing the entire workshop." },
    ],
    replaces: ["Workshop walls photographed and forgotten", "Static diagrams that resist collaboration", "Visual notes separated from the resulting project"],
    faqs: [
      { question: "When should I use a whiteboard instead of a doc?", answer: "Choose a whiteboard when relationships, position, and spatial exploration will help the group think more clearly." },
      { question: "Can remote teammates contribute together?", answer: "Yes. A shared canvas lets different perspectives appear in the same visual space without passing control around." },
      { question: "Can a whiteboard become a plan?", answer: "Yes. Connect the chosen ideas to structured work so the transition from exploration to delivery remains visible." },
    ],
    related: ["mind-maps", "clips"],
    ctaTitle: "Give the next big question some space.",
    ctaDescription: "Start with one open canvas and let the relationships point toward a plan.",
  },
  "mind-maps": {
    slug: "mind-maps",
    group: "knowledge",
    name: "Mind maps",
    tagline: "A clear path from one idea to many.",
    heroTitle: "Follow an idea from the center outward.",
    heroDescription: "Northstar Mind maps help you explore branches of a question, organize emerging themes, and see where a broad idea becomes specific.",
    visual: { label: "Idea map", title: "Better team onboarding", items: ["Belonging · people and rituals", "Context · decisions and history", "Practice · tools and expectations"], footer: "Branches for exploration, connections for understanding" },
    capabilities: [
      { title: "Branch without losing the center", description: "Explore a subject in every direction while keeping the original question visible." },
      { title: "Organize as you learn", description: "Move and group branches when patterns emerge instead of committing to an outline too early." },
      { title: "Turn branches into beginnings", description: "Use the clearest paths as the foundation for documents, goals, or actionable work." },
    ],
    replaces: ["Overly linear brainstorming notes", "Idea lists with no visible relationships", "Diagrams that become obsolete once planning starts"],
    faqs: [
      { question: "How is a mind map different from a whiteboard?", answer: "A mind map emphasizes branching relationships from a central idea, while a whiteboard offers more open-ended spatial arrangement." },
      { question: "Can I reorganize branches later?", answer: "Yes. The structure can evolve as you discover better groupings and relationships between ideas." },
      { question: "Are mind maps useful for planning?", answer: "They are useful for exploring the territory before planning, then identifying the themes that deserve structured action." },
    ],
    related: ["whiteboards", "goals"],
    ctaTitle: "Start with one idea and see where it goes.",
    ctaDescription: "Give every branch a place, then turn the strongest direction into something actionable.",
  },
  "knowledge-management": {
    slug: "knowledge-management",
    group: "knowledge",
    name: "Knowledge management",
    tagline: "Shared understanding that stays useful.",
    heroTitle: "Make what your team knows easier to find.",
    heroDescription: "Northstar Knowledge management brings practices, decisions, and institutional memory into an intentional system that can grow without becoming a graveyard.",
    visual: { label: "Team library", title: "Start with what you need to know", items: ["How we make launch decisions", "A guide to our research practice", "The current operating rhythm"], footer: "Useful knowledge, maintained in the flow of work" },
    capabilities: [
      { title: "A library with a point of view", description: "Organize knowledge around how people look for it, not the team structure that happened to create it." },
      { title: "Ownership without bureaucracy", description: "Make responsibility for keeping a page useful visible without adding a heavy governance process." },
      { title: "Knowledge beside practice", description: "Connect guidance to current projects so learning and doing remain part of the same environment." },
    ],
    replaces: ["Folder trees only their creator understands", "Outdated wikis with no clear ownership", "Repeated explanations in private messages"],
    faqs: [
      { question: "How should we structure our knowledge?", answer: "Begin with the questions people repeatedly ask and organize around those needs before attempting to catalog everything." },
      { question: "How do we prevent stale content?", answer: "Give important pages clear ownership and review them as practices change, rather than launching an occasional cleanup campaign." },
      { question: "Can project documents become shared knowledge?", answer: "Yes. Preserve the useful decision or lesson in a durable place while retaining its connection to the original work." },
    ],
    related: ["docs", "sheets"],
    ctaTitle: "Build a library people actually use.",
    ctaDescription: "Start with the answers your team needs most and give them a durable, maintainable home.",
  },
  forms: {
    slug: "forms",
    group: "knowledge",
    name: "Forms",
    tagline: "Better input from the very beginning.",
    heroTitle: "Start with the right information, every time.",
    heroDescription: "Northstar Forms give requests a clear front door, helping contributors provide what the team needs without a long introductory exchange.",
    visual: { label: "Creative request", title: "A useful brief from the start", items: ["What are we making?", "Who is it for?", "What would success change?"], footer: "Clear questions create more actionable requests" },
    capabilities: [
      { title: "Questions with a purpose", description: "Ask only what helps the next person understand, prioritize, or act on the request." },
      { title: "A consistent front door", description: "Give every contributor the same clear starting point while keeping the experience easy to complete." },
      { title: "Input ready for work", description: "Bring responses into the surrounding process with their context intact instead of retyping the brief." },
    ],
    replaces: ["Requests sent as incomplete messages", "Repeated follow-up questions for basic details", "Responses copied manually into another tracker"],
    faqs: [
      { question: "What makes a good request form?", answer: "Use a small number of purposeful questions that make the request understandable and the next action easier." },
      { question: "Can different teams use different forms?", answer: "Yes. Each process can have a front door suited to its information needs while sharing a consistent experience." },
      { question: "Do responses need to be re-entered?", answer: "No. Keep submitted information connected to the work so the team can act without duplicating the brief." },
    ],
    related: ["sheets", "automations"],
    ctaTitle: "Give your next request a better beginning.",
    ctaDescription: "Ask the few questions that matter and let every response arrive ready to use.",
  },
  calendar: {
    slug: "calendar",
    group: "time",
    name: "Calendar",
    tagline: "Plans seen in the context of time.",
    heroTitle: "See the work and the time it needs.",
    heroDescription: "Northstar Calendar brings milestones, tasks, and shared moments into one temporal view, helping teams make plans that respect the days available.",
    visual: { label: "Week 24", title: "A week with some breathing room", items: ["Tuesday · Prototype review", "Wednesday · Focus morning", "Friday · Pilot readout"], footer: "Commitments and focused time in the same picture" },
    capabilities: [
      { title: "Work in its temporal context", description: "Understand what lands when and how commitments relate to the rest of the week." },
      { title: "Space for focused effort", description: "See the open stretches worth protecting instead of treating every empty hour as available." },
      { title: "Changes the team can follow", description: "Move a commitment with its context attached so everyone understands the new shape of the plan." },
    ],
    replaces: ["Project dates separated from personal calendars", "Static schedules copied into weekly messages", "Planning that ignores the need for focus"],
    faqs: [
      { question: "Can calendar show project milestones?", answer: "Yes. See important project moments alongside the work and shared commitments that surround them." },
      { question: "Does Calendar support focused time?", answer: "Yes. Make focused blocks visible so availability reflects the time needed to complete thoughtful work." },
      { question: "Can timing change without a new plan?", answer: "Yes. Adjust the commitment in place and keep its brief, owner, and related work connected." },
    ],
    related: ["scheduling", "gantt-chart-view"],
    ctaTitle: "Make a plan that respects the week.",
    ctaDescription: "Bring your next commitment into view and leave enough room for the work it requires.",
  },
  scheduling: {
    slug: "scheduling",
    group: "time",
    name: "Scheduling",
    tagline: "Less correspondence, more useful time together.",
    heroTitle: "Find time without the calendar correspondence.",
    heroDescription: "Northstar Scheduling helps people offer clear availability and choose a useful time without the long chain of alternatives and time-zone translations.",
    visual: { label: "Research conversation", title: "Three times that could work", items: ["Tuesday · 10:30", "Wednesday · 14:00", "Thursday · 09:00"], footer: "Clear choices, visible time zones, fewer messages" },
    capabilities: [
      { title: "Availability with boundaries", description: "Offer times that support your working rhythm instead of exposing every open corner of the calendar." },
      { title: "Time zones made explicit", description: "Give every participant a clear local understanding before anyone commits." },
      { title: "The context arrives too", description: "Attach the purpose and preparation to the invitation so the time together starts with intent." },
    ],
    replaces: ["Email threads proposing one time at a time", "Manual time-zone calculations", "Invitations without an agenda or purpose"],
    faqs: [
      { question: "Can I limit the times people choose?", answer: "Yes. Offer a deliberate set of options that fits your availability and protects the rest of your working rhythm." },
      { question: "How are time zones handled?", answer: "Present times clearly for each participant so nobody needs to calculate the difference independently." },
      { question: "Can an invitation include preparation?", answer: "Yes. Add the purpose and relevant context so everyone understands how to make the conversation useful." },
    ],
    related: ["calendar", "sync-up"],
    ctaTitle: "Spend less time arranging the conversation.",
    ctaDescription: "Offer a few thoughtful options and let the invitation carry the context with it.",
  },
  automations: {
    slug: "automations",
    group: "time",
    name: "Automations",
    tagline: "Dependable routines without the repeated effort.",
    heroTitle: "Let the routine steps happen on cue.",
    heroDescription: "Northstar Automations turn familiar triggers into consistent action, giving teams a reliable process while keeping people in charge of the decisions that matter.",
    visual: { label: "A simple rule", title: "When review is complete", items: ["Listen · Status changes to ready", "Respond · Notify the project channel", "Continue · Create the launch checklist"], footer: "A clear trigger, a useful response, no repeated setup" },
    capabilities: [
      { title: "Rules people can read", description: "Describe triggers and responses in familiar language so the process is easy to inspect and improve." },
      { title: "Consistency without rigidity", description: "Handle the repeatable steps while leaving judgment, exceptions, and final decisions with your team." },
      { title: "Handoffs that arrive on time", description: "Move information and ownership forward when a real change occurs rather than when someone remembers." },
    ],
    replaces: ["Manual reminders to move routine work", "Process steps remembered only by habit", "Copy-and-paste handoffs between stages"],
    faqs: [
      { question: "What should I automate first?", answer: "Choose a frequent, low-judgment step with a clear trigger and a predictable result, such as notifying a channel when review is ready." },
      { question: "Can people still handle exceptions?", answer: "Yes. Automation should support the routine while leaving room for people to inspect, override, and improve the process." },
      { question: "Are automation rules easy to understand?", answer: "They are written around readable triggers and responses so teammates can see what happens and why." },
    ],
    related: ["forms", "tasks"],
    ctaTitle: "Give one routine a reliable rhythm.",
    ctaDescription: "Start with a small, predictable step and let your team keep its attention for the interesting work.",
  },
  "project-time-tracking": {
    slug: "project-time-tracking",
    group: "time",
    name: "Project time tracking",
    tagline: "A clearer understanding of where effort goes.",
    heroTitle: "Understand effort without turning work into surveillance.",
    heroDescription: "Northstar Project time tracking helps teams learn how effort maps to projects and outcomes, supporting better estimates while respecting the people doing the work.",
    visual: { label: "Project effort", title: "A useful picture of this week", items: ["Discovery · 8h 30m", "Making · 16h 15m", "Review · 5h 45m"], footer: "Patterns for planning, not scores for people" },
    capabilities: [
      { title: "Effort with a purpose", description: "Connect time to the project and type of work so the record answers a practical planning question." },
      { title: "Patterns over pressure", description: "Look for trends that improve estimation and staffing instead of reducing a person’s week to a score." },
      { title: "Better future conversations", description: "Use evidence from previous work to discuss scope, support, and realistic expectations." },
    ],
    replaces: ["Timesheets disconnected from project purpose", "Estimates based only on memory", "Utilization reporting without human context"],
    faqs: [
      { question: "Is time tracking meant to measure productivity?", answer: "No. It is meant to improve understanding of effort and planning, not to rank people or reduce creative work to hours." },
      { question: "Can time be grouped by project?", answer: "Yes. Connect entries to their project and purpose so the resulting picture is useful for future decisions." },
      { question: "How can this improve estimates?", answer: "Compare past expectations with observed patterns, then discuss the reasons before choosing the next realistic scope." },
    ],
    related: ["dashboards", "calendar"],
    ctaTitle: "Plan the next project with better context.",
    ctaDescription: "Understand where effort goes and use that knowledge to make more humane, realistic plans.",
  },
};

export const allFeatures = Object.values(features);

export function getFeature(slug: string) {
  return allFeatures.find((feature) => feature.slug === slug);
}

export function getFeatureGroup(id: FeatureGroupId) {
  return featureGroups.find((group) => group.id === id)!;
}
