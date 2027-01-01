export type ProductivityCategory =
  | "project-management"
  | "note-taking"
  | "time-tracking"
  | "automation"
  | "communication"
  | "ai-productivity";

export interface ProductivityTool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProductivityCategory;
  tags: string[];
  url: string;
  affiliateUrl?: string;
  pricing: "free" | "freemium" | "paid";
  featured: boolean;
  logo: string;
  domain?: string;
  pros?: string[];
  cons?: string[];
  useCases?: string[];
  lastReviewed?: string;
  startingPrice?: string;
  priceCurrency?: string;
  status?: "active" | "rebranded" | "acquired" | "shutdown";
}

export const PRODUCTIVITY_CATEGORIES: Record<ProductivityCategory, { label: string; emoji: string; description: string; gradient: string; guide?: string }> = {
  "project-management": { label: "Project Management", emoji: "📋", description: "Plan, assign, and track work so teams hit deadlines and nothing slips through the cracks.", gradient: "from-teal-600/30 to-cyan-800/40", guide: "Project management tools help teams plan tasks, assign responsibilities, set deadlines, and track progress across projects of any size. They are best for teams that need shared visibility into who is working on what and when deliverables are due. Look for tools with multiple view options (list, board, timeline), integrations with your communication stack, and the right balance of power and simplicity for your team's workflow." },
  "note-taking": { label: "Notes & Knowledge", emoji: "📝", description: "Capture ideas, build a second brain, and turn notes into structured knowledge.", gradient: "from-cyan-600/30 to-teal-800/40", guide: "Note-taking and knowledge management tools help you capture ideas, organize information, and build a searchable knowledge base for yourself or your team. They are ideal for writers, researchers, and teams that need a central place for documentation, meeting notes, and institutional knowledge. Prioritize tools with powerful search, flexible organization (folders, tags, or links), and real-time collaboration for shared workspaces." },
  "time-tracking": { label: "Time Tracking", emoji: "⏱️", description: "Know where your time goes, bill clients accurately, and identify your most productive hours.", gradient: "from-teal-600/30 to-emerald-800/40", guide: "Time tracking tools record how you and your team spend working hours, enabling accurate client billing, productivity analysis, and project cost estimation. They are essential for freelancers billing by the hour, agencies managing client projects, and managers who need visibility into team utilization. Look for tools with one-click timers, automatic time capture, and reporting that breaks down hours by project, client, and team member." },
  automation: { label: "Automation", emoji: "⚡", description: "Connect your apps and automate repetitive tasks so your team focuses on what matters.", gradient: "from-cyan-600/30 to-blue-800/40", guide: "Automation tools connect your apps and trigger workflows that eliminate manual, repetitive tasks like data transfer, notifications, and file management. They are best for operations-minded teams and individuals who want to save hours each week on tasks that follow predictable patterns. Prioritize platforms with a large integration library, conditional logic, error handling, and the ability to build multi-step workflows without coding." },
  communication: { label: "Team Communication", emoji: "💬", description: "Collaborate asynchronously and synchronously with tools that keep remote teams connected.", gradient: "from-teal-600/30 to-cyan-800/40", guide: "Team communication tools provide real-time messaging, video calls, and asynchronous collaboration features that keep distributed teams aligned and connected. They are essential for remote and hybrid teams that need a central hub for conversations, decisions, and quick questions. Look for platforms with organized channels, threading for focused discussions, and integrations that surface notifications from your other work tools." },
  "ai-productivity": { label: "AI Productivity", emoji: "🤖", description: "Use AI to plan your day, schedule meetings, and make smarter use of your time.", gradient: "from-cyan-600/30 to-teal-800/40", guide: "AI productivity tools use artificial intelligence to automate scheduling, summarize meetings, draft communications, and prioritize your tasks based on deadlines and context. They are ideal for busy professionals who want to reclaim hours spent on administrative work each week. Look for tools that integrate with your existing calendar and email, provide actionable output rather than just suggestions, and respect your data privacy." },
};

export const PRODUCTIVITY_EDITORIAL = {
  title: "How to Choose the Right Productivity Tool in 2026",
  intro: `Productivity tools help individuals and teams organize work, manage time, communicate effectively, and automate repetitive tasks. The category spans project management platforms, note-taking apps, time trackers, automation tools, team communication software, and AI-powered assistants. With remote and hybrid work now standard, the right productivity stack is no longer a nice-to-have -- it is core infrastructure that determines how efficiently your team operates.\n\nThe challenge is not finding productivity tools but choosing the right combination without creating tool overload. Every new app adds context switching, notification noise, and one more place where information might live. The best approach is to anchor your workflow around one or two primary platforms that cover your core needs and use integrations to connect specialized tools rather than adopting a separate app for every function.\n\nAI-powered productivity tools have emerged as a major category in 2026, with assistants that can schedule meetings, summarize documents, draft communications, and prioritize tasks based on deadlines and context. These tools work best as augmentation layers on top of your existing workflow rather than replacements for fundamental organizational systems.`,
  buyerGuide: [
    "Core workflow fit -- identify your primary pain point (task management, note organization, time visibility, or communication) and choose a tool that solves that specific problem exceptionally well rather than a jack-of-all-trades.",
    "Team adoption and learning curve -- the best productivity tool is the one your team actually uses; prioritize intuitive interfaces and gradual complexity over feature-rich platforms that require weeks of training.",
    "Integration depth -- evaluate how well the tool connects with your existing stack (email, calendar, file storage, development tools) through native integrations or automation platforms like Zapier.",
    "Cross-platform availability -- confirm the tool works reliably across desktop, web, and mobile with real-time sync so you can capture ideas and manage tasks regardless of which device you are using.",
    "Pricing at scale -- many productivity tools offer generous free tiers that become expensive as teams grow; calculate the per-user cost at your current and projected team size to avoid budget surprises.",
  ],
  faq: [
    {
      question: "Do I need separate tools for project management and note-taking?",
      answer: "It depends on your workflow complexity. All-in-one platforms like Notion and ClickUp combine project management, documentation, and knowledge bases in a single tool. However, teams with complex project requirements may prefer a dedicated project manager (Asana, Linear) paired with a separate knowledge base (Notion, Confluence) for deeper functionality in each area.",
    },
    {
      question: "How do AI productivity tools actually save time?",
      answer: "AI productivity tools save time by automating routine tasks like meeting scheduling, email drafting, document summarization, and task prioritization. Tools like Reclaim.ai automatically block focus time on your calendar, while AI assistants can turn meeting recordings into action items. The actual time saved varies, but users typically report recovering 3-5 hours per week on administrative tasks.",
    },
    {
      question: "What is the best productivity tool for a small team?",
      answer: "For teams under 20 people, tools with generous free tiers and simple setup tend to work best. Notion offers free team wikis and project tracking, Slack provides free messaging with limited history, and Todoist offers robust task management for free. As teams grow, upgrading to paid tiers of these tools or switching to purpose-built solutions like Asana or Linear usually makes sense.",
    },
  ],
};

export const PRODUCTIVITY_TOOLS: ProductivityTool[] = [
  // ── PROJECT MANAGEMENT ───────────────────────────────────────────────────
  {
    slug: "monday-pm",
    name: "Monday.com",
    tagline: "The most visual and flexible work management platform",
    description: "Monday.com is the work OS that lets teams run projects, workflows, and everyday work with a colorful, intuitive visual interface. Boards can be viewed as a Kanban, Gantt chart, timeline, calendar, or table — whatever helps your team work best. Its automation engine handles routine updates, notifications, and cross-board triggers without code. Monday.com integrates with 200+ tools natively and connects to 8,000+ via Zapier. Used by 225,000+ customers including Uber, Canva, and WeWork, it scales from a 2-person startup to an enterprise without switching platforms.",
    category: "project-management",
    tags: ["project management", "team work", "workflow", "Kanban", "Gantt", "automation"],
    url: "https://monday.com",
    pricing: "freemium",
    featured: true,
    logo: "📋",
    domain: "monday.com",
    pros: [
      "Most visually flexible tool — 6 different view types",
      "No-code automation builder handles routine tasks",
      "Free plan for up to 2 seats",
      "225,000+ customers proves enterprise-grade reliability",
      "Strong affiliate program with recurring commissions",
    ],
    cons: [
      "Per-seat pricing adds up for large teams",
      "Feature-rich but can feel overwhelming initially",
      "Advanced automations require higher plans",
    ],
    useCases: [
      "Track a product launch across design, development, and marketing in one board",
      "Automate status updates to notify stakeholders when tasks move to 'Done'",
      "Visualize a 6-month project timeline on a Gantt chart shared with the client",
    ],
  },
  {
    slug: "asana",
    name: "Asana",
    tagline: "Project management and team coordination for serious teams",
    description: "Asana is the project management platform trusted by 130,000+ paying organizations including Amazon, Google, and NASA for coordinating work across teams. Its Goals feature connects company objectives to the daily tasks that achieve them, giving teams clarity on why their work matters. Timeline view provides a true project plan with dependencies, and Portfolio view lets leaders monitor multiple projects from one screen. Asana's Rules engine automates complex workflows, and its reporting suite shows workload, burnup/burndown, and resource allocation.",
    category: "project-management",
    tags: ["project management", "team", "goals", "timeline", "automation", "reporting"],
    url: "https://asana.com",
    pricing: "freemium",
    featured: true,
    logo: "✅",
    domain: "asana.com",
    pros: [
      "Goals feature connects strategy to daily execution",
      "Portfolio view monitors multiple projects in one dashboard",
      "Robust dependency tracking in Timeline view",
      "Strong reporting and workload management",
    ],
    cons: [
      "Free plan limits advanced features significantly",
      "Rules and reporting require Premium or Business plan",
      "Can be complex for teams that just need simple task lists",
    ],
    useCases: [
      "Set a company OKR and connect every team's tasks to that goal automatically",
      "Monitor 10 simultaneous projects in a Portfolio without opening each one",
      "Set task dependencies so the design team is blocked until specs are approved",
    ],
  },
  {
    slug: "clickup",
    name: "ClickUp",
    tagline: "The everything app for work — projects, docs, chat, and goals",
    description: "ClickUp is the most feature-dense productivity platform available, combining project management, docs, wikis, whiteboards, goals, chat, and time tracking in one app. Its philosophy is eliminating the need for multiple tools — replacing Asana, Notion, Slack, and Toggl simultaneously. ClickUp's customization is extreme: every view, field, status, and workflow can be tailored to your exact process. The generous free plan includes unlimited tasks and unlimited members, making it the best free option for growing teams that want everything in one place.",
    category: "project-management",
    tags: ["project management", "all-in-one", "docs", "chat", "time tracking", "goals"],
    url: "https://clickup.com",
    pricing: "freemium",
    featured: true,
    logo: "🎯",
    domain: "clickup.com",
    pros: [
      "Best free plan — unlimited tasks and members",
      "Replaces 5+ apps: PM, docs, chat, time tracking, goals",
      "Extreme customization for any workflow or team",
      "ClickUp AI generates tasks, summaries, and action items",
    ],
    cons: [
      "Feature overload can slow adoption for non-technical teams",
      "Mobile app less polished than web version",
      "Performance can lag on very large workspaces",
    ],
    useCases: [
      "Replace Asana + Notion + Slack with one tool your entire team uses",
      "Create custom views and statuses that match your exact development workflow",
      "Use ClickUp AI to summarize a meeting recording into tasks and owners",
    ],
  },
  {
    slug: "linear",
    name: "Linear",
    tagline: "The issue tracking tool that software teams love",
    description: "Linear is the project management tool built by engineers, for engineering teams — and it shows in every detail. It's blazingly fast (keyboard-first, sub-100ms response times), beautifully designed, and opinionated in the best possible way. Linear structures work into Cycles (sprints), Projects, and Roadmaps, giving engineering teams a tool that actually matches how they work. Its GitHub, GitLab, and Figma integrations sync pull requests and design files directly to issues. Loved by teams at Vercel, Notion, Loom, and thousands of other high-growth startups.",
    category: "project-management",
    tags: ["project management", "engineering", "sprints", "GitHub", "issue tracking", "startups"],
    url: "https://linear.app",
    pricing: "freemium",
    featured: false,
    logo: "⚡",
    domain: "linear.app",
    pros: [
      "Fastest UI of any project management tool — keyboard-driven",
      "Perfect for engineering teams — cycles, projects, roadmaps",
      "GitHub/GitLab integration syncs PRs to issues automatically",
      "Beautifully opinionated design reduces decision fatigue",
    ],
    cons: [
      "Not designed for non-engineering teams",
      "Less customizable than ClickUp or Monday",
      "Smaller feature set than Jira for complex enterprise workflows",
    ],
    useCases: [
      "Run 2-week sprints with automatic backlog and velocity tracking",
      "Link a GitHub PR to a Linear issue so status updates when code is merged",
      "Build a public product roadmap from issues for customer visibility",
    ],
  },
  {
    slug: "trello",
    name: "Trello",
    tagline: "Simple Kanban boards for teams that just need to get things done",
    description: "Trello is the simplest and most beloved project management tool for teams that want visual task management without complexity. Cards on boards with drag-and-drop simplicity makes it intuitive from day one. The free plan is genuinely powerful — unlimited cards, 10 boards per workspace, and a large library of Power-Ups (integrations). Trello's Butler automation handles repetitive board actions with no code. While it's not as feature-rich as Asana or ClickUp for complex projects, Trello's simplicity makes it the tool teams actually use consistently.",
    category: "project-management",
    tags: ["Kanban", "task management", "simple", "visual", "small teams"],
    url: "https://trello.com",
    pricing: "freemium",
    featured: false,
    logo: "🟦",
    domain: "trello.com",
    pros: [
      "Simplest tool in the category — zero learning curve",
      "Generous free plan for small teams",
      "Butler automation handles repetitive board actions",
      "160+ Power-Up integrations",
    ],
    cons: [
      "Limited for complex projects with many dependencies",
      "No Gantt chart or timeline view on free plan",
      "Scales poorly for large teams with many projects",
    ],
    useCases: [
      "Set up a content calendar board with columns for Ideas, Writing, Review, and Published",
      "Manage a small team's weekly tasks with a simple 3-column board",
      "Automate moving cards to 'Done' when all checklist items are checked off",
    ],
  },
    {
    slug: "basecamp",
    name: "Basecamp",
    tagline: "Simple, organized team collaboration with a flat monthly price",
    description: "Basecamp is the project management and team communication platform known for its simple, predictable pricing and opinionated approach to work. Its Pro Unlimited plan is a flat $299/month (billed annually) for unlimited users, while the Plus plan runs $15 per user/month for smaller teams. Each Basecamp project gets a standardized set of tools: a message board, to-dos, schedule, group chat (Campfire), automatic check-ins, and file storage — no endless customization required. Basecamp's 37signals team invented many modern productivity concepts and continues to challenge the conventional wisdom on async-first work. Its simplicity makes it beloved by agencies and client-services teams.",
    category: "project-management",
    tags: ["project management","team communication","agencies","simple","flat pricing"],
    url: "https://basecamp.com",
    pricing: "paid",
    featured: false,
    logo: "⛺",
    domain: "basecamp.com",
    pros: ["Pro Unlimited: flat $299/mo (billed annually) for unlimited users","Combines PM + communication in one place","Opinionated design prevents tool sprawl","Client access features built in for agencies"],
    cons: ["Not suitable for complex dependency tracking or Gantt charts","No Kanban or timeline view","Minimal customization by design"],
    useCases: ["Run a large agency on Pro Unlimited's flat $299/mo with unlimited users and built-in client access","Replace Slack + Asana + Google Drive with one tool for a small team","Set up automatic check-in questions so the team shares daily updates without meetings"],
    startingPrice: "$15/user/mo",
    priceCurrency: "USD",
    status: "active",
    lastReviewed: "2026-06-12",
  },

  // ── NOTE TAKING ──────────────────────────────────────────────────────────
  {
    slug: "notion",
    name: "Notion",
    tagline: "The all-in-one workspace for notes, docs, wikis, and databases",
    description: "Notion has become the second brain for millions of individuals and teams. It combines notes, wikis, databases, kanban boards, calendars, and web pages in a single infinitely flexible workspace. A Notion page can be as simple as a bullet list or as complex as a relational database with views, filters, and formulas. Notion AI helps you write, summarize, translate, and brainstorm inside any document. For teams, Notion serves as the company wiki, project tracker, and meeting notes system all in one, replacing a stack of specialized tools.",
    category: "note-taking",
    tags: ["notes", "wiki", "database", "docs", "knowledge management", "team workspace"],
    url: "https://www.notion.so",
    pricing: "freemium",
    featured: true,
    logo: "📝",
    domain: "notion.so",
    pros: [
      "Infinitely flexible — build exactly the system you need",
      "Powerful databases with relations, rollups, and multiple views",
      "Notion AI for writing, summarizing, and generating content",
      "Free personal plan is extremely generous",
      "Strong affiliate program",
    ],
    cons: [
      "Blank canvas can be overwhelming without a template or system",
      "Performance slows on large databases",
      "Real-time collaboration less smooth than Google Docs",
    ],
    useCases: [
      "Build a company wiki that all employees can search and update",
      "Create a project database with Kanban, calendar, and table views of the same data",
      "Use Notion AI to turn meeting notes into a formatted summary with action items",
    ],
  },
  {
    slug: "obsidian",
    name: "Obsidian",
    tagline: "A powerful knowledge base built on plain text files",
    description: "Obsidian is the note-taking app for people who are serious about building a personal knowledge base. Notes are stored as plain Markdown files on your device — meaning you own your data completely and the files work in any text editor. The Graph View visualizes connections between notes, revealing patterns in your thinking. Backlinks, transclusion, and block references let you connect ideas non-linearly. Obsidian's plugin ecosystem has 1,500+ community plugins that extend it into a task manager, spaced repetition system, or even a CRM.",
    category: "note-taking",
    tags: ["notes", "knowledge management", "Markdown", "personal", "offline", "PKM"],
    url: "https://obsidian.md",
    pricing: "freemium",
    featured: false,
    logo: "💎",
    domain: "obsidian.md",
    pros: [
      "Files stored locally in plain Markdown — zero vendor lock-in",
      "Graph View reveals connections between your notes",
      "1,500+ community plugins for extreme customization",
      "Works offline — no internet required",
    ],
    cons: [
      "Steeper learning curve than Notion",
      "Collaboration features require paid Sync plan",
      "Mobile app less polished than desktop",
    ],
    useCases: [
      "Build a personal knowledge base that links ideas across domains like a second brain",
      "Write research notes in Markdown that are accessible from any text editor forever",
      "Create a Zettelkasten system where every idea connects to related concepts",
    ],
  },
    {
    slug: "mem",
    name: "Mem",
    tagline: "AI-powered notes that organize themselves",
    description: "Mem is the AI-first note-taking app that eliminates the need for manual organization. Instead of folders and tags, Mem's AI surfaces the right notes when you need them by understanding context and connections across all your notes. Ask Mem a question and it searches your entire note history to find the answer. The Smart Write feature generates content informed by your existing notes. Mem is built around the idea that capturing is easy — the hard part is retrieval — so it focuses its AI on making every note findable without effort.",
    category: "note-taking",
    tags: ["AI notes","knowledge management","search","automatic organization"],
    url: "https://mem.ai",
    pricing: "freemium",
    featured: false,
    logo: "🧠",
    domain: "mem.ai",
    pros: ["AI organization eliminates the need for manual tagging and folders","Natural language search across your entire note history","Smart Write generates content from your own notes","Quick capture from mobile and web"],
    cons: ["Relatively early product — some features still maturing","Less powerful than Notion for structured databases","Relies on internet connection for AI features"],
    useCases: ["Capture a meeting note and let AI automatically link it to related previous meetings","Ask 'What did we decide about the pricing strategy?' and find the answer across all notes","Draft a blog post informed by everything you've previously written on that topic"],
    startingPrice: "$14.99/mo",
    priceCurrency: "USD",
    status: "active",
    lastReviewed: "2026-06-12",
  },

  // ── TIME TRACKING ────────────────────────────────────────────────────────
  {
    slug: "toggl-track",
    name: "Toggl Track",
    tagline: "The most popular time tracker for freelancers and teams",
    description: "Toggl Track is the simplest and most beloved time tracking tool, used by over 5 million users including freelancers, agencies, and enterprises. The one-click timer makes starting tracking effortless, and the browser extension tracks time in Gmail, Asana, Trello, GitHub, and 100+ other tools without switching apps. Timeline feature automatically tracks what apps and websites you use so you can reconstruct your day without ever pressing start. Detailed reports show billable hours by project, client, and team member for accurate invoicing.",
    category: "time-tracking",
    tags: ["time tracking", "freelancers", "billing", "reports", "productivity"],
    url: "https://toggl.com/track",
    pricing: "freemium",
    featured: true,
    logo: "⏱️",
    domain: "toggl.com",
    pros: [
      "One-click tracking — the simplest in the category",
      "Browser extension tracks time in 100+ web apps",
      "Free plan is genuinely useful for individuals",
      "Detailed reports for client billing",
    ],
    cons: [
      "Timeline tracking requires desktop app",
      "Mobile app less polished than web",
      "Team features require paid plan",
    ],
    useCases: [
      "Track time on every client project for accurate monthly invoicing",
      "Use the browser extension to track GitHub issues without switching apps",
      "Run a weekly time report to understand where your hours actually go",
    ],
  },
  {
    slug: "harvest",
    name: "Harvest",
    tagline: "Time tracking and invoicing for teams that bill by the hour",
    description: "Harvest is the time tracking and invoicing platform purpose-built for service teams that need to track time against budgets and invoice clients accurately. It connects time entries directly to project budgets, sending alerts when projects approach their limit. Harvest's Forecast integration provides resource planning — showing who is available and who is overloaded. The invoicing module converts tracked time directly into professional invoices with one click. Used extensively by agencies, consultancies, and legal firms.",
    category: "time-tracking",
    tags: ["time tracking", "invoicing", "budget tracking", "agencies", "resource planning"],
    url: "https://www.getharvest.com",
    pricing: "freemium",
    featured: false,
    logo: "🌾",
    domain: "getharvest.com",
    pros: [
      "Budget tracking alerts before projects go over",
      "Convert tracked time to invoices in one click",
      "Harvest Forecast for resource and capacity planning",
      "50+ integrations including Asana, Jira, and Slack",
    ],
    cons: [
      "Free plan limited to 2 projects and 1 user",
      "No native project management features",
      "Interface dated compared to Toggl",
    ],
    useCases: [
      "Track time against a $10,000 project budget and get alerted at 80% utilization",
      "Convert all logged hours for a client into an invoice with payment link in minutes",
      "See which team members are available for new projects next week with Forecast",
    ],
  },
  {
    slug: "clockify",
    name: "Clockify",
    tagline: "Free time tracking for unlimited users — no credit card needed",
    description: "Clockify is the only truly free time tracking tool with unlimited users, unlimited projects, and unlimited tracking — making it the go-to for teams that need time tracking without the budget for Toggl or Harvest. Despite being free, it includes detailed reports, project budgets, client management, and team monitoring features. Premium upgrades add GPS tracking, kiosk mode for on-site teams, and required fields. Used by over 5 million users at companies like Amazon, Apple, and Netflix for employee time tracking.",
    category: "time-tracking",
    tags: ["time tracking", "free", "teams", "unlimited", "reports"],
    url: "https://clockify.me",
    pricing: "freemium",
    featured: false,
    logo: "🕐",
    domain: "clockify.me",
    pros: [
      "100% free for unlimited users and unlimited projects",
      "Team time tracking with manager oversight",
      "Detailed reports and project budgets at no cost",
      "Available on every platform: web, desktop, mobile, browser extension",
    ],
    cons: [
      "Free tier lacks GPS, kiosk, and required fields",
      "Reporting less intuitive than Toggl or Harvest",
      "Customer support limited on free plan",
    ],
    useCases: [
      "Track time for a 50-person team without paying a cent in software fees",
      "Generate weekly time reports for each employee in a single click",
      "Set project budgets and track actuals vs estimates across a portfolio",
    ],
  },
  {
    slug: "rescuetime",
    name: "RescueTime",
    tagline: "Automatic time tracking that shows how you really spend your day",
    description: "RescueTime runs silently in the background on your computer, automatically tracking every app, website, and document you interact with. At the end of the day, you see a detailed breakdown of where your time actually went — often revealing surprising truths about productivity habits. Focus Sessions block distracting sites for set periods. Weekly email reports highlight your most and least productive hours. RescueTime integrates with Slack, Google Calendar, and Asana to correlate your schedule with your actual focus time.",
    category: "time-tracking",
    tags: ["time tracking", "automatic", "productivity analytics", "focus", "habits"],
    url: "https://www.rescuetime.com",
    pricing: "freemium",
    featured: false,
    logo: "⌚",
    domain: "rescuetime.com",
    pros: [
      "Fully automatic — no manual timers required",
      "Honest insight into where time actually goes",
      "Focus Sessions block distracting sites",
      "Weekly email digest with productivity trends",
    ],
    cons: [
      "Privacy concern for some — tracks everything on your computer",
      "Manual entry needed for offline or meeting time",
      "Free plan limited to 3 months of history",
    ],
    useCases: [
      "Discover that you spend 2 hours/day on Slack instead of the 30 minutes you thought",
      "Block social media during deep work sessions to protect your focus time",
      "Set a daily goal for productive time and get alerts when you fall behind",
    ],
  },

  // ── AUTOMATION ───────────────────────────────────────────────────────────
  {
    slug: "zapier",
    name: "Zapier",
    tagline: "Connect your apps and automate workflows without code",
    description: "Zapier is the world's most popular automation platform, connecting 7,000+ apps so they can talk to each other without any coding required. A Zap is a trigger-action automation — when X happens in app A, do Y in app B. Multi-step Zaps can chain dozens of actions, and Filters and Paths add conditional logic. Zapier handles over 1.8 billion automated tasks every month for 3.8 million users. For non-technical teams that want to automate CRM updates, email notifications, spreadsheet updates, and more, Zapier is the universal connector.",
    category: "automation",
    tags: ["automation", "integrations", "no-code", "workflow", "7000+ apps"],
    url: "https://zapier.com",
    pricing: "freemium",
    featured: true,
    logo: "⚡",
    domain: "zapier.com",
    pros: [
      "7,000+ app integrations — the largest of any automation platform",
      "Multi-step Zaps with filters, paths, and delays",
      "No code required — build automations in minutes",
      "Strong affiliate program",
    ],
    cons: [
      "Pricing scales quickly with number of tasks per month",
      "Execution delay of 1–15 minutes on lower plans",
      "Complex multi-step Zaps require troubleshooting skills",
    ],
    useCases: [
      "Automatically add new Typeform submissions to a Google Sheet and send a Slack notification",
      "Create a HubSpot contact every time someone signs up via Shopify",
      "Post a Slack message when a new deal is closed in Salesforce",
    ],
  },
  {
    slug: "make",
    name: "Make",
    tagline: "Visual automation for complex workflows — more power than Zapier",
    description: "Make (formerly Integromat) is the visual automation platform that handles more complex workflows than Zapier at a fraction of the cost. Its drag-and-drop scenario builder shows the complete flow visually, making complex multi-branch logic easy to understand and debug. Make handles data transformation, error handling, and iterative operations that Zapier struggles with. With 1,800+ app integrations and a pricing model based on operations (not tasks), Make typically costs 10x less than Zapier for equivalent usage. Beloved by agencies and technical teams.",
    category: "automation",
    tags: ["automation", "integrations", "visual workflow", "no-code", "affordable"],
    url: "https://www.make.com",
    pricing: "freemium",
    featured: false,
    logo: "🔮",
    domain: "make.com",
    pros: [
      "Visual flow builder makes complex logic easy to see",
      "10x cheaper than Zapier for equivalent operations",
      "Handles complex data transformation natively",
      "1,800+ integrations including many Zapier doesn't have",
    ],
    cons: [
      "Steeper learning curve than Zapier",
      "Fewer native integrations than Zapier",
      "Error debugging can be complex for multi-step scenarios",
    ],
    useCases: [
      "Build a complex order processing workflow that transforms data across 8 apps",
      "Create conditional branching scenarios that Zapier would require paid filters for",
      "Process a JSON API response and insert formatted data into a database",
    ],
  },
  {
    slug: "n8n",
    name: "n8n",
    tagline: "Open-source workflow automation you can self-host",
    description: "n8n is the open-source workflow automation tool that gives technical teams the power of Zapier and Make with the control of self-hosting. Run it on your own server for complete data privacy and no per-execution pricing. n8n's visual editor handles complex flows with custom code nodes where JavaScript can be written inline. Its 400+ native integrations cover most popular tools, and the community has built hundreds of additional nodes. For engineering teams that need automation without data leaving their infrastructure, n8n is the only viable option.",
    category: "automation",
    tags: ["automation", "open source", "self-hosted", "workflow", "code", "privacy"],
    url: "https://n8n.io",
    pricing: "freemium",
    featured: false,
    logo: "🔧",
    domain: "n8n.io",
    pros: [
      "Self-host for complete data privacy and control",
      "No per-execution pricing when self-hosted",
      "Custom JavaScript nodes for any logic",
      "400+ native integrations plus community nodes",
    ],
    cons: [
      "Self-hosting requires server setup and maintenance",
      "Steeper learning curve than Zapier",
      "Cloud version charged per execution",
    ],
    useCases: [
      "Self-host automation workflows that process sensitive customer data internally",
      "Build a custom AI pipeline using code nodes alongside native app integrations",
      "Run unlimited automations on a $10/month VPS instead of a $500/month Zapier plan",
    ],
  },

  // ── COMMUNICATION ────────────────────────────────────────────────────────
  {
    slug: "slack",
    name: "Slack",
    tagline: "The messaging platform for modern teams",
    description: "Slack is the messaging platform that replaced email for team communication at millions of companies worldwide. Channels organize conversations by team, project, or topic. Direct messages handle private conversations. Huddles enable quick audio/video check-ins without a full meeting. Slack Connect lets you collaborate with external partners, clients, and vendors in shared channels. Workflow Builder automates routine messages, approvals, and notifications. With 2,600+ apps in the Slack App Directory, Slack becomes the hub through which much of a team's work flows.",
    category: "communication",
    tags: ["team communication", "messaging", "channels", "integrations", "Slack Connect"],
    url: "https://slack.com",
    pricing: "freemium",
    featured: true,
    logo: "💬",
    domain: "slack.com",
    pros: [
      "Industry standard — most companies and partners already use it",
      "Huddles for quick audio/video without scheduling a meeting",
      "Slack Connect for external collaboration with clients",
      "2,600+ integrations makes it the work hub",
    ],
    cons: [
      "Can become a source of distraction if not managed",
      "Free plan only stores 90 days of message history",
      "Pricing high for large teams on Pro plan",
    ],
    useCases: [
      "Create dedicated channels for each client project to separate conversations",
      "Start a Huddle for a quick 5-minute sync without scheduling a Zoom call",
      "Use Workflow Builder to collect daily standup updates from the team automatically",
    ],
  },
    {
    slug: "loom",
    name: "Loom",
    tagline: "Record and share video messages instead of scheduling meetings",
    description: "Loom — acquired by Atlassian in 2023 — is the async video messaging tool that has replaced countless unnecessary meetings with a quick screen recording. Record your screen, camera, or both, add a link, and share — recipients watch when it's convenient for them and can react, comment, and ask questions at specific timestamps. Loom's AI automatically generates transcripts, titles, and summaries for every video, and Looms now embed natively in Jira tickets and Confluence pages. For distributed teams — especially those already in the Atlassian ecosystem — Loom has become as essential as Slack.",
    category: "communication",
    tags: ["async video","screen recording","remote work","communication","meetings"],
    url: "https://www.loom.com",
    pricing: "freemium",
    featured: false,
    logo: "📹",
    domain: "loom.com",
    pros: ["Replace 30-minute meetings with a 3-minute video","AI generates transcripts and summaries automatically","Timestamp comments let viewers ask questions in context","Free plan includes 25 videos — enough to start"],
    cons: ["Free plan limited to 5-minute videos","Video quality depends on internet connection","Not a replacement for live collaboration"],
    useCases: ["Record a 3-minute product demo walkthrough instead of scheduling a customer call","Walk a developer through a bug report by showing your screen with commentary","Deliver weekly company updates as a video instead of a written email"],
    status: "acquired",
    lastReviewed: "2026-06-12",
  },
  {
    slug: "miro",
    name: "Miro",
    tagline: "The collaborative online whiteboard for visual teams",
    description: "Miro is the online whiteboard that remote and hybrid teams use for brainstorming, planning, and designing together in real time. Its infinite canvas holds sticky notes, diagrams, wireframes, flowcharts, user story maps, and anything else your team can think of. 250+ templates get teams started in seconds. Miro AI generates mind maps, summarizes brainstorms, and turns sticky notes into structured documents. 60+ native integrations with Jira, Asana, Slack, Figma, and Teams make Miro the visual thinking layer of your tech stack.",
    category: "communication",
    tags: ["whiteboard", "brainstorming", "visual collaboration", "remote teams", "planning"],
    url: "https://miro.com",
    pricing: "freemium",
    featured: false,
    logo: "🖼️",
    domain: "miro.com",
    pros: [
      "Infinite canvas handles any workshop or planning session",
      "250+ templates for retrospectives, workshops, and planning",
      "Real-time collaboration with cursor presence",
      "Miro AI turns sticky notes into structured output",
    ],
    cons: [
      "Free plan limited to 3 editable boards",
      "Can feel overwhelming for teams new to visual collaboration",
      "Performance can lag on very large boards",
    ],
    useCases: [
      "Run a remote design sprint with sticky notes, voting, and Crazy 8s in one board",
      "Map out a user journey with your product and design team on an infinite canvas",
      "Facilitate a team retrospective with structured templates and real-time reactions",
    ],
  },

  // ── AI PRODUCTIVITY ──────────────────────────────────────────────────────
    {
    slug: "reclaim-ai",
    name: "Reclaim.ai",
    tagline: "AI scheduling that protects your time for deep work",
    description: "Reclaim.ai — now part of Dropbox — is the AI scheduling tool that automatically finds the best time for habits, tasks, and meetings based on your priorities and energy levels. It protects Focus Time blocks from being overrun by meetings, schedules meetings with teammates at times that work for everyone, and automatically reschedules tasks when plans change. The Smart 1:1 feature finds the optimal time for recurring meetings without the back-and-forth. Reclaim now supports both Google Calendar and Microsoft Outlook, and integrates with Slack, Asana, Todoist, and Linear to schedule tasks from those tools automatically.",
    category: "ai-productivity",
    tags: ["AI scheduling","calendar","focus time","time management","deep work"],
    url: "https://reclaim.ai",
    pricing: "freemium",
    featured: true,
    logo: "🗓️",
    domain: "reclaim.ai",
    pros: ["Protects deep work blocks from meeting encroachment automatically","Schedules tasks from Asana, Linear, and Todoist automatically","Smart 1:1 finds perfect meeting times without back-and-forth","Reschedules automatically when conflicts arise"],
    cons: ["Deepest scheduling features still favor Google Calendar despite added Outlook support","Team features require a paid plan","AI suggestions improve over time but need calibration initially"],
    useCases: ["Block 3 hours of daily focus time that automatically reschedules around new meetings","Import your Asana tasks and let Reclaim schedule when you'll work on them","Find the best time for a 1:1 with a teammate without looking at each other's calendars"],
    status: "acquired",
    lastReviewed: "2026-06-12",
  },
    {
    slug: "motion",
    name: "Motion",
    tagline: "AI that automatically builds and manages your perfect schedule",
    description: "Motion is the AI calendar and task manager that builds your entire daily schedule automatically. You give it your task list with priorities and deadlines, and Motion creates an optimal schedule that accounts for your meetings, energy levels, and focus preferences. When a new meeting is added or a task is delayed, Motion instantly reschedules everything to still hit your deadlines. It replaces the mental overhead of daily planning with a continuously updated, AI-optimized schedule. The Project Manager feature plans multi-day projects and distributes work across your team's calendars.",
    category: "ai-productivity",
    tags: ["AI scheduling","task management","calendar","deep work","team planning"],
    url: "https://www.usemotion.com",
    pricing: "paid",
    featured: false,
    logo: "🌀",
    domain: "usemotion.com",
    pros: ["Fully automated daily schedule — no manual planning","AI reschedules everything when priorities change","Project Manager plans team work across multiple calendars","Integrates tasks and calendar in one view"],
    cons: ["Starts at $19/month — premium pricing","Takes time for the AI to learn your working style","Can feel rigid if you prefer a flexible schedule"],
    useCases: ["Add 10 tasks with deadlines and let Motion build your entire week automatically","Add a new urgent meeting and watch Motion reschedule everything around it instantly","Plan a 2-week project and distribute work across your team's available hours"],
    startingPrice: "$19/mo",
    priceCurrency: "USD",
    status: "active",
    lastReviewed: "2026-06-12",
  },
  {
    slug: "sunsama",
    name: "Sunsama",
    tagline: "Daily planning ritual for focused, sustainable work",
    description: "Sunsama is the daily planner that helps busy professionals build a structured, sustainable workday. Each morning, it guides you through a planning ritual: review your tasks from Asana, Notion, Todoist, and Linear, estimate how long they'll take, and schedule them into your calendar. Sunsama then protects that schedule and shows a running timer against your daily plan. The daily shutdown routine helps you review what you accomplished and prepare tomorrow's plan. For professionals struggling with task overload, Sunsama adds structure and intention to the workday.",
    category: "ai-productivity",
    tags: ["daily planner", "task management", "calendar", "focus", "sustainable work"],
    url: "https://sunsama.com",
    pricing: "paid",
    featured: false,
    logo: "☀️",
    domain: "sunsama.com",
    pros: [
      "Guided daily planning ritual builds a sustainable work habit",
      "Integrates with Asana, Notion, Linear, GitHub, and more",
      "Estimates vs actuals shows where time goes",
      "Shutdown routine promotes work-life balance",
    ],
    cons: [
      "$20/month — not cheap for a planning tool",
      "Works best if followed as a daily ritual — requires commitment",
      "Limited for team use — primarily a personal tool",
    ],
    useCases: [
      "Spend 10 minutes every morning planning your day across all your task managers in one view",
      "Set a daily time limit and get a warning when you're approaching overcommitment",
      "Review your week's planned vs actual time to improve estimation over time",
    ],
  },
  {
    slug: "mumbleflow",
    name: "MumbleFlow",
    tagline: "Local dictation and cited meeting notes for Apple Silicon Macs, $5 one-time",
    description: "MumbleFlow is a native Mac app that turns spoken English into cleaned-up, punctuated text and drops it into whatever app you're using. Its Oat workspace records meetings on demand, producing timestamped transcripts with cited decisions and next steps, all processed and searchable locally.",
    category: "ai-productivity",
    tags: ["dictation","speech-to-text","meeting-notes","mac","local-ai"],
    url: "https://mumble.helix-co.com/",
    pricing: "paid",
    featured: false,
    logo: "🎙️",
    domain: "mumble.helix-co.com",
    pros: [
          "One-time $5 price with no subscription",
          "Speech processing and search run locally on your Mac",
          "Meeting summaries link back to transcript timestamps",
          "Removes filler words and applies your corrections automatically"
    ],
    cons: [
          "Requires an Apple Silicon Mac on macOS 26 or later",
          "English speech only",
          "No calendar, Gmail or Slack integrations yet"
    ],
    useCases: [
          "Dictating emails and documents hands-free",
          "Capturing local, private meeting notes",
          "Searching past meetings for decisions and action items"
    ],
  },
  {
    slug: "officedex",
    name: "OfficeDex",
    tagline: "Open-source desktop office suite with optional AI for docs, slides and sheets",
    description: "OfficeDex is an open-source desktop office suite for macOS and Windows that edits DOCX, PPTX and XLSX files directly. Manual editing is free after registration, and an optional AI agent can draft from a brief or reference material and then refine by instruction. Files stay in a local workspace, with hosted AI billed in credits or routed through your own model provider.",
    category: "ai-productivity",
    tags: ["office suite","open source","docx","pptx","xlsx","ai writing","desktop app"],
    url: "https://officedex.ai/",
    pricing: "freemium",
    featured: false,
    logo: "🗂️",
    domain: "officedex.ai",
    pros: [
          "Open source under GPL-3.0",
          "Edits standard DOCX, PPTX and XLSX files without conversion",
          "Workspace files are stored locally",
          "AI is optional and can use your own provider"
    ],
    cons: [
          "Desktop only, with no web or mobile version",
          "Hosted AI runs on credits and prompts are sent to the chosen AI service",
          "Early-stage product next to mature office suites"
    ],
    useCases: [
          "Consultant drafting a slide deck from a written brief",
          "Analyst editing spreadsheets locally without a cloud office subscription",
          "Team wanting an open-source office editor with optional AI help"
    ],
  },
  {
    slug: "workcalclab",
    name: "WorkCalcLab",
    tagline: "Free calculators for work hours, time cards, shifts and pay",
    description: "WorkCalcLab is a collection of browser-based calculators for everyday work maths. It covers work hours, time cards, timesheets, shifts, break time, decimal hours, overtime pay, salary conversions, pay raises and commissions. Everything runs in the browser with no account, which makes it a quick alternative to building a spreadsheet for a one-off calculation.",
    category: "time-tracking",
    tags: ["time card calculator","work hours","overtime","timesheet","salary calculator","free tool"],
    url: "https://workcalclab.com/",
    pricing: "free",
    featured: false,
    logo: "⏱️",
    domain: "workcalclab.com",
    pros: [
          "Free with no account required",
          "Covers hours, overtime, salary and commission in one place",
          "Calculations run locally in the browser",
          "Faster than building a spreadsheet for one-off sums"
    ],
    cons: [
          "Does not store timesheets or track time continuously",
          "No team features, approvals or payroll export",
          "Results are estimates that ignore local labour rules"
    ],
    useCases: [
          "Hourly worker totalling a week of shifts and breaks",
          "Small business owner checking an overtime pay figure",
          "Employee converting an hourly rate to an annual salary"
    ],
  },
  {
    slug: "deskrange-ai",
    name: "DeskRange AI",
    tagline: "Private Windows posture coaching calibrated to how you sit",
    description: "DeskRange AI is a Windows desktop app that uses your webcam to nudge you when your posture drifts during long workdays. Setup captures your own good, medium and bad positions, so cues are based on your range rather than a generic ideal. Processing and analytics stay on the PC, and a lifetime license is a one-time $9.99.",
    category: "ai-productivity",
    tags: ["posture","desk work","windows app","webcam","on-device ai","one-time purchase"],
    url: "https://deskrange.aibucket.org",
    pricing: "paid",
    featured: false,
    logo: "🪑",
    domain: "deskrange.aibucket.org",
    pros: [
          "One-time $9.99 price with no subscription",
          "Camera data and analytics stay on your PC",
          "Calibrated to your own sitting range",
          "Coaching can be snoozed or paused"
    ],
    cons: [
          "Windows only",
          "Needs a webcam running while you work",
          "New product with few independent reviews"
    ],
    useCases: [
          "Remote worker getting quiet reminders through a long desk day",
          "Developer tracking how posture changes over a week",
          "Privacy-conscious user who wants coaching without the cloud"
    ],
  },
  {
    slug: "online-lists-maker",
    name: "Online Lists Maker",
    tagline: "Free shared checklists and to-do lists with no signup",
    description: "Online Lists Maker is a free browser tool for checklists, shopping lists, packing lists and to-dos. Each list has an edit link for collaborators and a view-only link for everyone else, and changes show up within seconds. There is no account to create, and lists can be printed or exported as TXT or CSV.",
    category: "project-management",
    tags: ["checklist","to-do list","shared lists","no signup","templates","free tool"],
    url: "https://onlinelistsmaker.com/",
    pricing: "free",
    featured: false,
    logo: "✅",
    domain: "onlinelistsmaker.com",
    pros: [
          "Free with no account required",
          "Separate edit and view-only links",
          "Real-time collaboration",
          "Exports to TXT and CSV"
    ],
    cons: [
          "Clearing browser data removes your shortcuts to saved lists",
          "Anyone holding the edit link can change a list",
          "No assignees, deadlines or project views"
    ],
    useCases: [
          "Family sharing a grocery list",
          "Event organizer handing a checklist to volunteers",
          "Traveler building a packing list from a template"
    ],
  },
  {
    slug: "grantcue",
    name: "GrantCue",
    tagline: "Find grants, then track deadlines, tasks and awards in one pipeline",
    description: "GrantCue combines grant discovery with grant management for nonprofits, research institutions, SBIR/STTR startups and public-sector teams. Its catalog covers federal, state and foundation funding, with eligibility filters, saved searches and alerts. Saved grants move through a pipeline with deadlines, assignees and reminders. A free plan covers one user, and paid plans start at $49 a month.",
    category: "project-management",
    tags: ["grant management","grant discovery","nonprofit","sbir","deadline tracking","fundraising"],
    url: "https://www.grantcue.com",
    pricing: "freemium",
    featured: false,
    logo: "🏅",
    domain: "grantcue.com",
    pros: [
          "Discovery and management in the same tool",
          "Covers federal, state and foundation funding",
          "Free plan for a single user",
          "Deadlines, assignees and reminders built in"
    ],
    cons: [
          "Team collaboration requires a paid plan",
          "Few independent user reviews so far",
          "Eligibility still has to be confirmed with each funder"
    ],
    useCases: [
          "Nonprofit tracking several applications and deadlines",
          "Startup searching for SBIR/STTR opportunities",
          "Research office assigning grant tasks across a team"
    ],
  },
  {
    slug: "smartainewtab",
    name: "SmartAINewTab",
    tagline: "Open-source Chrome bookmark manager and new-tab workspace",
    description: "SmartAINewTab is an open-source Chrome extension that turns your existing bookmarks into an organized new-tab page. It adds categories, groups, search and a bookmark health check on top of Chrome's own bookmarks. Everything works locally without an account, and AI organization is optional using your own provider key.",
    category: "ai-productivity",
    tags: ["bookmark manager","chrome extension","new tab","open source","local-first"],
    url: "https://smartainewtab.online/",
    pricing: "free",
    featured: false,
    logo: "🔖",
    domain: "smartainewtab.online",
    pros: [
          "Open source with a public repository",
          "Uses your native Chrome bookmarks",
          "No account needed for core features",
          "AI is optional and runs on your own key"
    ],
    cons: [
          "Early version with a short track record",
          "AI providers may charge their own fees",
          "No team or shared workspace features"
    ],
    useCases: [
          "Heavy bookmarker tidying years of saved links",
          "Developer wanting an auditable new-tab extension",
          "Researcher searching bookmarks from the new-tab page"
    ],
  },
  {
    slug: "boxbox",
    name: "BoxBox",
    tagline: "Mac companion that alerts you when AI tasks finish and logs work in one timeline",
    description: "BoxBox sits on your Mac and watches tasks running in AI tools like Claude, Codex and Cursor, alerting you when one finishes or needs input. It also keeps a shared timeline of work across those tools, so you can see what your agents did without digging through each app. A 15-day Pro trial needs no account or card, then it drops to a free tier.",
    category: "ai-productivity",
    tags: ["ai agents","notifications","macos","claude","codex","cursor"],
    url: "https://boxbox.work/",
    pricing: "freemium",
    featured: false,
    logo: "📦",
    domain: "boxbox.work",
    pros: [
          "Tracks tasks across several AI tools in one place",
          "Alerts when a task finishes or needs attention",
          "No account or card needed for the trial",
          "Free tier keeps your work records"
    ],
    cons: [
          "macOS only (iOS still in beta)",
          "Supported capabilities vary by integration",
          "New product with little independent review history"
    ],
    useCases: [
          "Developers running several AI coding agents in parallel",
          "Getting notified when a long Claude or Codex task completes",
          "Reviewing a day's AI-assisted work in one timeline"
    ],
  },
  {
    slug: "pdfannotations",
    name: "PDFAnnotations",
    tagline: "Export PDF highlights and notes to Markdown, CSV, Notion or Obsidian in your browser",
    description: "PDFAnnotations extracts highlights, comments and notes from PDFs and turns them into clean Markdown or CSV, with files processed locally in the browser. The Pro tier adds direct exports to Notion, Obsidian, Excel and JSON, plus filters, batch processing and workspace features. It's a handy bridge between reading PDFs and building a personal knowledge base.",
    category: "note-taking",
    tags: ["pdf","annotations","obsidian","notion","markdown"],
    url: "https://pdfannotations.com/",
    pricing: "freemium",
    featured: false,
    logo: "🖍️",
    domain: "pdfannotations.com",
    pros: [
          "Files never leave the browser",
          "Free Markdown and CSV export",
          "Pro exports straight to Notion and Obsidian",
          "Batch processing for large reading lists"
    ],
    cons: [
          "Advanced exports require Pro",
          "Focused on extraction rather than annotating",
          "Browser memory limits very large PDFs"
    ],
    useCases: [
          "Moving research highlights into Obsidian or Notion",
          "Exporting review comments from PDFs to a spreadsheet",
          "Building a second brain from reading notes"
    ],
  },
  {
    slug: "lifewise-ai-family-hub",
    name: "LifeWise",
    tagline: "AI family hub for medicines, bills, shared money and family safety",
    description: "LifeWise is a family organizer app that bundles 22 optional modules across care, money, daily life and home into one shared hub. Families can track medicine reminders and stock, doctor visits, shared expenses and bills (with OCR bill scanning), insurance and documents, plus consent-based location sharing with SOS and crash alerts. Safety features stay free, with paid tiers unlocking more modules.",
    category: "ai-productivity",
    tags: ["family organizer","bill tracking","medicine reminders","location sharing","household"],
    url: "https://www.lifewiseee.com/",
    pricing: "freemium",
    featured: false,
    logo: "👨‍👩‍👧",
    domain: "lifewiseee.com",
    pros: [
          "Covers health, money and safety in one app",
          "Bill Scan OCR speeds up bill entry",
          "Safety features are free",
          "Available on iOS and Android"
    ],
    cons: [
          "Broad scope can feel overwhelming",
          "No free trial of paid tiers",
          "Primarily designed for Indian households"
    ],
    useCases: [
          "Managing medications for elderly parents",
          "Splitting and tracking shared household expenses",
          "Keeping family members connected with SOS alerts"
    ],
  },
  {
    slug: "keepscroll",
    name: "KeepScroll",
    tagline: "Save social posts and web links, then search your library with AI",
    description: "KeepScroll is a mobile app that saves links from Instagram, TikTok, YouTube, X, Reddit and the web into one searchable library. AI analysis adds summaries, categories and transcripts where speech is accessible, so you can find a recipe or travel idea by a phrase you remember. Link saving is unlimited and free with a few AI analyses included, while chat across your library and further analyses require Pro; it stores links rather than downloading the videos.",
    category: "note-taking",
    tags: ["bookmarking","read later","ai search","social media","mobile app"],
    url: "https://keepscroll.app",
    pricing: "freemium",
    featured: false,
    logo: "🔖",
    domain: "keepscroll.app",
    pros: [
          "Unlimited link saving on the free tier",
          "Search saved posts by a remembered phrase",
          "AI summaries, categories and transcripts",
          "Personal and shared folders"
    ],
    cons: [
          "Mobile only, with no desktop or web app",
          "Only a few AI analyses are free",
          "Saves links, so removed posts are no longer viewable"
    ],
    useCases: [
          "Keeping recipes and travel ideas saved from social feeds",
          "Collecting research links from several platforms in one place",
          "Finding a video you saved weeks ago by what was said in it"
    ],
  },
  {
    slug: "showpro",
    name: "ShowPro",
    tagline: "Private browser tools for Apple files, PDFs, images and developer chores",
    description: "ShowPro is a large collection of browser-based utilities aimed at the small file chores that eat time: HEIC conversion, Apple Contacts to CSV, screenshot stitching, wallpaper resizing, PDF layout fixes and assorted developer helpers. File-processing tools are designed to run locally in the browser where supported. The free tier caps daily file sessions, with monthly, annual and lifetime Pro options removing the limit.",
    category: "automation",
    tags: ["file conversion","heic","pdf tools","browser utilities","apple"],
    url: "https://showprosoftware.com/",
    pricing: "freemium",
    featured: false,
    logo: "🧰",
    domain: "showprosoftware.com",
    pros: [
          "Wide range of utilities in one place",
          "Strong coverage of Apple-specific file formats",
          "Local in-browser processing where supported",
          "Lifetime purchase option alongside subscriptions"
    ],
    cons: [
          "Free tier limits file sessions per day",
          "Individual tools are basic compared with dedicated apps",
          "Not a true workflow automation platform"
    ],
    useCases: [
          "Converting iPhone HEIC photos for sharing",
          "Exporting Apple Contacts to a spreadsheet",
          "Quick PDF and image fixes without installing software"
    ],
  },
  {
    slug: "credtally",
    name: "CredTally",
    tagline: "License renewals, CE records and credential documents in one workspace",
    description: "CredTally is a browser-based record organizer for licensed professionals. You enter license dates and continuing-education requirements, log completed courses, store supporting documents and get reminders before credentials expire. The free plan is limited to one license; Pro at $9 a month adds unlimited licenses and CE entries, earlier reminders and PDF exports. It does not provide CE courses, verify official credential status or file renewals for you.",
    category: "note-taking",
    tags: ["license tracking","continuing education","credentials","reminders","document vault","compliance"],
    url: "https://www.credtally.com",
    pricing: "freemium",
    featured: false,
    logo: "🪪",
    domain: "credtally.com",
    pros: [
          "Licenses, CE hours and supporting documents in one place",
          "Reminders ahead of renewal deadlines",
          "PDF exports for audits on the Pro plan",
          "Free plan and demo to evaluate before paying"
    ],
    cons: [
          "All data is user-entered — no sync with licensing boards",
          "Free plan covers only a single license",
          "Does not verify credential status or file renewals"
    ],
    useCases: [
          "Nurse tracking CE hours across a multi-state license",
          "Engineer or accountant keeping audit-ready proof of completed courses",
          "Small practice getting an overview of when team members' licenses expire"
    ],
  },
  {
    slug: "swifly",
    name: "Swifly",
    tagline: "AI dictation and voice typing for macOS, Windows and iPhone",
    description: "Swifly is an AI dictation app that turns speech into text for emails, messages, documents and AI prompts across macOS, Windows and iPhone. Magic Polish and Rewrite tidy up wording, translation prepares text for another language, and a personal dictionary and reusable snippets handle names, jargon and repeated phrases. There is a free Basic plan alongside paid plans; dictation is processed in the cloud and needs an internet connection.",
    category: "ai-productivity",
    tags: ["dictation","voice typing","speech to text","ai writing","macos","windows","iphone"],
    url: "https://www.swifly.me/",
    pricing: "freemium",
    featured: false,
    logo: "🎙️",
    domain: "swifly.me",
    pros: [
          "Works across macOS, Windows and iPhone",
          "Polish and rewrite features clean up spoken drafts",
          "Personal dictionary for names and specialist terms",
          "Free Basic plan to get started"
    ],
    cons: [
          "Cloud processing means it needs an internet connection",
          "Feature availability varies by platform",
          "Paid plan pricing is not shown on the homepage"
    ],
    useCases: [
          "Writing emails and chat replies by voice instead of typing",
          "Dictating long prompts for AI assistants",
          "Drafting text in one language and translating it for a colleague"
    ],
  },
  {
    slug: "icyzip",
    name: "IcyZip",
    tagline: "Live handoff of text, links and one file between two browsers, no account needed",
    description: "IcyZip is a free web app for moving text, links and a single file of up to 25 MiB between two devices. You pair two browsers with a QR code or link and text appears on the other side as you type, with contents end-to-end encrypted in the browser. It is deliberately a live handoff tool: both tabs must stay open and online, and it does not store, sync or transfer files offline.",
    category: "communication",
    tags: ["file transfer","cross-device","end-to-end encryption","qr pairing","no account","browser-based"],
    url: "https://icyzip.com/",
    pricing: "free",
    featured: false,
    logo: "🧊",
    domain: "icyzip.com",
    pros: [
          "No account or app install on either device",
          "Text and file contents are end-to-end encrypted in the browser",
          "QR code pairing makes phone-to-laptop handoff quick",
          "Optional verification code to confirm the paired device"
    ],
    cons: [
          "Both browsers must stay open and online during the handoff",
          "Limited to one file at a time, up to 25 MiB",
          "No storage, sync or offline transfer"
    ],
    useCases: [
          "Sending a link or snippet of text from a phone to a laptop",
          "Moving a single document to a shared or borrowed computer without signing in",
          "Passing a one-time code or note between devices privately"
    ],
  },
  {
    slug: "sub-superscript",
    name: "Sub & Superscript",
    tagline: "Convert text to copy-ready Unicode superscript, subscript, tiny text and small caps",
    description: "Sub & Superscript is a free browser tool that turns ordinary text into Unicode superscript, subscript, tiny text and small caps you can paste where rich formatting is not available. It suits students, writers and designers who need notation such as x² or H₂O in plain-text fields. It also tells you when a character has no Unicode equivalent rather than silently swapping it.",
    category: "note-taking",
    tags: ["unicode","superscript","subscript","text converter","small caps","free tool"],
    url: "https://subsuperscript.com/",
    pricing: "free",
    featured: false,
    logo: "🔡",
    domain: "subsuperscript.com",
    pros: [
          "Free with no account required",
          "Converts instantly with a copy button",
          "Flags characters that Unicode does not support",
          "Dedicated modes for formulas and tiny text"
    ],
    cons: [
          "Unicode lacks subscript forms for many letters",
          "Special characters can be misread by screen readers and search",
          "Single-purpose utility"
    ],
    useCases: [
          "Pasting exponents or chemical formulas into plain-text fields",
          "Adding small text to social media bios and posts",
          "Writing footnote markers where formatting is stripped"
    ],
  },
  {
    slug: "anyfyle",
    name: "AnyFyle",
    tagline: "Free browser-based tools for PDFs, images, video, OCR and archives",
    description: "AnyFyle is a free collection of online file tools covering PDF editing and conversion, images, video and audio, OCR, archives, QR codes and small developer utilities. Most tools process files in the browser rather than uploading them, and there is no account or paid tier. The site is supported by ads and available in English and Arabic, including Arabic OCR.",
    category: "automation",
    tags: ["pdf tools","file conversion","ocr","image tools","browser-based","arabic"],
    url: "https://anyfyle.com",
    pricing: "free",
    featured: false,
    logo: "🗂️",
    domain: "anyfyle.com",
    pros: [
          "Free with no account or watermark",
          "Most tools process files locally in the browser",
          "Broad coverage across PDF, image, video and archives",
          "English and Arabic interface with Arabic OCR"
    ],
    cons: [
          "Ad-supported",
          "Not every tool runs entirely on your device",
          "Large video files are limited by browser memory"
    ],
    useCases: [
          "Merging or compressing a PDF without uploading it",
          "Converting images or video for a quick task",
          "Extracting Arabic or English text from a scan"
    ],
  },
  {
    slug: "whiteboard-endless-ai",
    name: "Whiteboard by Endless AI",
    tagline: "Cross-platform whiteboard for teaching, coaching and PDF annotation",
    description: "Whiteboard by Endless AI is a visual workspace for teachers, tutors, coaches and students. You can write by hand or type, work on pages or an infinite canvas, and import PDFs and images to annotate, with sports tactics boards included for coaches. It runs on iPhone, iPad, Android, Mac, Windows and Linux, and is free to download with optional paid features.",
    category: "note-taking",
    tags: ["whiteboard","pdf annotation","teaching","tutoring","infinite canvas","sports tactics"],
    url: "https://endlessai.org/en-US/",
    pricing: "freemium",
    featured: false,
    logo: "🖊️",
    domain: "endlessai.org",
    pros: [
          "Runs on mobile, tablet and desktop, including Linux",
          "Imports and annotates PDFs and images",
          "Page-based or infinite canvas modes",
          "Tactics boards for sports coaching"
    ],
    cons: [
          "Prices for paid features are not shown on the website",
          "Paid features vary by platform",
          "Less suited to large-team collaboration than Miro or FigJam"
    ],
    useCases: [
          "Tutor working through math problems with a student",
          "Teacher annotating a PDF worksheet on a projector",
          "Coach drawing plays before a match"
    ],
  },
  {
    slug: "betterstage",
    name: "BetterStage",
    tagline: "Group Mac windows by project and switch whole workspaces across displays",
    description: "BetterStage is a Mac window and workspace manager that groups apps, windows and layouts into Stages, then switches the whole set across every display at once. Each display can use free placement or structured tiling with panes and tabs. The free tier includes three Stages, a lifetime Pro license starts at $19.99, and AI-suggested layouts are an optional extra.",
    category: "automation",
    tags: ["mac","window manager","workspaces","multi-monitor","tiling","productivity"],
    url: "https://betterstage.app",
    pricing: "freemium",
    featured: false,
    logo: "🪟",
    domain: "betterstage.app",
    pros: [
          "Switches an entire project setup across displays",
          "Permanent free tier with three Stages",
          "One-time Pro license rather than a subscription",
          "AI layouts can be reviewed and undone"
    ],
    cons: [
          "Mac only",
          "Tiling and saved workspaces require Pro",
          "Managed AI features cost extra each month"
    ],
    useCases: [
          "Developer switching between client projects",
          "Multi-monitor user keeping work and meetings separate",
          "Mac user who finds Stage Manager too limited"
    ],
  },
  {
    slug: "snapling",
    name: "Snapling",
    tagline: "Mac screenshot tool with OCR, GIF recording and searchable capture history",
    description: "Snapling is a macOS screenshot utility covering region, window and scrolling capture, GIF recording and on-device text recognition. It also keeps clipboard history and a searchable library of past captures, with translation and a background canvas for presentation. The free tier limits the capture library to 50 items, and Pro is a one-time $29 license for three devices.",
    category: "automation",
    tags: ["screenshots","mac","ocr","gif recorder","scrolling capture","clipboard history"],
    url: "https://getsnapling.com",
    pricing: "freemium",
    featured: false,
    logo: "📸",
    domain: "getsnapling.com",
    pros: [
          "One-time Pro license covers three devices",
          "Text recognition runs locally",
          "Scrolling capture and GIF recording included",
          "Searchable history of past captures"
    ],
    cons: [
          "Mac only",
          "Free capture library is capped at 50 items",
          "New product with few independent reviews"
    ],
    useCases: [
          "Support agent capturing and annotating steps",
          "Writer copying text out of an image",
          "Designer finding a screenshot taken weeks ago"
    ],
  },
  {
    slug: "borative",
    name: "Borative",
    tagline: "Tasks, notes, chat and project timelines in one workspace for small teams",
    description: "Borative is a web workspace that keeps tasks, subtasks, notes, chat and planning boards together for small teams. Team plans add Project Hub, with phases, dependencies and Gantt timelines. Solo costs $2.99 a month and Teams $6 per seat, both after a 7-day trial, and the interface is available in English, Spanish and Portuguese.",
    category: "project-management",
    tags: ["task management","team chat","notes","gantt","small teams","multilingual"],
    url: "https://www.borative.com/",
    pricing: "paid",
    featured: false,
    logo: "🗒️",
    domain: "borative.com",
    pros: [
          "Tasks, notes and chat in one place",
          "Low entry price for solo users",
          "Gantt planning included on team plans",
          "English, Spanish and Portuguese interface"
    ],
    cons: [
          "No permanent free plan, only a 7-day trial",
          "Solo plan is limited to 100 tasks",
          "AI assistant is a separate credit-based add-on"
    ],
    useCases: [
          "Small team replacing separate chat and task apps",
          "Freelancer organizing client work cheaply",
          "Bilingual team working in Spanish and English"
    ],
  },
  {
    slug: "flytivy-ai-planner",
    name: "Flytivy AI Planner",
    tagline: "Windows planner that turns tasks and deadlines into a daily or weekly schedule",
    description: "Flytivy AI Planner is a Windows app that builds a day or week plan from your tasks, priorities and deadlines, and reworks it when things change. It includes a Gantt timeline, focus mode and an AI coach. Manual tasks, calendar views and alarms are free, while AI credits are free only for the first two months, with Pro at $7.99 a month.",
    category: "ai-productivity",
    tags: ["ai planner","windows app","scheduling","gantt","task management"],
    url: "https://powercm-software.com/flytivyplanner/",
    pricing: "freemium",
    featured: false,
    logo: "📆",
    domain: "powercm-software.com",
    pros: [
          "Replans the day when priorities change",
          "Manual planning features do not use credits",
          "Gantt timeline for deadlines",
          "Available from the Microsoft Store"
    ],
    cons: [
          "Free AI credits stop after two months",
          "Windows only",
          "Google Calendar sync requires the top plan"
    ],
    useCases: [
          "Freelancer planning a week around deadlines",
          "Office worker reshuffling a day after a meeting runs over",
          "Windows user wanting a desktop alternative to web planners"
    ],
  },
  {
    slug: "briko-daily",
    name: "Briko Daily",
    tagline: "Android app that turns a stuck task into one small first step",
    description: "Briko Daily is an Android app for people who know what to do but struggle to begin. You speak or type a brain dump, and it creates tasks and reminders, then suggests one small physical action to start with. A free plan includes 100 AI credits and up to ten reminders a week, and the app is not a medical treatment.",
    category: "ai-productivity",
    tags: ["adhd","task initiation","reminders","android app","brain dump"],
    url: "https://taskmaster-ai-9bac1.web.app/",
    pricing: "freemium",
    featured: false,
    logo: "🧱",
    domain: "taskmaster-ai-9bac1.web.app",
    pros: [
          "Focuses on getting started rather than long lists",
          "Accepts voice or typed brain dumps",
          "Free plan to try",
          "Breaks big tasks into single steps"
    ],
    cons: [
          "Android only",
          "Paid plan prices are shown only in the app",
          "Free plan limits weekly reminders"
    ],
    useCases: [
          "Starting a chore you keep putting off",
          "Turning a messy list of thoughts into tasks",
          "Getting a call-style reminder to begin"
    ],
  },
  {
    slug: "fast-reply",
    name: "Fast Reply",
    tagline: "iPhone keyboard for saved replies, shortcuts and message templates",
    description: "Fast Reply is an iPhone keyboard for people who send the same answers all day. Type a short trigger to expand a full message, or browse your saved replies without leaving the conversation. Templates can include fill-in-the-blank fields, and Pro costs $19.99 a year or $2.99 a month after a free tier of five replies.",
    category: "communication",
    tags: ["text expander","iphone keyboard","saved replies","templates","customer messages"],
    url: "https://fastreplyapp.com/",
    pricing: "freemium",
    featured: false,
    logo: "⚡",
    domain: "fastreplyapp.com",
    pros: [
          "Works inside any messaging app",
          "Fill-in fields keep templates personal",
          "Free tier needs no account",
          "Low annual price"
    ],
    cons: [
          "iPhone only",
          "Free tier is limited to five replies",
          "Shared team library is not available yet"
    ],
    useCases: [
          "Realtor answering common listing questions",
          "Online seller sending shipping updates",
          "Photographer replying to booking requests"
    ],
  },
  {
    slug: "voicestream",
    name: "VoiceStream",
    tagline: "Live and offline AI transcription on iPhone, Mac and web, sold in hour packs",
    description: "VoiceStream records speech and turns it into transcripts and AI summaries across iPhone, Mac and the web. It offers real-time speech-to-text plus offline transcription of files up to four hours, with projects, search and a personal list of custom terms. Free use covers 30 minutes of real-time transcription a day and one hour of offline transcription, and one-time packs start at $0.99.",
    category: "ai-productivity",
    tags: ["transcription","speech to text","meeting notes","ai summaries","iphone","mac"],
    url: "https://usevoicestream.com/en/",
    pricing: "freemium",
    featured: false,
    logo: "🎧",
    domain: "usevoicestream.com",
    pros: [
          "One-time hour packs that do not expire",
          "Works on iPhone, Mac and web with sync",
          "Handles recordings up to four hours long",
          "Custom term list for names and jargon"
    ],
    cons: [
          "Free offline transcription is limited to one hour",
          "Real-time use is capped daily, even after buying a pack",
          "We found no independent reviews"
    ],
    useCases: [
          "Transcribing a meeting as it happens",
          "Turning a long interview recording into searchable text",
          "Occasional user who does not want a monthly plan"
    ],
  },
  {
    slug: "handy-tools",
    name: "Handy",
    tagline: "Free collection of 32 web tools for text, webpages, images, PDFs and data",
    description: "Handy gathers 32 small online utilities in one multilingual site, covering text, webpages, images, PDFs, developer data and a few AI tasks. You can search by name or filter by use case, and nothing needs installing. It also includes some tools built around Chinese cultural references, which sets it apart from the usual converter sites.",
    category: "automation",
    tags: ["online tools","pdf tools","image tools","text tools","multilingual","free tool"],
    url: "https://tools.parryqiu.com/en",
    pricing: "free",
    featured: false,
    logo: "🧰",
    domain: "tools.parryqiu.com",
    pros: [
          "Free to use",
          "Nothing to install",
          "Search and use-case filters",
          "Available in several languages"
    ],
    cons: [
          "Smaller range than the largest utility sites",
          "Individual tools are basic next to dedicated apps",
          "We found no independent reviews"
    ],
    useCases: [
          "Cleaning up a block of text",
          "Making a quick change to an image or PDF",
          "Formatting data during development work"
    ],
  },
  {
    slug: "diagrflow",
    name: "Diagrflow",
    tagline: "Free PRISMA 2020 flow diagram maker with SVG and PNG export",
    description: "Diagrflow builds the PRISMA 2020 flow diagram that systematic reviews are expected to include. You type in your record counts, preview the identification, screening, eligibility and included boxes, then export an SVG or PNG without a watermark. It does this one job only, so you still need separate software for screening and managing references.",
    category: "note-taking",
    tags: ["prisma 2020","systematic review","flow diagram","academic writing","research","free tool"],
    url: "https://diagrflow.com/",
    pricing: "free",
    featured: false,
    logo: "🔀",
    domain: "diagrflow.com",
    pros: [
          "Free with no watermark",
          "Exports SVG as well as PNG",
          "Preview updates before export",
          "No diagram software needed"
    ],
    cons: [
          "Only makes PRISMA flow diagrams",
          "Does not screen studies or manage references",
          "Check the result against the official PRISMA template before submitting"
    ],
    useCases: [
          "Graduate student preparing a systematic review",
          "Research team updating counts after a new search",
          "Author replacing a low-resolution figure for a journal"
    ],
  },
  {
    slug: "pressplayed",
    name: "PressPlayed",
    tagline: "RSS and news reader that reads articles aloud, one after another",
    description: "PressPlayed is a browser-based RSS reader for people who would rather listen than scroll. Add feeds, import an OPML file or follow a topic, and it narrates each article before moving to the next. It reads the text publishers make available and does not write AI summaries, so paywalled or shortened feeds may play only in part.",
    category: "note-taking",
    tags: ["rss reader","text to speech","news","opml","listening"],
    url: "https://pressplayed.com/",
    pricing: "free",
    featured: false,
    logo: "▶️",
    domain: "pressplayed.com",
    pros: [
          "Moves to the next article automatically",
          "Imports feeds from other readers through OPML",
          "Can be tried without an email address",
          "Designed to keep playing with the phone locked"
    ],
    cons: [
          "Daily narration allowance",
          "Needs an internet connection",
          "Paywalled and summary-only feeds may not play in full"
    ],
    useCases: [
          "Catching up on industry news during a commute",
          "Listening to blogs while doing chores",
          "Moving an existing feed list to an audio reader"
    ],
  },
  {
    slug: "randomizerlab",
    name: "RandomizerLab",
    tagline: "Free picker wheels, list shufflers, random generators and group makers",
    description: "RandomizerLab is a set of browser tools for making random choices, including picker wheels, list shufflers, group makers and a Secret Santa generator. You can type a list, import a CSV or start from a ready-made wheel. Lists stay in your browser, and an account is needed only for private cloud copies.",
    category: "automation",
    tags: ["random generator","picker wheel","team maker","list shuffler","classroom tools"],
    url: "https://randomizerlab.com/",
    pricing: "freemium",
    featured: false,
    logo: "🎡",
    domain: "randomizerlab.com",
    pros: [
          "No account needed for the public tools",
          "Lists stay in your browser by default",
          "CSV import for longer lists",
          "Many ready-made wheels"
    ],
    cons: [
          "We could not find a public price for the Plus plan",
          "Cloud copies need an account",
          "Many free wheel spinners offer similar features"
    ],
    useCases: [
          "Teacher picking students or making groups",
          "Team deciding who presents first",
          "Host running a prize draw or Secret Santa"
    ],
  },
  {
    slug: "lossyinfo",
    name: "LossyInfo",
    tagline: "Free browser tools and sourced fact checks for people who work with information",
    description: "LossyInfo pairs small browser tools with a Claim Ledger, a set of fact checks that link to their sources. The tools include a JPEG compression comparison, a timeline maker, a tracking link cleaner and a historical US dollar calculator. Files and links stay in your browser, and paid research help is available for creators.",
    category: "automation",
    tags: ["fact checking","link cleaner","timeline maker","image compression","free tool"],
    url: "https://lossyinfo.xyz/",
    pricing: "free",
    featured: false,
    logo: "🔍",
    domain: "lossyinfo.xyz",
    pros: [
          "Tools are free",
          "Files stay in your browser",
          "Claim checks link to sources",
          "Explains the limits of each tool"
    ],
    cons: [
          "Small set of tools",
          "Claim Ledger covers a narrow range of topics",
          "One-person project"
    ],
    useCases: [
          "Removing tracking codes before sharing a link",
          "Comparing image quality with file size",
          "Putting dates in order for an article or script"
    ],
  },
  {
    slug: "everypdftool",
    name: "EveryPDFTool",
    tagline: "More than 40 free PDF tools for compressing, merging, converting and checking",
    description: "EveryPDFTool is a free website for common PDF jobs such as merging, compressing, splitting and converting. It also has less common checks, including page size, metadata and orientation. No account is needed, but files are generally uploaded to its server for processing, so use another option for confidential documents.",
    category: "automation",
    tags: ["pdf tools","compress pdf","merge pdf","pdf converter","metadata","free tool"],
    url: "https://everypdftool.com/",
    pricing: "free",
    featured: false,
    logo: "📄",
    domain: "everypdftool.com",
    pros: [
          "Free with no account",
          "More than 40 tools",
          "Useful checks for metadata and page size",
          "Merges up to 20 files at once"
    ],
    cons: [
          "Files are processed on a server, not on your device",
          "Compression is limited to 50 MB per file",
          "Cannot merge password-protected PDFs"
    ],
    useCases: [
          "Shrinking a PDF for an email attachment",
          "Combining scanned pages into one file",
          "Checking page sizes before printing"
    ],
  },
  {
    slug: "sadfinder",
    name: "SADFinder",
    tagline: "Keyboard-first file manager for Mac with tabs, filtering and window snapping",
    description: "SADFinder is a native Mac app for people who find Finder slow to use from the keyboard. It adds an editable path bar, quick folder filtering, cut and paste for files, and window snapping. It costs $5 a month, $29 a year or $49 for a lifetime license, covers up to three Macs, and has a 7-day trial.",
    category: "automation",
    tags: ["mac","file manager","finder alternative","keyboard shortcuts","window snapping"],
    url: "https://sadfinder.com/",
    pricing: "paid",
    featured: false,
    logo: "📁",
    domain: "sadfinder.com",
    pros: [
          "Most actions work from the keyboard",
          "Lifetime license available",
          "One license covers three Macs",
          "Trial does not require a card"
    ],
    cons: [
          "Requires macOS Sequoia or later",
          "No free plan after the trial",
          "We found no independent reviews"
    ],
    useCases: [
          "Moving from Windows and missing cut and paste for files",
          "Developer jumping between deep folders",
          "Arranging file windows without another app"
    ],
  },
  {
    slug: "device-test",
    name: "Device-Test",
    tagline: "Check your microphone, camera and screen sharing before a call",
    description: "Device-Test is a free browser tool for checking your microphone, webcam and screen sharing before a meeting or recording. It shows a live sound level, a camera preview and your browser's sharing options, and the site says nothing is recorded or sent. It cannot check settings inside Zoom, Meet or Teams, so use their own preview as well.",
    category: "communication",
    tags: ["microphone test","webcam test","screen sharing","video calls","free tool"],
    url: "https://device-test.com",
    pricing: "free",
    featured: false,
    logo: "🎤",
    domain: "device-test.com",
    pros: [
          "Free with no account",
          "Tests run in your browser",
          "Lets you choose between several cameras",
          "Explains what it cannot check"
    ],
    cons: [
          "Does not test your meeting app's settings",
          "Does not measure internet speed",
          "Most meeting apps include a basic preview"
    ],
    useCases: [
          "Checking a new headset before an interview",
          "Helping a relative fix a camera",
          "Testing screen sharing before a webinar"
    ],
  },
  {
    slug: "pidock",
    name: "piDock",
    tagline: "Group Windows desktop files, folders and tools into tidy docks",
    description: "piDock organizes a crowded Windows desktop into movable docks for files, folders, drives, Git projects and more. An encrypted Vault holds sensitive files and notes, and an optional AI organizer sorts items with a model that runs on your computer. After a 7-day trial it costs a one-time CAD $20 per device, and it is free for some groups, including students and teachers.",
    category: "automation",
    tags: ["windows app","desktop organizer","file management","encrypted vault","one-time purchase"],
    url: "https://www.pidock.com",
    pricing: "paid",
    featured: false,
    logo: "🪟",
    domain: "pidock.com",
    pros: [
          "One-time price",
          "AI sorting runs locally",
          "Encrypted Vault for sensitive items",
          "Free for students, teachers and some other groups"
    ],
    cons: [
          "Windows only",
          "License covers one device",
          "Free alternatives exist for basic desktop grouping"
    ],
    useCases: [
          "Clearing a desktop full of files",
          "Keeping project folders within reach",
          "Student organizing course material"
    ],
  },
  {
    slug: "turborechner",
    name: "Turborechner",
    tagline: "Free percentage, VAT and tip calculators in German and English, with formulas shown",
    description: "Turborechner is a free set of web calculators centered on percentages, covering increases, decreases, differences, VAT and fraction or decimal conversions. The formula is shown alongside the calculators, which helps when checking homework or an invoice. The site is mainly in German, with an English version of the percentage calculator.",
    category: "automation",
    tags: ["percentage calculator","vat","german","tip calculator","free tool"],
    url: "https://turborechner.de/prozentrechner",
    pricing: "free",
    featured: false,
    logo: "➗",
    domain: "turborechner.de",
    pros: [
          "Free to use",
          "Shows the formula as well as the answer",
          "Handles VAT in both directions",
          "Separate tools for change, difference and conversions"
    ],
    cons: [
          "Most pages are in German",
          "Narrow focus on percentage math",
          "We found no independent reviews"
    ],
    useCases: [
          "Student checking percentage homework",
          "Freelancer working out VAT on an invoice",
          "Shopper comparing discounts"
    ],
  },
  {
    slug: "conveerter",
    name: "Conveerter",
    tagline: "Free online converters, calculators and text tools with no account",
    description: "Conveerter is a free collection of browser tools for PDFs, images, video, units, text and data. Alongside the usual converters it has a speech-to-text tool and a short link analyzer. The site says no account or paid plan is needed, which suits quick one-off jobs more than regular heavy work.",
    category: "automation",
    tags: ["file conversion","unit converter","pdf tools","speech to text","free tool"],
    url: "https://conveerter.com/",
    pricing: "free",
    featured: false,
    logo: "🔄",
    domain: "conveerter.com",
    pros: [
          "Free with no registration",
          "Wide mix of file, unit and text tools",
          "Speech to text exports TXT or DOCX",
          "Nothing to install"
    ],
    cons: [
          "Individual tools are basic next to dedicated apps",
          "Check how files are handled before using confidential documents",
          "We found no independent reviews"
    ],
    useCases: [
          "Converting a PDF for a quick edit",
          "Changing cooking or travel units",
          "Dictating a short note into text"
    ],
  },
  {
    slug: "cutlistengine",
    name: "CutListEngine",
    tagline: "Free cut list optimizer for plywood, MDF and other sheet materials",
    description: "CutListEngine turns a list of parts into a cutting plan for rectangular sheet goods, taking blade width, margins and grain rotation into account. You can compare free nesting with guillotine layouts and export the plan as CSV, PNG or PDF. The calculator is free without an account, and Pro at $9 a month adds cloud projects and reusable libraries, not better cutting plans.",
    category: "automation",
    tags: ["cut list","woodworking","plywood","sheet optimization","free tool"],
    url: "https://cutlistengine.com/",
    pricing: "freemium",
    featured: false,
    logo: "🪚",
    domain: "cutlistengine.com",
    pros: [
          "Full calculator is free with no account",
          "Allows for blade width and margins",
          "Compares two layout methods",
          "Exports CSV, PNG and PDF"
    ],
    cons: [
          "Handles rectangular sheets only",
          "Saving projects to the cloud requires Pro",
          "Offcut stock is not updated automatically"
    ],
    useCases: [
          "Woodworker planning cabinet parts",
          "Small shop estimating how many sheets to buy",
          "DIYer reducing plywood waste"
    ],
  },
  {
    slug: "presentwell",
    name: "PresentWell",
    tagline: "Practice a more relaxed expression for video calls on iPhone and iPad",
    description: "PresentWell is a camera-presence coach for people who feel stiff or tense on video. A 45-second check learns your relaxed expression, then short exercises work on smile, gaze and facial tension. The developer says analysis runs on your device and no video is uploaded. One check is free, and Pro costs $12.99 a month or $59.99 a year.",
    category: "ai-productivity",
    tags: ["video calls","camera presence","interview practice","on-device ai","iphone"],
    url: "https://presentwell.tepesoft.com",
    pricing: "freemium",
    featured: false,
    logo: "🙂",
    domain: "presentwell.tepesoft.com",
    pros: [
          "Face analysis runs on the device",
          "Checks take under a minute",
          "One free baseline check",
          "Focused on a specific video call problem"
    ],
    cons: [
          "Later checks need a subscription",
          "iPhone and iPad only",
          "Not a medical or mental health tool"
    ],
    useCases: [
          "Preparing for a video interview",
          "Warming up before recording a message",
          "Remote worker who looks tense on calls"
    ],
  },
  {
    slug: "calkulator",
    name: "Calkulator",
    tagline: "Free calculators for age, time, sleep, BMI and work hours",
    description: "Calkulator is a free site with calculators for everyday questions, including exact age, adding or subtracting time, sleep schedules, BMI and work hours. The age tool also shows a birthday countdown and the weekday you were born. It is handy for quick answers, but the health results are general estimates and its terms allow personal use only.",
    category: "time-tracking",
    tags: ["age calculator","time calculator","sleep calculator","bmi","free tool"],
    url: "https://calkulator.org",
    pricing: "free",
    featured: false,
    logo: "🎂",
    domain: "calkulator.org",
    pros: [
          "Free to use",
          "Covers dates, time, sleep and health",
          "Time tool handles sums that pass midnight",
          "Birthday countdown in the age tool"
    ],
    cons: [
          "Terms limit it to personal, non-commercial use",
          "Health figures are general estimates",
          "Many free sites offer similar calculators"
    ],
    useCases: [
          "Finding an exact age for a form",
          "Adding up hours and minutes",
          "Working out a bedtime from a wake-up time"
    ],
  },
  {
    slug: "discord-time-converter",
    name: "Discord Time Converter",
    tagline: "Create Discord timestamps that show in each reader's own time zone",
    description: "Discord Time Converter turns a date and time zone into the code Discord uses for local times and countdowns. It covers all nine styles, previews each one and can decode an existing timestamp. It is free without an account and is not an official Discord tool.",
    category: "communication",
    tags: ["discord","timestamps","time zones","community tools","free tool"],
    url: "https://discordtimeconverter.org/",
    pricing: "free",
    featured: false,
    logo: "🕒",
    domain: "discordtimeconverter.org",
    pros: [
          "Free with no signup",
          "Previews all nine formats",
          "Decodes existing timestamps",
          "Works on a phone browser"
    ],
    cons: [
          "Only useful for Discord",
          "Repeating events need a new code each time",
          "Discord has its own way to insert a time"
    ],
    useCases: [
          "Announcing a game night across time zones",
          "Adding a countdown to a server event",
          "Working out what a timestamp code means"
    ],
  },
  {
    slug: "files-converter",
    name: "Files Converter",
    tagline: "More than 300 free file tools that run in your browser",
    description: "Files Converter brings together over 300 tools for PDFs, images and other files, including merging, splitting, compressing and converting. The site says files are handled on your device and not uploaded, and no account is needed. Very large files depend on how much memory your browser has.",
    category: "automation",
    tags: ["file conversion","pdf tools","image compression","browser-based","free tool"],
    url: "https://filesconv.online",
    pricing: "free",
    featured: false,
    logo: "🗃️",
    domain: "filesconv.online",
    pros: [
          "No account needed",
          "Files stay on your device, according to the site",
          "Large range of tools",
          "Nothing to install"
    ],
    cons: [
          "Large files can strain the browser",
          "Individual tools are basic",
          "We found no independent reviews"
    ],
    useCases: [
          "Merging PDFs before sending them",
          "Compressing images for a website",
          "Turning a set of photos into one PDF"
    ],
  },
  {
    slug: "qr-code-generator-for-business-card",
    name: "QR Code Generator for Business Card",
    tagline: "Chrome extension that turns your contact details into a vCard QR code",
    description: "This Chrome extension makes a QR code that saves your contact details to someone's phone when they scan it. You can include your name, job title, phone number, email, company and website. It does this one job without the extra options of larger QR tools, and the details are visible to anyone who scans the code.",
    category: "communication",
    tags: ["qr code","vcard","business card","networking","chrome extension"],
    url: "https://chromewebstore.google.com/detail/qr-code-generator-for-bus/fmikabjigpmpifjemcdnlemmenlpmpbg",
    pricing: "free",
    featured: false,
    logo: "📇",
    domain: "chromewebstore.google.com",
    pros: [
          "Free to use",
          "Uses the standard contact format phones recognize",
          "Quick to set up",
          "No app needed by the person scanning"
    ],
    cons: [
          "Chrome only",
          "No logo or color options are mentioned",
          "You need a new code when your details change"
    ],
    useCases: [
          "Sharing contact details at a conference",
          "Adding a code to a printed card",
          "Freelancer putting a code on a slide"
    ],
  },
  {
    slug: "altftool",
    name: "AltFTool",
    tagline: "Thousands of free browser tools for files, text, code and calculations",
    description: "AltFTool is a very large collection of free online tools, including converters, PDF and image editors, calculators, developer helpers and small games. No account is needed, and the site is paid for by ads. It says most file tools work on your device and labels the few that send images to a server.",
    category: "automation",
    tags: ["online tools","pdf tools","calculators","developer utilities","free tool"],
    url: "https://www.altftool.com/",
    pricing: "free",
    featured: false,
    logo: "🧰",
    domain: "altftool.com",
    pros: [
          "Free with no account",
          "Covers a wide range of small jobs",
          "Most file tools work on your device",
          "Labels tools that use a server"
    ],
    cons: [
          "Supported by ads",
          "The size of the catalog makes quality uneven",
          "Tool counts differ between pages"
    ],
    useCases: [
          "Compressing an image quickly",
          "Formatting JSON while coding",
          "Merging PDFs without installing software"
    ],
  },
  {
    slug: "wellsplit",
    name: "WellSplit",
    tagline: "Free calculators for splitting rent, bills and group costs fairly",
    description: "WellSplit is a set of free web calculators for sharing costs between couples, roommates and groups. It can divide household bills by income and rent by room size, as well as splitting a shared expense. It works out the numbers only, so you will need another app to track who has paid over time.",
    category: "automation",
    tags: ["bill splitting","rent split","expense calculator","roommates","free tool"],
    url: "https://www.wellsplit.net/",
    pricing: "free",
    featured: false,
    logo: "🧮",
    domain: "wellsplit.net",
    pros: [
          "Free to use",
          "Splits household bills by income",
          "Weighs rent by room size",
          "Separate calculators for couples, roommates and groups"
    ],
    cons: [
          "No running balance or payment tracking described",
          "The homepage does not say how entries are handled",
          "We found no independent reviews"
    ],
    useCases: [
          "Couple sharing bills on different incomes",
          "Roommates agreeing on rent for unequal rooms",
          "Friends dividing the cost of a trip"
    ],
  },
];
