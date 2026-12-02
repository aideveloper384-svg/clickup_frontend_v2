export type CatalogFeature = {
  slug: string;
  name: string;
  parentSlug: string;
  summary: string;
  heroTitle: string;
  paragraphs: [string, string];
  bullets: [string, string, string];
};

export const catalogFeatures: CatalogFeature[] = [
  {
    slug: "custom-fields",
    name: "Custom fields",
    parentSlug: "tasks",
    summary: "Keep the details your own process depends on.",
    heroTitle: "Keep the details your process depends on.",
    paragraphs: [
      "Custom fields let a task carry information that matters to your team, whether that is a campaign channel, a review stage, or a client reference. The work stays recognizable instead of being forced into somebody else’s template.",
      "Choose a small set of fields that answer recurring questions and make them part of the shared workflow. A little structure can make sorting, handoffs, and reporting much more natural.",
    ],
    bullets: ["Add meaningful text, choice, or date details", "Use consistent fields across related work", "Filter for the questions your team asks often"],
  },
  {
    slug: "custom-statuses",
    name: "Custom statuses",
    parentSlug: "tasks",
    summary: "Name the moments that matter in your workflow.",
    heroTitle: "Give every stage a name your team understands.",
    paragraphs: [
      "Custom statuses describe progress in the language of the people doing the work. An editorial team might use Fact check, while an operations team might need Awaiting approval before anything can move.",
      "Shared names make a board or list easier to read at a glance. They also make handoffs clearer because everyone understands what a status requires and what should happen next.",
    ],
    bullets: ["Reflect the real stages of a process", "Clarify when work is ready for its next owner", "Keep reporting consistent across a team"],
  },
  {
    slug: "tags",
    name: "Tags",
    parentSlug: "tasks",
    summary: "Add a flexible layer of meaning across projects.",
    heroTitle: "Add a flexible layer of meaning.",
    paragraphs: [
      "Tags connect work that shares a theme without forcing it into the same project or hierarchy. Use them for a research topic, a customer segment, a seasonal initiative, or any thread worth following.",
      "Because tags are lightweight, they can evolve as the work changes. Add one when a pattern emerges and use it to bring the relevant pieces together when you need a wider view.",
    ],
    bullets: ["Connect related work across projects", "Create flexible themes outside the hierarchy", "Filter for a topic without making a duplicate list"],
  },
  {
    slug: "priorities",
    name: "Priorities",
    parentSlug: "tasks",
    summary: "Make the order of work easier to understand.",
    heroTitle: "Make the order of work easier to understand.",
    paragraphs: [
      "Priorities help teammates see what needs attention first without treating every task as equally urgent. A shared scale creates a faster starting point for planning and for the inevitable tradeoffs.",
      "Use priority alongside timing and project context rather than in isolation. The best choice is not always the loudest label; it is the action that best supports the outcome right now.",
    ],
    bullets: ["Use a shared scale for relative urgency", "Sort focused lists around what comes first", "Revisit priority when the surrounding plan changes"],
  },
  {
    slug: "dependencies",
    name: "Dependencies",
    parentSlug: "gantt-chart-view",
    summary: "Make the space between tasks explicit.",
    heroTitle: "Make the space between tasks explicit.",
    paragraphs: [
      "Dependencies show when one action relies on another, turning hidden sequence into shared understanding. They help a team see why a delay matters and which pieces can still move independently.",
      "Use them for genuine relationships rather than drawing connections everywhere. A small, accurate map makes scheduling and risk conversations far more useful than a tangled diagram.",
    ],
    bullets: ["Show which work is waiting and why", "Understand the effect of a timing change", "Find independent work that can continue"],
  },
  {
    slug: "milestones",
    name: "Milestones",
    parentSlug: "gantt-chart-view",
    summary: "Mark the moments that give a project direction.",
    heroTitle: "Mark the moments that give a project direction.",
    paragraphs: [
      "Milestones make important outcomes visible on the path of a project. They can represent a pilot, a decision, a delivery, or any moment that gives the surrounding work a shared reference point.",
      "Unlike another ordinary task, a milestone helps the team talk about progress toward a meaningful moment. Keep its purpose clear and connect the work required to reach it.",
    ],
    bullets: ["Highlight meaningful delivery and decision points", "Connect milestones to the work that supports them", "Use them in timelines and project reviews"],
  },
  {
    slug: "checklists",
    name: "Checklists",
    parentSlug: "tasks",
    summary: "Keep small steps attached to the bigger action.",
    heroTitle: "Keep the small steps attached to the bigger action.",
    paragraphs: [
      "Checklists break a task into the few details that make it complete. They are useful for review steps, launch essentials, or any sequence that should remain lightweight rather than becoming more tasks.",
      "The list stays beside the brief and owner, so nobody needs to reconstruct the requirements from memory. Tick items off as the work moves and leave a clear record of what remains.",
    ],
    bullets: ["Capture small completion steps in one place", "Keep quality checks beside the main action", "See what remains without opening another project"],
  },
  {
    slug: "reminders",
    name: "Reminders",
    parentSlug: "inbox",
    summary: "Bring the right work back at the right time.",
    heroTitle: "Bring the right work back at the right time.",
    paragraphs: [
      "Reminders give a task or decision a deliberate future moment without keeping it in the front of your mind. Choose when it would be useful to revisit and let the workspace bring it back.",
      "A good reminder is a prompt for action, not another source of constant noise. Use a meaningful time and keep the surrounding context attached so the return feels effortless.",
    ],
    bullets: ["Choose a useful moment to revisit work", "Keep the original task and context attached", "Clear or reschedule as plans evolve"],
  },
  {
    slug: "proofs",
    name: "Proofs",
    parentSlug: "clips",
    summary: "Turn review into a clear path to approval.",
    heroTitle: "Turn review into a clear path to approval.",
    paragraphs: [
      "Proofs give reviewers a focused place to examine a piece of work and respond with specific feedback. The current version, the requested changes, and the approval decision remain part of the same story.",
      "Use a proof when a comment needs to refer to the work itself rather than a vague description in a message. Clear review context reduces repetition and helps everyone recognize the final decision.",
    ],
    bullets: ["Gather feedback around the current version", "Keep requested changes specific and visible", "Record approval beside the work reviewed"],
  },
  {
    slug: "portfolios",
    name: "Portfolios",
    parentSlug: "dashboards",
    summary: "See the health of every project in one place.",
    heroTitle: "See every project as part of a wider picture.",
    paragraphs: [
      "Portfolios gather related projects into a view that supports coordination across a team or program. They make it easier to compare progress, timing, and ownership without opening every project separately.",
      "Use the wider view to notice shared risks and competing demands, then move into a project when its details need attention. The summary stays connected to the real work beneath it.",
    ],
    bullets: ["Compare related projects in one view", "Spot shared timing or capacity concerns", "Move from a summary into the underlying project"],
  },
  {
    slug: "time-estimates",
    name: "Time estimates",
    parentSlug: "project-time-tracking",
    summary: "Give plans a realistic starting point.",
    heroTitle: "Give plans a realistic starting point.",
    paragraphs: [
      "Time estimates make assumptions about effort visible while a project is still taking shape. They help teams discuss scope, compare pieces of work, and notice when a plan asks for more time than it allows.",
      "Treat an estimate as a thoughtful forecast rather than a promise. Compare it with experience later and use the difference to make the next plan more informed and humane.",
    ],
    bullets: ["Make effort assumptions explicit", "Compare estimated effort across a plan", "Learn from differences without assigning blame"],
  },
  {
    slug: "timesheets",
    name: "Timesheets",
    parentSlug: "project-time-tracking",
    summary: "Keep a useful record of project effort.",
    heroTitle: "Keep a useful record of project effort.",
    paragraphs: [
      "Timesheets organize time entries into a reviewable record for a person, project, or period. They provide a practical reference for planning, client work, and understanding where effort went.",
      "Keep the purpose clear and the entry process proportionate. A timesheet should support better project conversations, not turn every hour into a performance judgment.",
    ],
    bullets: ["Review effort by project and period", "Keep entries connected to their purpose", "Use records for planning rather than surveillance"],
  },
  {
    slug: "guests",
    name: "Guests",
    parentSlug: "docs",
    summary: "Bring outside perspective into the right room.",
    heroTitle: "Bring outside perspective into the right room.",
    paragraphs: [
      "Guests let clients, partners, or collaborators contribute to selected work without receiving the keys to the entire workspace. Their presence can be deliberate, limited, and connected to a clear purpose.",
      "Share the document, project, or discussion that needs their perspective and explain what kind of input would help. A well-scoped invitation keeps collaboration open and the rest of the workspace private.",
    ],
    bullets: ["Invite targeted external collaboration", "Limit access to the relevant shared work", "Keep guest contributions in the project context"],
  },
  {
    slug: "permissions",
    name: "Permissions",
    parentSlug: "knowledge-management",
    summary: "Let access reflect responsibility.",
    heroTitle: "Let access reflect responsibility.",
    paragraphs: [
      "Permissions define what different people can see and change within a shared workspace. Clear roles help teammates participate confidently while protecting material that needs a narrower audience.",
      "Start with the simplest structure that matches real responsibilities. Review exceptions as teams and projects change so access remains understandable instead of becoming an accidental maze.",
    ],
    bullets: ["Match viewing and editing to real roles", "Protect sensitive knowledge and settings", "Review access as responsibilities change"],
  },
  {
    slug: "authentication",
    name: "Authentication",
    parentSlug: "knowledge-management",
    summary: "A clear starting point for workspace access.",
    heroTitle: "Make workspace access clear from the start.",
    paragraphs: [
      "Authentication is the process of confirming that someone is who they claim to be before opening a shared workspace. On this marketing site, the concept is explained without implementing accounts or collecting credentials.",
      "A future product implementation should make access straightforward for legitimate members and resilient against unwanted entry. Clear recovery and access reviews are part of that foundation.",
    ],
    bullets: ["Confirm identity before granting workspace access", "Support clear membership and recovery practices", "Explain the concept without collecting credentials here"],
  },
  {
    slug: "single-sign-on",
    name: "Single sign-on",
    parentSlug: "knowledge-management",
    summary: "One familiar door into shared work.",
    heroTitle: "One familiar door into shared work.",
    paragraphs: [
      "Single sign-on lets members use an organization’s established identity provider to access connected tools. It can reduce repeated sign-in steps while giving administrators a consistent place to manage membership.",
      "This page describes the product concept only; no identity connection is implemented here. A real rollout should include clear ownership, recovery options, and a deliberate offboarding process.",
    ],
    bullets: ["Use an organization’s established identity flow", "Align access with central membership management", "Plan for recovery and timely offboarding"],
  },
  {
    slug: "templates",
    name: "Templates",
    parentSlug: "docs",
    summary: "Begin with a structure worth reusing.",
    heroTitle: "Begin with a structure worth reusing.",
    paragraphs: [
      "Templates preserve a useful starting point for repeated documents and projects. They can hold the prompts, sections, or initial tasks that help a team begin with consistency instead of a blank page.",
      "A good template leaves room for judgment. Start with the pieces that genuinely repeat, then let each team adapt the rest to the particular problem in front of it.",
    ],
    bullets: ["Reuse purposeful sections and prompts", "Keep repeated processes consistent", "Adapt the structure to each new piece of work"],
  },
  {
    slug: "integrations",
    name: "Integrations",
    parentSlug: "automations",
    summary: "Keep specialized tools within the flow.",
    heroTitle: "Keep specialized tools within the flow.",
    paragraphs: [
      "Integrations connect Northstar with other tools that serve a specific purpose in your workflow. They can bring useful events or information closer to the plan without requiring another manual handoff.",
      "Choose connections that solve a real coordination problem and make their behavior understandable. The aim is not to connect everything; it is to reduce the gaps that slow the team down.",
    ],
    bullets: ["Bring useful external events into the workflow", "Reduce repetitive copying between systems", "Keep each connection purposeful and inspectable"],
  },
  {
    slug: "connected-search",
    name: "Connected search",
    parentSlug: "knowledge-management",
    summary: "Find the thread across connected work.",
    heroTitle: "Find the thread across connected work.",
    paragraphs: [
      "Connected search looks across the plans, documents, and conversations a person is allowed to access. It helps someone locate a decision or reference without remembering exactly where it was stored.",
      "Useful results should provide enough context to recognize the right answer and enough permission awareness to protect private work. Search becomes a way back into understanding, not just a list of matching words.",
    ],
    bullets: ["Search across connected project knowledge", "Recognize results through surrounding context", "Respect the access boundaries of each result"],
  },
  {
    slug: "api",
    name: "API",
    parentSlug: "automations",
    summary: "Build on the work your team already shares.",
    heroTitle: "Build on the work your team already shares.",
    paragraphs: [
      "An API gives developers a structured way to read or change workspace information from another system. It can support a purposeful internal tool, a reporting flow, or a connection that the standard interface does not provide.",
      "Good integrations begin with a narrow use case and clear responsibility for credentials and data. This page introduces the concept without issuing keys or exposing a live endpoint.",
    ],
    bullets: ["Design focused connections around real needs", "Handle credentials and data with clear ownership", "Use predictable structures for custom workflows"],
  },
  {
    slug: "emails",
    name: "Emails",
    parentSlug: "inbox",
    summary: "Give email a useful place in the workflow.",
    heroTitle: "Give email a useful place in the workflow.",
    paragraphs: [
      "Email connections can bring an external request or update into the place where the team will act on it. The message retains its source while becoming part of a clearer shared process.",
      "Use this bridge for conversations that genuinely belong beside the work, rather than copying every newsletter into a project. A deliberate path from message to action keeps both spaces calmer.",
    ],
    bullets: ["Turn relevant external messages into shared input", "Keep the source context beside the follow-up", "Avoid filling projects with unrelated email noise"],
  },
  {
    slug: "reporting",
    name: "Reporting",
    parentSlug: "dashboards",
    summary: "Turn project activity into understanding.",
    heroTitle: "Turn project activity into understanding.",
    paragraphs: [
      "Reporting brings selected activity and outcomes into a format that helps a team review its work. A useful report answers a question about progress, capacity, or delivery instead of merely presenting more numbers.",
      "Begin with the decision the report should support and choose only the evidence that informs it. Keep a path back to the underlying work so interpretation never loses its context.",
    ],
    bullets: ["Frame reports around a practical question", "Choose signals that support a real decision", "Keep summaries connected to underlying work"],
  },
  {
    slug: "everything-view",
    name: "Everything view",
    parentSlug: "views",
    summary: "Bring the wider picture into one view.",
    heroTitle: "Bring the wider picture into one view.",
    paragraphs: [
      "Everything view gathers work across projects into one place for a broader review. It is useful when you want to understand your commitments without opening each project in turn.",
      "Filters keep the wide view from becoming overwhelming. Narrow by owner, timing, or status to turn a large body of work into a focused answer about what needs attention.",
    ],
    bullets: ["Review work across project boundaries", "Filter the broad picture into a useful queue", "Open the original project when more context helps"],
  },
  {
    slug: "wikis",
    name: "Wikis",
    parentSlug: "knowledge-management",
    summary: "Give lasting knowledge a lasting home.",
    heroTitle: "Give lasting knowledge a lasting home.",
    paragraphs: [
      "Wikis organize durable team knowledge into connected pages that can be maintained as practices evolve. They are a natural home for operating guides, decisions, and the context new teammates repeatedly need.",
      "Give important pages clear ownership and a place in the wider library. A small, cared-for body of knowledge is more valuable than a sprawling archive nobody trusts.",
    ],
    bullets: ["Connect durable pages in a shared library", "Assign ownership for important guidance", "Revise knowledge as team practices change"],
  },
  {
    slug: "spreadsheets",
    name: "Spreadsheets",
    parentSlug: "sheets",
    summary: "Work with rows, columns, and context.",
    heroTitle: "Work with rows, columns, and context.",
    paragraphs: [
      "Spreadsheets provide a familiar grid for information that benefits from comparison and consistent fields. They are useful for lightweight catalogs, inventories, and structured working notes.",
      "Keep the grid connected to the project or knowledge it describes. Rows and columns become more useful when the people reading them can also understand where the information came from.",
    ],
    bullets: ["Organize recurring details in a familiar grid", "Sort information around changing questions", "Keep source notes and project context nearby"],
  },
];

export function getCatalogFeature(slug: string) {
  return catalogFeatures.find((feature) => feature.slug === slug);
}
