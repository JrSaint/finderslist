export type TimeTrackingCategory = "freelancer" | "team-management" | "project-billing" | "employee-monitoring" | "enterprise";

export interface TimeTrackingTool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: TimeTrackingCategory;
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

export const TIME_TRACKING_CATEGORIES: Record<TimeTrackingCategory, { label: string; emoji: string; description: string; gradient: string; guide?: string }> = {
  "freelancer": { label: "Freelancer & Solo", emoji: "🧑‍💻", description: "Simple time trackers for freelancers, consultants, and independent professionals.", gradient: "from-amber-600/30 to-yellow-800/40", guide: "Freelancer time trackers offer simple one-click timers, manual time entry, and basic reporting designed for independent professionals who bill clients by the hour. They are best for solo consultants, freelance designers, and developers who need to accurately log billable hours without complexity. Look for tools with mobile apps, browser extensions, and the ability to generate professional time reports for clients." },
  "team-management": { label: "Team Time Tracking", emoji: "👥", description: "Time tracking tools for teams with reporting, approvals, and timesheets.", gradient: "from-blue-600/30 to-indigo-800/40", guide: "Team time tracking tools provide timesheet management, manager approvals, and aggregate reporting across departments and projects for organizations with multiple employees. They are ideal for agencies, professional services firms, and any team that needs to track where collective time is spent. Evaluate tools based on timesheet approval workflows, overtime tracking, PTO management, and the quality of team-level utilization reports." },
  "project-billing": { label: "Project & Billing", emoji: "💰", description: "Time tracking integrated with project management, invoicing, and client billing.", gradient: "from-green-600/30 to-emerald-800/40", guide: "Project and billing tools combine time tracking with project budgets, expense tracking, and invoicing so you can go from logged hours to client invoice in a single workflow. They are best for agencies and consultancies that need to monitor project profitability and bill clients accurately. Prioritize tools with real-time budget burn-rate dashboards, customizable billing rates per project or team member, and direct integration with accounting software." },
  "employee-monitoring": { label: "Employee Monitoring", emoji: "📊", description: "Time tracking with productivity monitoring, screenshots, and activity levels.", gradient: "from-red-600/30 to-rose-800/40", guide: "Employee monitoring tools combine time tracking with productivity metrics like screenshot capture, application usage tracking, and activity level scoring. They are designed for organizations managing remote teams who need visibility into how work hours are being spent. Consider the privacy implications carefully and look for tools that offer transparent monitoring policies, employee-facing dashboards, and the ability to blur or disable screenshots for sensitive work." },
  "enterprise": { label: "Enterprise Timekeeping", emoji: "🏢", description: "Enterprise-grade time and attendance for large organizations and compliance.", gradient: "from-purple-600/30 to-violet-800/40", guide: "Enterprise timekeeping systems handle complex time and attendance requirements for large organizations including shift scheduling, labor law compliance, union rules, and multi-location workforce management. They are best for companies with hundreds or thousands of employees who need to comply with FLSA, state labor laws, and industry-specific regulations. Look for systems with biometric clock-in options, automated compliance alerts, and deep integration with your HRIS and payroll systems." },
};

export const TIME_TRACKING_EDITORIAL = {
  title: "How to Choose the Right Time Tracking Software in 2026",
  intro: `Time tracking software records how employees, freelancers, and contractors spend their working hours, providing data for payroll, client billing, project management, and productivity analysis. Whether you are a freelancer billing clients by the hour, a services firm tracking project profitability, or an enterprise managing compliance with labor regulations, accurate time tracking is the foundation for fair compensation and sound business decisions.\n\nThe market ranges from simple timer apps for individual freelancers to enterprise platforms with GPS tracking, screenshot monitoring, and biometric clock-in. Mid-market solutions like Toggl Track, Harvest, and Clockify sit in the sweet spot for most teams, offering one-click timers, project-based tracking, invoicing integrations, and reporting dashboards without the surveillance feel of employee monitoring tools.\n\nThe biggest challenge with time tracking is adoption. If the tool is cumbersome or feels invasive, people will not use it consistently, and inaccurate data is worse than no data. Choose software that minimizes friction: browser extensions, mobile apps, calendar integrations, and automatic time suggestions based on app usage all help. The best tools make tracking so effortless that it becomes a natural part of the workday rather than an administrative burden.`,
  buyerGuide: [
    "Ease of use -- Time tracking only works if people actually use it. Prioritize tools with one-click timers, mobile apps, browser extensions, and calendar integrations that make logging time nearly effortless.",
    "Billing and invoicing -- If you bill clients for time, look for tools that convert tracked hours directly into invoices with customizable rates, expense tracking, and integrations with accounting software like QuickBooks or Xero.",
    "Project profitability reporting -- The best tools show real-time project budgets, burn rates, and profitability metrics so you can spot projects going over budget before it is too late to course-correct.",
    "Integrations -- Time tracking data needs to flow into your project management, payroll, and accounting systems. Check for native integrations with the tools your team already uses, such as Asana, Jira, Slack, or Gusto.",
    "Privacy vs. monitoring balance -- Some tools include screenshot capture, keystroke logging, and app monitoring. Consider your team culture carefully, as invasive monitoring can destroy trust and morale even if the data is useful to management.",
  ],
  faq: [
    {
      question: "What is the best free time tracking tool?",
      answer: "Toggl Track and Clockify both offer generous free tiers. Toggl Track's free plan supports up to 5 users with core time tracking features. Clockify is free for unlimited users with basic tracking and reporting, making it a popular choice for small teams and freelancers.",
    },
    {
      question: "How do I get my team to actually track their time?",
      answer: "Choose a tool with minimal friction (one-click timers, mobile app, integrations with existing tools), explain why tracking matters for the business, and lead by example. Avoid overly invasive monitoring features that create resentment. Some teams find that making time data transparent and using it for project planning rather than surveillance increases voluntary adoption.",
    },
    {
      question: "Should freelancers track time even on fixed-price projects?",
      answer: "Absolutely. Tracking time on fixed-price projects helps you understand your actual hourly rate, identify which projects and clients are most profitable, and price future work more accurately. Many freelancers discover they are earning far less per hour on certain projects than they assumed.",
    },
  ],
};

export const TIME_TRACKING_TOOLS: TimeTrackingTool[] = [
  {
    slug: "toggl-track",
    name: "Toggl Track",
    tagline: "The simplest and most popular time tracker for teams and freelancers",
    description: "Toggl Track is the most widely used time tracking tool, loved for its simplicity and beautiful design. Starting a timer takes one click — no complex setup or training. It works across web, desktop, mobile, and 100+ integrations. The reporting is powerful despite the simple interface: detailed breakdowns by project, client, tag, and team member. Toggl Track's freemium model includes unlimited tracking for up to 5 users. It's the go-to recommendation for anyone getting started with time tracking.",
    category: "freelancer",
    tags: ["toggl", "time tracking", "simple", "reports", "integrations", "freelancer"],
    url: "https://toggl.com/track/",
    affiliateUrl: "https://toggl.com/track/",
    pricing: "freemium",
    featured: true,
    logo: "⏱️",
    domain: "toggl.com",
    pros: ["Incredibly simple — one-click timer with zero learning curve", "Beautiful, intuitive interface across all platforms", "Free plan includes unlimited tracking for up to 5 users", "100+ integrations with project management and productivity tools", "Powerful reporting with filters by project, client, and team member"],
    cons: ["No built-in invoicing — requires integration with billing tools", "Employee monitoring features are minimal (by design)", "Advanced features like time estimates require paid plan", "No GPS or location tracking for field teams"],
    useCases: ["Freelancers tracking billable hours across multiple clients", "Small teams wanting simple time tracking with team reporting", "Agencies needing project-level time data for profitability analysis"],
  },
  {
    slug: "harvest",
    name: "Harvest",
    tagline: "Time tracking and invoicing for teams that bill clients by the hour",
    description: "Harvest combines time tracking with invoicing and expense tracking — making it ideal for agencies, consultants, and professional services firms. Track time, then convert it directly into invoices with one click. Harvest's budget tracking warns you when projects approach their hour limits, and capacity reports show who's overworked or underutilized. It integrates with QuickBooks, Xero, Stripe, and PayPal for seamless billing workflows. Harvest has been around since 2006 — it's mature, stable, and battle-tested.",
    category: "project-billing",
    tags: ["harvest", "time tracking", "invoicing", "expense tracking", "budgets", "agencies"],
    url: "https://www.getharvest.com",
    affiliateUrl: "https://www.getharvest.com",
    pricing: "freemium",
    featured: true,
    logo: "🌾",
    domain: "getharvest.com",
    pros: ["One-click time-to-invoice conversion saves hours on billing", "Budget tracking alerts when projects approach hour limits", "Capacity reports show team utilization and availability", "Integrates with QuickBooks, Xero, Stripe for complete billing workflow", "Mature and stable — 17+ years of continuous development"],
    cons: ["Interface design hasn't evolved much — can feel dated", "Reporting is good but not as visual as Toggl Track", "No employee monitoring or screenshot features", "Free plan limited to 1 user and 2 projects"],
    useCases: ["Agencies billing clients by the hour with direct time-to-invoice flow", "Professional services firms tracking project budgets and team capacity", "Consultants needing integrated time tracking and invoicing"],
  },
  {
    slug: "clockify",
    name: "Clockify",
    tagline: "100% free time tracker for teams of any size — unlimited users",
    description: "Clockify stands out by offering free time tracking for unlimited users with no restrictions on projects or tracking — making it the most generous free tier in the category. It includes timesheets, calendar view, kiosk mode (for on-site clocking), and detailed reporting. Paid plans add time-off tracking, invoicing, expenses, scheduling, and admin features. For teams that need basic time tracking without any budget, Clockify is unbeatable.",
    category: "team-management",
    tags: ["clockify", "free time tracking", "unlimited users", "timesheets", "kiosk", "team tracking"],
    url: "https://clockify.me",
    pricing: "freemium",
    featured: true,
    logo: "🕐",
    domain: "clockify.me",
    pros: ["Free for unlimited users — no restrictions on tracking or projects", "Timesheets, kiosk mode, and calendar view included free", "Works across web, desktop, mobile, and browser extensions", "Paid plans are very affordable ($3.99-$11.99/user/mo)", "Detailed reporting with export to PDF, CSV, and Excel"],
    cons: ["Free plan lacks time-off tracking, invoicing, and scheduling", "Interface is functional but not as polished as Toggl Track", "Integrations are more limited than Toggl or Harvest", "Advanced reporting requires paid plans"],
    useCases: ["Large teams needing free time tracking for all members", "Nonprofits and startups with zero budget for time tracking tools", "Organizations wanting basic timesheets with kiosk-style clocking"],
  },
  {
    slug: "time-doctor",
    name: "Time Doctor",
    tagline: "Time tracking with productivity monitoring for remote and distributed teams",
    description: "Time Doctor combines time tracking with employee productivity monitoring. It captures screenshots, tracks application and website usage, measures activity levels (keyboard/mouse), and provides distraction alerts. Managers get detailed reports on how time is spent, making it popular with remote-first companies wanting accountability without micromanagement. Used by companies like Ericsson, Verizon, and Re/Max. The tool is controversial — some see it as essential for remote team management, others view it as surveillance.",
    category: "employee-monitoring",
    tags: ["time doctor", "employee monitoring", "screenshots", "productivity tracking", "remote teams", "activity levels"],
    url: "https://www.timedoctor.com",
    affiliateUrl: "https://www.timedoctor.com",
    pricing: "paid",
    featured: true,
    logo: "👨‍⚕️",
    domain: "timedoctor.com",
    pros: ["Detailed productivity insights: app usage, web browsing, activity levels", "Configurable screenshot frequency (or disable entirely)", "Distraction alerts help employees stay focused in real time", "Payroll integration for automated payment based on tracked hours", "Strong API and integrations with project management tools"],
    cons: ["Can feel invasive — employee trust and morale considerations", "Screenshot feature raises privacy concerns in some jurisdictions", "Setup and onboarding require clear communication with team", "Pricing at $7-20/user/mo can be significant for large teams"],
    useCases: ["Remote companies needing visibility into distributed team productivity", "Outsourcing firms tracking contractor hours and deliverables", "Managers wanting to identify workflow bottlenecks and time waste"],
  },
  {
    slug: "hubstaff",
    name: "Hubstaff",
    tagline: "Time tracking with GPS, activity monitoring, and workforce management",
    description: "Hubstaff provides time tracking with GPS location tracking, activity monitoring, automated payroll, and workforce management. It's designed for both desk workers and field teams — GPS tracking and geofencing are standout features for construction, cleaning, and delivery businesses. The platform includes project budgets, client invoicing, and detailed productivity reports. Hubstaff has grown into a workforce management suite beyond just time tracking.",
    category: "employee-monitoring",
    tags: ["hubstaff", "gps tracking", "workforce management", "geofencing", "payroll", "field teams"],
    url: "https://hubstaff.com",
    affiliateUrl: "https://hubstaff.com",
    pricing: "freemium",
    featured: true,
    logo: "📍",
    domain: "hubstaff.com",
    pros: ["GPS tracking and geofencing ideal for field and mobile teams", "Automated payroll based on tracked hours", "Activity monitoring with configurable intensity", "Project budgets and client invoicing built in", "Workforce scheduling and shift management"],
    cons: ["Full feature set can feel overwhelming to set up", "GPS tracking raises privacy concerns with some employees", "Interface is feature-dense but not the most intuitive", "Battery drain from GPS tracking on mobile devices"],
    useCases: ["Field service companies tracking mobile worker locations and hours", "Construction firms needing GPS-verified time tracking and job costing", "Remote teams wanting time tracking integrated with payroll"],
  },
  { slug: "everhour", name: "Everhour", tagline: "Time tracking that lives inside your project management tool", description: "Everhour integrates directly into Asana, Jira, Trello, Monday.com, and other project management tools. Instead of switching to a separate time tracker, you track time right inside tasks and tickets. This native integration approach drives higher adoption since the timer is always visible where work happens.", category: "project-billing", tags: ["everhour", "asana integration", "jira", "trello", "native integration", "project billing"], url: "https://everhour.com", pricing: "freemium", featured: false, logo: "⏰", domain: "everhour.com", pros: ["Native integration embeds timers directly in Asana, Jira, Trello, and Monday.com", "Higher adoption rates since tracking happens where work already occurs", "Project budgets and billing rates built into the time tracking workflow", "Free plan available for up to 5 users"], cons: ["Only useful if your team uses a supported project management tool", "Standalone experience without PM integration is limited", "Reporting is less comprehensive than dedicated time tracking platforms"], useCases: ["Agency team tracking billable hours directly inside Asana project tasks", "Development team logging time against Jira tickets without switching tools", "Project manager monitoring budgets in real time through native PM integration"] },
  { slug: "rescuetime", name: "RescueTime", tagline: "Automatic time tracking that runs in the background and reports your digital habits", description: "RescueTime automatically tracks how you spend time on your computer and phone — no timers to start or stop. It categorizes time as productive or distracting and provides daily/weekly reports. FocusTime blocks distracting websites during work hours. Ideal for individuals wanting self-awareness about their digital habits.", category: "freelancer", tags: ["rescuetime", "automatic tracking", "productivity", "focus time", "digital habits", "self-awareness"], url: "https://www.rescuetime.com", pricing: "freemium", featured: false, logo: "🛟", domain: "rescuetime.com", pros: ["Fully automatic — no timers to start or stop, runs silently in background", "Categorizes time as productive or distracting with daily and weekly reports", "FocusTime feature blocks distracting websites during work hours", "Works across computer and phone for comprehensive time awareness"], cons: ["Not designed for client billing or project-based time tracking", "Automatic categorization can misclassify some apps and websites", "Privacy-conscious users may be uncomfortable with background app monitoring"], useCases: ["Freelancer wanting to understand how much time is lost to distractions daily", "Remote worker seeking self-awareness about digital habits and productivity patterns", "Individual using FocusTime to block social media during deep work hours"] },
  { slug: "paymo", name: "Paymo", tagline: "Time tracking, project management, and invoicing in one platform", description: "Paymo combines task management, time tracking, resource scheduling, and invoicing for agencies and professional services. Its visual Gantt charts, Kanban boards, and resource scheduling give a holistic view of projects alongside time data. Good for small agencies wanting one tool for project and billing management.", category: "project-billing", tags: ["paymo", "project management", "invoicing", "gantt charts", "resource scheduling", "agencies"], url: "https://www.paymoapp.com", pricing: "freemium", featured: false, logo: "💵", domain: "paymoapp.com", pros: ["Combines project management, time tracking, and invoicing in one tool", "Visual Gantt charts and Kanban boards alongside time data", "Resource scheduling shows team availability and workload", "Free plan available for solo users"], cons: ["Jack-of-all-trades approach means each feature is less deep than specialized tools", "Interface can feel cluttered with so many features in one platform", "Larger teams may outgrow the platform's project management capabilities"], useCases: ["Small agency wanting one platform for project management, time tracking, and invoicing", "Freelancer needing Gantt chart planning with integrated time tracking and billing", "Professional services firm tracking resource utilization alongside project timelines"] },
  { slug: "timely-app", name: "Timely", tagline: "AI-powered automatic time tracking that removes the burden of manual logging", description: "Timely uses AI to automatically track everything you work on and drafts timesheets for you. It monitors apps, documents, meetings, and websites to create an accurate timeline of your day. You review and approve the AI-drafted entries. Timely removes the biggest pain point of time tracking: remembering to do it.", category: "team-management", tags: ["timely", "ai time tracking", "automatic", "memory timeline", "privacy-first", "smart scheduling"], url: "https://timelyapp.com", pricing: "paid", featured: false, logo: "🤖", domain: "timelyapp.com", pros: ["AI automatically drafts timesheets based on app, document, and meeting activity", "Eliminates the biggest pain point of time tracking — forgetting to log hours", "Privacy-first design keeps personal data visible only to each individual user", "Memory timeline creates a complete picture of each workday"], cons: ["No free plan — all tiers require a paid subscription", "AI draft accuracy varies and still requires manual review and approval", "Pricing at $9-16/user/month is higher than simpler alternatives"], useCases: ["Team that loses hours weekly to manual timesheet completion wanting AI automation", "Agency needing accurate time data without the friction of manual timers", "Professional who frequently forgets to start timers and wants passive tracking"] },
  { slug: "deputy", name: "Deputy", tagline: "Workforce management with scheduling, time tracking, and compliance", description: "Deputy is a workforce management platform combining employee scheduling, time and attendance, task management, and compliance. It features AI-powered auto-scheduling, GPS clock-in, and break compliance tracking. Used by 365,000+ businesses for shift-based workforce management.", category: "enterprise", tags: ["deputy", "workforce management", "scheduling", "shift management", "compliance", "gps clock-in"], url: "https://www.deputy.com", pricing: "paid", featured: false, logo: "⭐", domain: "deputy.com", pros: ["AI-powered auto-scheduling creates optimal shift plans automatically", "GPS clock-in and break compliance tracking for labor law adherence", "Used by 365,000+ businesses — proven at scale", "Integrates with major payroll and POS systems"], cons: ["Primarily designed for shift-based work — less useful for salaried knowledge workers", "Feature density requires training for managers and employees", "Per-user pricing can add up quickly for large hourly workforces"], useCases: ["Restaurant scheduling shifts and tracking break compliance for hourly workers", "Retail chain using AI auto-scheduling to optimize staffing based on demand", "Healthcare facility managing nurse schedules with GPS-verified clock-in"] },
  { slug: "tsheets", name: "QuickBooks Time (TSheets)", tagline: "Time tracking by Intuit with deep QuickBooks and payroll integration", description: "QuickBooks Time (formerly TSheets) is Intuit's time tracking solution with native integration into QuickBooks and payroll. It features GPS tracking, geofencing, mobile clock-in, and project tracking. Being part of the QuickBooks ecosystem makes it the natural choice for QuickBooks users.", category: "enterprise", tags: ["quickbooks time", "tsheets", "intuit", "payroll integration", "gps", "quickbooks"], url: "https://quickbooks.intuit.com/time-tracking/", pricing: "paid", featured: false, logo: "📗", domain: "quickbooks.intuit.com", pros: ["Native integration with QuickBooks Online and QuickBooks Payroll", "GPS tracking and geofencing for field workforce management", "Mobile clock-in app works well for both office and field employees", "Part of the Intuit ecosystem with strong financial data integration"], cons: ["Pricing is premium compared to standalone time tracking tools", "Best value only when using other QuickBooks products", "GPS tracking features drain mobile battery during long shifts"], useCases: ["QuickBooks user wanting seamless time tracking to payroll integration", "Construction company tracking field worker hours with GPS verification", "Small business automating the flow from time tracking to payroll processing"] },
  { slug: "monday-time-tracking", name: "Monday.com Time Tracking", tagline: "Built-in time tracking within Monday.com's work management platform", description: "Monday.com includes native time tracking columns that let teams log hours directly within their work boards. No separate tool needed — time data lives alongside tasks, statuses, and deadlines. Best for teams already using Monday.com who want basic time tracking without another subscription.", category: "team-management", tags: ["monday.com", "built-in", "work management", "project tracking", "time logging", "native"], url: "https://monday.com/features/time-tracking", pricing: "paid", featured: false, logo: "🟣", domain: "monday.com", pros: ["Built-in time tracking columns require no additional tool or subscription", "Time data lives alongside tasks, statuses, and deadlines in one view", "Dashboard widgets visualize time data across projects and team members", "No context switching between time tracker and project management"], cons: ["Time tracking features are basic compared to dedicated tools", "Requires a Monday.com Pro plan or higher for time tracking columns", "No standalone timer app — must track time within the Monday.com interface"], useCases: ["Monday.com team wanting basic time tracking without adding another tool", "Project manager viewing time data alongside task progress on work boards", "Team needing simple time logging integrated with existing Monday.com workflows"] },
  { slug: "desktime", name: "DeskTime", tagline: "Automatic time tracking with productivity analysis for teams", description: "DeskTime automatically tracks time spent on applications, URLs, and documents, categorizing activities as productive, unproductive, or neutral. It includes project tracking, absence management, and optional screenshots. Popular with European companies for its balance of monitoring and privacy.", category: "employee-monitoring", tags: ["desktime", "automatic tracking", "productivity analysis", "screenshots", "absence management", "european"], url: "https://desktime.com", pricing: "freemium", featured: false, logo: "🖥️", domain: "desktime.com", pros: ["Automatic tracking categorizes activities as productive, unproductive, or neutral", "Optional screenshots balance accountability with less invasive monitoring", "Absence management and project tracking included", "Popular in Europe with GDPR-aware privacy features"], cons: ["Automatic categorization may misclassify some work-related activities", "Screenshot feature may still feel intrusive to some employees", "Free plan is limited to a single user"], useCases: ["European company wanting productivity tracking with GDPR-compliant privacy features", "Manager seeking automatic activity categorization without manual time entry", "Remote team wanting lightweight monitoring with optional screenshot verification"] },
  { slug: "freshbooks-time", name: "FreshBooks Time Tracking", tagline: "Time tracking built into FreshBooks accounting with one-click invoicing", description: "FreshBooks includes built-in time tracking that integrates directly with its invoicing and accounting features. Track time, then create invoices from logged hours with one click. Best for freelancers and small businesses already using FreshBooks for their accounting.", category: "freelancer", tags: ["freshbooks", "time tracking", "invoicing", "accounting", "freelancer", "one-click billing"], url: "https://www.freshbooks.com/timesheets-and-time-tracking", pricing: "paid", featured: false, logo: "🟢", domain: "freshbooks.com", pros: ["Seamless integration with FreshBooks invoicing and accounting", "One-click conversion from tracked hours to client invoices", "Simple timer interface accessible from web and mobile", "No additional subscription needed for FreshBooks users"], cons: ["Only available as part of FreshBooks — not a standalone time tracker", "Time tracking features are basic compared to dedicated tools", "Reporting capabilities are limited for complex project analysis"], useCases: ["FreshBooks user wanting to track billable hours and invoice clients in one workflow", "Freelancer needing simple time tracking integrated with their accounting software", "Small business using FreshBooks who wants to avoid adding another tool for time tracking"] },
  { slug: "kronos", name: "UKG (Kronos)", tagline: "Enterprise workforce management for time, attendance, and HR compliance", description: "UKG (Ultimate Kronos Group) is the enterprise leader in workforce management, serving millions of employees worldwide. It handles time and attendance, scheduling, absence management, and labor compliance for the largest organizations. UKG's Dimensions platform provides real-time analytics and AI-powered scheduling.", category: "enterprise", tags: ["ukg", "kronos", "enterprise", "workforce management", "compliance", "scheduling"], url: "https://www.ukg.com", pricing: "paid", featured: false, logo: "🏛️", domain: "ukg.com", pros: ["Enterprise leader serving millions of employees across global organizations", "Comprehensive labor compliance tracking for complex regulatory environments", "AI-powered scheduling optimizes shift assignments based on demand and skills", "Dimensions platform provides real-time workforce analytics"], cons: ["Enterprise pricing and implementation costs are substantial", "Complex platform requires dedicated HR/IT resources for administration", "Overkill for small to mid-size businesses with simple time tracking needs"], useCases: ["Large hospital system managing time and attendance for thousands of shift workers", "Global manufacturer ensuring labor compliance across multiple countries and regulations", "Enterprise HR team using AI scheduling to optimize workforce costs and coverage"] },
  {
    slug: "hourscounter",
    name: "HoursCounter",
    tagline: "Free time card calculator for hours, breaks and weekly overtime",
    description: "HoursCounter is a free browser calculator for checking weekly or biweekly time cards. It handles overnight shifts and unpaid breaks, works out overtime separately for each workweek and can estimate gross pay. Results can be printed or exported as CSV, and entries stay on the page unless you choose to save them locally.",
    category: "freelancer",
    tags: ["time card calculator","work hours","overtime","biweekly","csv export","free tool"],
    url: "https://hourscounter.com/",
    pricing: "free",
    featured: false,
    logo: "⏲️",
    domain: "hourscounter.com",
    pros: [
          "Free with no signup",
          "Overtime calculated per workweek on biweekly cards",
          "CSV export and printing",
          "Handles overnight shifts and unpaid breaks"
    ],
    cons: [
          "Not a live timer or ongoing timesheet",
          "Default overtime rule may not match your state or contract",
          "No approvals or payroll integration"
    ],
    useCases: [
          "Hourly worker checking a paycheck",
          "Small team adding up handwritten time cards",
          "Freelancer converting shifts into decimal hours"
    ],
  },
  {
    slug: "hourtick",
    name: "Hourtick",
    tagline: "Time tracking, tasks and team chat for people and AI agents",
    description: "Hourtick combines time tracking, task management and team chat in one workspace, and lets AI agents join in through a public MCP server or REST API. Agents can log time, update tasks and post progress next to the human team. It avoids screenshots and activity monitoring, and the free plan covers unlimited people.",
    category: "team-management",
    tags: ["mcp","ai agents","team chat","tasks","no monitoring"],
    url: "https://hourtick.com",
    pricing: "freemium",
    featured: false,
    logo: "⏱️",
    domain: "hourtick.com",
    pros: [
          "Free for unlimited users",
          "AI agents can log time and tasks via MCP or API",
          "Tasks, chat and time in one tool",
          "No screenshots or employee surveillance"
    ],
    cons: [
          "Free plan capped at 500 MB of storage per month",
          "Young product with a small user base",
          "Lacks the invoicing depth of billing-focused trackers"
    ],
    useCases: [
          "Teams that want to see time spent by AI agents and people together",
          "Small teams replacing separate chat and timer apps",
          "Developers logging agent work from Claude Code or Cursor"
    ],
  },
  {
    slug: "calcul-heure",
    name: "Calcul Heure",
    tagline: "Free French-language calculator for work hours, breaks and overtime",
    description: "Calcul Heure is a free French-language site for adding up working time. It calculates hours from start and end times with breaks, totals a weekly sheet and applies French overtime tiers above 35 hours. Results can be converted to decimal hours and exported as CSV, PDF or an image without signing up.",
    category: "freelancer",
    tags: ["work hours calculator","overtime","timesheet","french","free tool"],
    url: "https://calcul-heure.fr/",
    pricing: "free",
    featured: false,
    logo: "🕒",
    domain: "calcul-heure.fr",
    pros: [
          "Free with no signup",
          "Built-in French overtime tiers",
          "Weekly timesheet with export",
          "Converts hours to decimals"
    ],
    cons: [
          "Site is in French",
          "Calculator only, with no live time tracking",
          "Results are indicative, not legal or payroll advice"
    ],
    useCases: [
          "Employee in France checking weekly overtime",
          "Freelancer totaling hours for an invoice",
          "Small business converting hours for payroll"
    ],
  },
];
