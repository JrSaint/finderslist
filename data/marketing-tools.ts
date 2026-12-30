export type MarketingCategory =
  | "seo"
  | "email"
  | "social"
  | "analytics"
  | "crm"
  | "content"
  | "advertising"
  | "landing-pages";

export interface MarketingTool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: MarketingCategory;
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

export const MARKETING_CATEGORIES: Record<
  MarketingCategory,
  { label: string; emoji: string; description: string; gradient: string; guide?: string }
> = {
  seo: {
    label: "SEO & Search",
    emoji: "🔍",
    description: "Keyword research, rank tracking, backlink analysis, and technical SEO tools.",
    gradient: "from-violet-600/30 to-purple-800/40",
    guide: "SEO and search marketing tools help you discover what your audience is searching for, track your rankings, and identify technical issues holding your site back. They are essential for content marketers, agencies, and any business that relies on organic traffic. Look for tools with accurate keyword data, competitive analysis, and actionable site audit recommendations.",
  },
  email: {
    label: "Email Marketing",
    emoji: "📧",
    description: "Build, automate, and grow your email list with powerful sending platforms.",
    gradient: "from-sky-600/30 to-blue-800/40",
    guide: "Email marketing platforms let you build subscriber lists, design campaigns, and set up automated sequences that nurture leads and drive sales. They are ideal for e-commerce brands, SaaS companies, and creators who want to own their audience relationship. Prioritize platforms with strong deliverability, segmentation capabilities, and automation workflows that match your complexity needs.",
  },
  social: {
    label: "Social Media",
    emoji: "📱",
    description: "Schedule, publish, and analyze content across every social platform.",
    gradient: "from-pink-600/30 to-rose-800/40",
    guide: "Social media marketing tools centralize content scheduling, publishing, and analytics across platforms like Instagram, LinkedIn, TikTok, and X. They are best for marketing teams, agencies, and creators managing multiple accounts who need consistent posting and performance insights. Look for tools with a unified content calendar, approval workflows, and analytics that track engagement and conversions rather than just vanity metrics.",
  },
  analytics: {
    label: "Analytics & Data",
    emoji: "📊",
    description: "Track performance, understand your audience, and make data-driven decisions.",
    gradient: "from-emerald-600/30 to-teal-800/40",
    guide: "Marketing analytics platforms aggregate data from your website, ads, email, and social channels to reveal what is driving results and what is not. They are essential for data-driven marketers who need to attribute revenue to campaigns and optimize spend. Look for tools that offer cross-channel dashboards, conversion tracking, and the ability to connect to your existing data sources without heavy engineering.",
  },
  crm: {
    label: "CRM & Sales",
    emoji: "🤝",
    description: "Manage leads, automate follow-ups, and close more deals with powerful CRMs.",
    gradient: "from-amber-600/30 to-orange-800/40",
    guide: "CRM and sales tools help you manage your pipeline, track every interaction with prospects, and automate follow-ups so no lead falls through the cracks. They are best for sales teams, agencies, and service businesses that need structured deal management. Prioritize CRMs with intuitive pipeline views, email integration, and automation that adapts to your sales process rather than forcing a rigid workflow.",
  },
  content: {
    label: "Content Marketing",
    emoji: "✍️",
    description: "Plan, create, optimize, and distribute content that ranks and converts.",
    gradient: "from-fuchsia-600/30 to-purple-800/40",
    guide: "Content marketing tools help you plan editorial calendars, optimize articles for search, and distribute content across channels to build authority and generate leads. They are ideal for content teams, bloggers, and brands investing in organic growth through high-quality content. Look for platforms that combine content planning with SEO recommendations and performance analytics in a single workflow.",
  },
  advertising: {
    label: "Advertising & PPC",
    emoji: "📣",
    description: "Run, optimize, and scale paid ads on Google, Meta, and beyond.",
    gradient: "from-red-600/30 to-orange-800/40",
    guide: "Advertising and PPC tools help you create, manage, and optimize paid campaigns across search engines, social platforms, and display networks to drive targeted traffic and conversions. They are essential for businesses that need measurable, scalable customer acquisition beyond organic reach. Look for platforms with strong bid management, audience targeting, A/B testing, and cross-channel reporting to maximize your return on ad spend.",
  },
  "landing-pages": {
    label: "Landing Pages",
    emoji: "🚀",
    description: "Build high-converting landing pages and sales funnels without code.",
    gradient: "from-cyan-600/30 to-indigo-800/40",
    guide: "Landing page builders let marketers create focused, high-converting pages for ad campaigns, product launches, and lead generation without needing a developer. They are best for teams running paid traffic who need to test multiple variations quickly and optimize conversion rates. Prioritize builders with drag-and-drop editors, built-in A/B testing, fast page load speeds, and integrations with your email and CRM tools.",
  },
};

export const MARKETING_EDITORIAL = {
  title: "How to Choose the Right Marketing Tools in 2026",
  intro: `Marketing tools power every stage of the customer acquisition funnel — from driving organic traffic through SEO, to nurturing leads with email campaigns, to converting prospects with landing pages and retargeting ads. The modern marketing stack has grown complex, with specialized tools for each channel competing alongside all-in-one platforms that try to consolidate everything under one roof.\n\nFor small businesses and startups, the challenge is not finding tools but choosing the right combination without overcomplicating the stack or blowing the budget. A typical early-stage marketing setup might include an email platform, an SEO tool, a social media scheduler, and analytics — four tools that cover the highest-impact activities. As you scale, you add CRM, advertising management, content optimization, and landing page builders based on which channels drive the most revenue.\n\nThe best marketing tools do more than automate tasks — they provide actionable insights that help you allocate budget to what works and stop spending on what does not. Look for platforms with strong analytics and reporting, A/B testing capabilities, and integrations that let data flow between your marketing tools, CRM, and revenue systems without manual effort.`,
  buyerGuide: [
    "Channel alignment — choose tools that match the marketing channels that matter most for your business. A B2B SaaS company needs strong SEO and email tools, while a D2C brand may prioritize social media and advertising platforms.",
    "Integration between tools — your email platform, CRM, analytics, and ad platforms need to share data seamlessly. Disconnected tools create data silos that make it impossible to understand which marketing efforts are actually driving revenue.",
    "Pricing scalability — many marketing tools price based on contact count, email volume, or traffic. Model your costs at 2x and 5x your current scale to avoid surprise price jumps that force you to switch platforms during growth.",
    "Ease of use for your team — the most powerful tool is worthless if your team cannot use it effectively. Prioritize platforms with intuitive interfaces, good documentation, and templates that let you launch campaigns quickly without a steep learning curve.",
    "Analytics and attribution — look for tools that go beyond vanity metrics (likes, opens) to show actual impact on pipeline and revenue. Multi-touch attribution helps you understand how different marketing touchpoints contribute to conversions.",
  ],
  faq: [
    {
      question: "Should I use an all-in-one marketing platform or separate specialized tools?",
      answer: "All-in-one platforms like HubSpot simplify your stack and provide unified reporting, but specialized tools often outperform them in individual categories. For teams under 10 people, an all-in-one platform reduces complexity. Larger teams with dedicated specialists for SEO, email, and ads often benefit from best-of-breed tools connected through integrations.",
    },
    {
      question: "What marketing tools should I invest in first as a new business?",
      answer: "Start with three essentials: an email marketing platform to build and nurture your audience, Google Analytics for understanding your website traffic, and an SEO tool to drive organic discovery. These three provide the foundation for sustainable, cost-effective growth before you invest in paid advertising or additional channels.",
    },
    {
      question: "How do I measure the ROI of my marketing tools?",
      answer: "Track the cost of each tool against the revenue influenced by the activities it supports. For email tools, measure revenue per email sent. For SEO tools, track organic traffic growth and conversions from organic search. For ad platforms, compare customer acquisition cost to customer lifetime value. If a tool does not demonstrably contribute to revenue or meaningful time savings, it may not be worth the investment.",
    },
  ],
};

export const MARKETING_TOOLS: MarketingTool[] = [
  // ── SEO ──────────────────────────────────────────────────────────────────
    {
    slug: "semrush",
    name: "Semrush",
    tagline: "The all-in-one SEO and digital marketing platform",
    description: "Semrush is the industry-leading SEO suite used by over 10 million marketers. It covers everything from keyword research and rank tracking to competitor analysis, backlink audits, site health checks, and content optimization. Its keyword database of 25 billion keywords and comprehensive traffic analytics make it the gold standard for serious SEO work. The Position Tracking tool lets you monitor hundreds of keywords daily, while the Site Audit identifies and prioritizes technical SEO issues.",
    category: "seo",
    tags: ["SEO","keyword research","rank tracking","backlinks","competitor analysis","site audit"],
    url: "https://www.semrush.com",
    affiliateUrl: "https://www.semrush.com",
    pricing: "freemium",
    featured: true,
    logo: "🔍",
    domain: "semrush.com",
    pros: ["Most comprehensive SEO dataset — 25B+ keywords","All-in-one: SEO, PPC, social, and content in one platform","Competitor traffic analysis is unmatched","Daily rank tracking with local and mobile options","Excellent Site Audit for technical SEO"],
    cons: ["Expensive — Pro plan starts at $139.95/month","Data can feel overwhelming for beginners","Some features (like Social) lag behind specialized tools"],
    useCases: ["Find low-competition keywords with high search volume for a new blog post","Audit a competitor's backlink profile to find link-building opportunities","Run a technical SEO site audit and get a prioritized fix list","Track your keyword rankings daily across desktop and mobile"],
    startingPrice: "$139.95/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-10",
  },
    {
    slug: "ahrefs",
    name: "Ahrefs",
    tagline: "The best tool for backlink analysis and competitor research",
    description: "Ahrefs is widely considered the best tool for backlink analysis and content gap research. Its web crawler is second only to Google, indexing over 8 billion pages per day. The Site Explorer shows you every page linking to any website, its Domain Rating system is the industry-standard authority metric, and its Keywords Explorer database covers over 150 countries. Content Gap analysis lets you find topics your competitors rank for but you don't, making it essential for building a content strategy.",
    category: "seo",
    tags: ["SEO","backlinks","keyword research","content gap","rank tracking","competitor research"],
    url: "https://ahrefs.com",
    pricing: "paid",
    featured: true,
    logo: "🔗",
    domain: "ahrefs.com",
    pros: ["Best-in-class backlink database — updated every 15 minutes","Content Gap tool finds quick-win keyword opportunities","Site Explorer is intuitive and incredibly detailed","Accurate organic traffic estimates"],
    cons: ["No free plan — Starter from $29/month, Lite from $129/month","PPC and social features are limited compared to Semrush","UI can be slow to load on large sites"],
    useCases: ["Analyze a competitor's top pages by organic traffic to identify content opportunities","Find every site linking to your competitors but not you for targeted outreach","Discover broken backlinks pointing to your site and redirect them","Track keyword difficulty scores before investing in content creation"],
    startingPrice: "$29/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-10",
  },
    {
    slug: "surfer-seo",
    name: "Surfer SEO",
    tagline: "On-page SEO optimization powered by data",
    description: "Surfer SEO analyzes the top-ranking pages for any keyword and tells you exactly how to optimize your content to compete with them. Its Content Editor grades your writing in real time, checking word count, keyword density, headings, and NLP entities against pages that already rank. The SERP Analyzer reveals the correlation between ranking factors and positions, making it the most data-driven on-page optimization tool available. Used by content teams at Shopify, Ahrefs, and thousands of agencies.",
    category: "seo",
    tags: ["SEO","on-page SEO","content optimization","keyword research","NLP"],
    url: "https://surferseo.com",
    pricing: "paid",
    featured: true,
    logo: "🏄",
    domain: "surferseo.com",
    pros: ["Content Editor gives a real-time SEO score as you write","NLP analysis ensures natural, topically rich content","SERP Analyzer reveals exact ranking factor correlations","Google Docs and WordPress integrations"],
    cons: ["Focused on on-page only — no backlink tracking","Essential plan at $99/month ($79 billed annually) limits articles per month","Recommendations can feel mechanical if over-applied"],
    useCases: ["Write an article and hit a target content score before publishing","Audit existing content to find quick optimization wins","Build a topic cluster by identifying all semantically related keywords"],
    startingPrice: "$99/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-10",
  },
  {
    slug: "ubersuggest",
    name: "Ubersuggest",
    tagline: "Affordable SEO tools for growing businesses",
    description:
      "Ubersuggest by Neil Patel is an accessible and affordable alternative to Semrush and Ahrefs. It provides keyword research, competitor analysis, backlink data, and site audit capabilities at a fraction of the cost. The lifetime deal option makes it especially attractive for freelancers and small businesses who need solid SEO insights without a large recurring subscription. While not as deep as the premium tools, it covers the core use cases that most content marketers actually need.",
    category: "seo",
    tags: ["SEO", "keyword research", "backlinks", "site audit", "affordable"],
    url: "https://neilpatel.com/ubersuggest",
    pricing: "freemium",
    featured: false,
    logo: "📊",
    domain: "neilpatel.com",
    pros: [
      "Very affordable — lifetime plans available",
      "Clean, beginner-friendly interface",
      "Good keyword ideas and content suggestions",
      "Free tier allows meaningful usage",
    ],
    cons: [
      "Data is less comprehensive than Ahrefs or Semrush",
      "Backlink database smaller than competitors",
      "Limited rank tracking on lower plans",
    ],
    useCases: [
      "Research keywords for a new website on a tight budget",
      "Get a quick overview of a competitor's top organic keywords",
      "Run a basic site audit and fix the most critical SEO errors",
    ],
  },
  {
    slug: "se-ranking",
    name: "SE Ranking",
    tagline: "Comprehensive SEO platform at a fair price",
    description:
      "SE Ranking is a full-featured SEO platform that punches above its price point. It offers rank tracking, keyword research, competitor analysis, backlink monitoring, site audits, and an on-page checker — all in one dashboard. The rank tracker updates more frequently than most competitors, and the white-label reporting features make it popular with agencies. At a fraction of Semrush's price, SE Ranking gives growing teams access to enterprise-grade data.",
    category: "seo",
    tags: ["SEO", "rank tracking", "keyword research", "site audit", "agency"],
    url: "https://seranking.com",
    pricing: "freemium",
    featured: false,
    logo: "📈",
    domain: "seranking.com",
    pros: [
      "30% recurring affiliate commission",
      "Rank tracking updates daily or every 3 days depending on plan",
      "White-label reports ideal for agencies",
      "More affordable than Semrush or Ahrefs",
    ],
    cons: [
      "Smaller keyword database than top-tier tools",
      "UI has a learning curve",
      "Backlink data not as comprehensive",
    ],
    useCases: [
      "Monitor daily keyword rankings for multiple client websites",
      "Generate branded white-label SEO reports for agency clients",
      "Run keyword research and site audits on a mid-range budget",
    ],
  },
  {
    slug: "moz-pro",
    name: "Moz Pro",
    tagline: "Trusted SEO software with the industry-standard DA metric",
    description:
      "Moz Pro is one of the original SEO platforms, best known for creating Domain Authority (DA) — the metric every marketer uses to evaluate site strength. Beyond DA, Moz Pro provides keyword research, rank tracking, link exploration, and site crawls. Its Keyword Explorer tool predicts the Opportunity score for keywords, factoring in click-through rates and SERP features. Moz is particularly strong for link building research and their MozBar browser extension is used by millions of SEO professionals.",
    category: "seo",
    tags: ["SEO", "domain authority", "keyword research", "backlinks", "rank tracking"],
    url: "https://moz.com/pro",
    pricing: "freemium",
    featured: false,
    logo: "🏔️",
    domain: "moz.com",
    pros: [
      "Domain Authority is the universal authority benchmark",
      "MozBar extension is excellent for quick page analysis",
      "Strong link research with Link Explorer",
      "Trusted brand with decades of SEO community support",
    ],
    cons: [
      "Crawl data can be slower than Ahrefs",
      "Rank tracking limited on lower plans",
      "Interface feels dated compared to newer tools",
    ],
    useCases: [
      "Quickly check Domain Authority of any website before outreach",
      "Research the difficulty of ranking for a keyword before creating content",
      "Audit your link profile to identify toxic backlinks",
    ],
  },

  // ── EMAIL MARKETING ──────────────────────────────────────────────────────
  {
    slug: "beehiiv",
    name: "beehiiv",
    tagline: "The newsletter platform built for growth",
    description:
      "beehiiv was built by the team behind Morning Brew — one of the fastest-growing newsletters ever — and it shows. The platform combines a world-class writing editor, built-in subscriber analytics, automated email sequences, a paid newsletter monetization layer, and a referral program all in one. The boosts feature lets you grow by paying other newsletters to recommend you, while the ad network connects you with brands who want to sponsor newsletters like yours. It's the most growth-focused newsletter platform available.",
    category: "email",
    tags: ["newsletter", "email marketing", "monetization", "subscriber growth", "automation"],
    url: "https://www.beehiiv.com",
    affiliateUrl: "https://www.beehiiv.com?via=Welbr-DosSantos",
    pricing: "freemium",
    featured: true,
    logo: "🐝",
    domain: "beehiiv.com",
    pros: [
      "Built-in referral and boost program for subscriber growth",
      "Native ad network connects you with sponsors automatically",
      "Beautiful, intuitive writing editor",
      "Paid newsletter subscriptions built in",
      "Free plan supports up to 2,500 subscribers",
    ],
    cons: [
      "Scale plan ($99/month) needed for full automation features",
      "Custom domain requires paid plan",
      "Less mature automation builder than ActiveCampaign",
    ],
    useCases: [
      "Launch a newsletter and grow it using beehiiv's built-in referral program",
      "Monetize your audience through the native ad network or paid subscriptions",
      "Set up automated welcome sequences and drip campaigns",
    ],
  },
  {
    slug: "kit",
    name: "Kit (ConvertKit)",
    tagline: "Email marketing built for creators",
    description:
      "Kit — formerly ConvertKit — is the go-to email platform for creators, bloggers, YouTubers, and course sellers. Its visual automation builder lets you map out complex email sequences visually, while its subscriber tagging system allows hyper-personalized messaging. The free plan supports up to 10,000 subscribers with unlimited sends, making it one of the most generous free tiers in email marketing. The Commerce feature lets creators sell digital products directly inside their email funnel.",
    category: "email",
    tags: ["email marketing", "creators", "automation", "newsletter", "digital products"],
    url: "https://kit.com",
    pricing: "freemium",
    featured: true,
    logo: "✉️",
    domain: "kit.com",
    pros: [
      "Free plan up to 10,000 subscribers",
      "Visual automation builder is intuitive and powerful",
      "Tag-based subscriber segmentation for precise targeting",
      "Sell digital products directly without extra tools",
      "50% affiliate commission for 12 months",
    ],
    cons: [
      "Templates are minimal — not for design-heavy emails",
      "No A/B testing on lower plans",
      "Landing page builder is basic",
    ],
    useCases: [
      "Build automated email sequences that sell a course or digital product",
      "Tag subscribers by interest and send targeted broadcasts",
      "Grow a newsletter with a free lead magnet delivered automatically",
    ],
  },
  {
    slug: "mailchimp",
    name: "Mailchimp",
    tagline: "The world's most popular email marketing platform",
    description:
      "Mailchimp is the most widely used email marketing platform in the world, known for its ease of use and generous free tier. It offers drag-and-drop email building, audience segmentation, A/B testing, automation workflows, landing pages, and a built-in CRM. Its AI-powered send-time optimization predicts the best time to send to each subscriber. While it's not the cheapest option at scale, Mailchimp's reliability, deliverability, and massive integrations library make it a safe choice for businesses of all sizes.",
    category: "email",
    tags: ["email marketing", "automation", "newsletters", "segmentation", "A/B testing"],
    url: "https://mailchimp.com",
    pricing: "freemium",
    featured: true,
    logo: "🐒",
    domain: "mailchimp.com",
    pros: [
      "500 contact free plan — excellent starting point",
      "Industry-leading email deliverability",
      "Massive integrations library (300+ apps)",
      "AI send-time optimization",
      "Trusted by millions — huge community and support resources",
    ],
    cons: [
      "Gets expensive quickly as list grows",
      "Automation features limited compared to ActiveCampaign",
      "Recent UI updates have been controversial",
    ],
    useCases: [
      "Send a monthly newsletter to your customer base",
      "Build a welcome sequence for new subscribers with automation",
      "Run A/B tests on subject lines to improve open rates",
    ],
  },
  {
    slug: "activecampaign",
    name: "ActiveCampaign",
    tagline: "The most powerful email automation and CRM combo",
    description:
      "ActiveCampaign is the gold standard for email marketing automation and CRM combined. Its visual automation builder can handle incredibly complex workflows — lead scoring, conditional branching, site tracking, deal pipelines, and SMS — all in one platform. It's used by over 180,000 businesses and is consistently rated the highest for automation depth. If you need to build sophisticated email funnels that react to subscriber behavior in real time, ActiveCampaign is in a class of its own.",
    category: "email",
    tags: ["email automation", "CRM", "lead scoring", "marketing automation", "SMS"],
    url: "https://www.activecampaign.com",
    pricing: "paid",
    featured: false,
    logo: "⚡",
    domain: "activecampaign.com",
    pros: [
      "Most powerful automation builder in the industry",
      "Lead scoring, site tracking, and CRM built in",
      "Excellent deliverability and reporting",
      "Handles complex multi-step workflows with ease",
    ],
    cons: [
      "No free plan — starts at $15/month",
      "Steeper learning curve than Mailchimp",
      "Can be overkill for simple newsletters",
    ],
    useCases: [
      "Build a multi-step onboarding automation based on user behavior",
      "Score leads and automatically hand them off to sales when ready",
      "Send personalized emails triggered by specific page visits or purchases",
    ],
  },
  {
    slug: "klaviyo",
    name: "Klaviyo",
    tagline: "Email and SMS marketing for e-commerce brands",
    description:
      "Klaviyo is the dominant email and SMS marketing platform for e-commerce, with deep integrations into Shopify, WooCommerce, and Magento. It pulls real purchase data, browsing behavior, and cart activity into automation workflows — letting you send abandoned cart emails, post-purchase sequences, win-back campaigns, and personalized product recommendations automatically. Its revenue attribution reporting shows exactly how much money each email flow generates, making it the preferred choice for DTC brands.",
    category: "email",
    tags: ["email marketing", "SMS", "e-commerce", "Shopify", "automation", "abandoned cart"],
    url: "https://www.klaviyo.com",
    pricing: "freemium",
    featured: false,
    logo: "🛒",
    domain: "klaviyo.com",
    pros: [
      "Unmatched e-commerce data integration with Shopify",
      "Abandoned cart, browse abandonment, and win-back flows out of the box",
      "Revenue attribution per email and per flow",
      "Predictive analytics for customer lifetime value",
    ],
    cons: [
      "Expensive for large lists — can get costly quickly",
      "Overkill for non-e-commerce use cases",
      "UI takes time to master",
    ],
    useCases: [
      "Recover abandoned carts with a 3-email automated sequence",
      "Send personalized product recommendations based on purchase history",
      "Identify at-risk customers and trigger win-back campaigns automatically",
    ],
  },
  {
    slug: "brevo",
    name: "Brevo",
    tagline: "Email, SMS, and CRM in one affordable platform",
    description:
      "Brevo (formerly Sendinblue) is a cost-effective all-in-one marketing platform that bundles email, SMS, WhatsApp, live chat, and CRM. Unlike most email platforms that charge by subscriber count, Brevo charges by emails sent per month — making it dramatically cheaper for large lists with lower send frequency. Its marketing automation is solid, its transactional email delivery is enterprise-grade, and the free plan allows up to 300 emails per day with unlimited contacts.",
    category: "email",
    tags: ["email marketing", "SMS", "CRM", "transactional email", "affordable", "WhatsApp"],
    url: "https://www.brevo.com",
    pricing: "freemium",
    featured: false,
    logo: "💌",
    domain: "brevo.com",
    pros: [
      "Priced by emails sent, not contact count — great for large lists",
      "Free plan with unlimited contacts",
      "Email, SMS, WhatsApp, and live chat in one platform",
      "Excellent transactional email via API or SMTP",
    ],
    cons: [
      "Brevo branding on free plan emails",
      "Automation less powerful than ActiveCampaign",
      "Deliverability not as strong as Mailchimp or Klaviyo",
    ],
    useCases: [
      "Send transactional emails (receipts, password resets) via API",
      "Build a multi-channel campaign across email, SMS, and WhatsApp",
      "Manage a large list affordably by paying for sends, not contacts",
    ],
  },
  {
    slug: "constant-contact",
    name: "Constant Contact",
    tagline: "Reliable email marketing for small businesses",
    description:
      "Constant Contact is one of the oldest and most trusted email marketing platforms, built specifically for small businesses and nonprofits. It shines with event management, donation forms, social posting, and email — making it the most versatile option for organizations that need more than just email. Its drag-and-drop builder is the most beginner-friendly in the industry, and phone support (rare in email marketing) is available on all paid plans.",
    category: "email",
    tags: ["email marketing", "small business", "events", "nonprofit", "beginners"],
    url: "https://www.constantcontact.com",
    pricing: "paid",
    featured: false,
    logo: "📬",
    domain: "constantcontact.com",
    pros: [
      "Best phone support in email marketing",
      "Event management built in — unique feature",
      "Very beginner-friendly interface",
      "Social media posting included",
    ],
    cons: [
      "More expensive than alternatives for what you get",
      "Automation is limited compared to competitors",
      "No free plan — 60-day free trial only",
    ],
    useCases: [
      "Manage RSVPs and promote events alongside your email campaigns",
      "Run email marketing for a nonprofit with donation forms built in",
      "Send monthly newsletters as a small business with minimal learning curve",
    ],
  },

  // ── SOCIAL MEDIA ─────────────────────────────────────────────────────────
  {
    slug: "buffer",
    name: "Buffer",
    tagline: "Simple, powerful social media scheduling",
    description:
      "Buffer is the cleanest and most intuitive social media scheduling tool available. Schedule posts to Instagram, TikTok, LinkedIn, X, Facebook, Pinterest, and Mastodon from one dashboard. The engagement tab consolidates all your comments and mentions, and the analytics section shows which posts performed best. Buffer's free plan lets you connect up to 3 channels and schedule 10 posts per channel — enough for most small businesses to get started. The AI Assistant can repurpose any post into multiple formats instantly.",
    category: "social",
    tags: ["social media", "scheduling", "Instagram", "LinkedIn", "TikTok", "analytics"],
    url: "https://buffer.com",
    pricing: "freemium",
    featured: true,
    logo: "📱",
    domain: "buffer.com",
    pros: [
      "Cleanest scheduling UI in the industry",
      "Generous free plan — 3 channels, 10 posts each",
      "AI assistant repurposes content across formats",
      "Engagement inbox for all comments and mentions",
      "Excellent mobile app",
    ],
    cons: [
      "Analytics less detailed than Sprout Social",
      "No social listening or competitor tracking",
      "Limited bulk upload compared to Hootsuite",
    ],
    useCases: [
      "Plan and schedule a week of social content in one session",
      "Repurpose a blog post into LinkedIn, Twitter, and Instagram captions with AI",
      "Monitor and reply to comments across all platforms from one inbox",
    ],
  },
  {
    slug: "hootsuite",
    name: "Hootsuite",
    tagline: "Enterprise social media management at scale",
    description:
      "Hootsuite is the enterprise standard for social media management, used by over 18 million users including most Fortune 500 companies. Its dashboard handles scheduling, monitoring, analytics, team collaboration, social listening, and ad management in one place. The bulk scheduling tool lets you upload hundreds of posts at once, and the approval workflow keeps teams aligned before anything goes live. For large teams managing multiple brands across many networks, Hootsuite remains the most complete platform.",
    category: "social",
    tags: ["social media", "scheduling", "enterprise", "team management", "social listening"],
    url: "https://www.hootsuite.com",
    pricing: "paid",
    featured: false,
    logo: "🦉",
    domain: "hootsuite.com",
    pros: [
      "Handles massive scale — bulk scheduling for hundreds of posts",
      "Best team collaboration and approval workflows",
      "Social listening monitors brand mentions across the web",
      "Advanced analytics and custom reports",
    ],
    cons: [
      "Expensive — starts at $99/month",
      "UI can feel cluttered and dated",
      "Overkill for individuals or small teams",
    ],
    useCases: [
      "Manage social for multiple brands with a team and approval workflow",
      "Upload a month of content in bulk via CSV",
      "Monitor brand sentiment and competitor mentions across platforms",
    ],
  },
  {
    slug: "sprout-social",
    name: "Sprout Social",
    tagline: "Social media management with deep analytics",
    description:
      "Sprout Social is the premium social media management platform known for the best analytics and reporting in the industry. Its ViralPost feature uses AI to identify the optimal posting time for each network based on your audience's activity. The Smart Inbox consolidates every message, comment, and mention into a single triage view. Its listening tools can track keywords and hashtags across the web. Used heavily by enterprise marketing teams and agencies who need to demonstrate social ROI.",
    category: "social",
    tags: ["social media", "analytics", "listening", "enterprise", "reporting", "smart inbox"],
    url: "https://sproutsocial.com",
    pricing: "paid",
    featured: false,
    logo: "🌱",
    domain: "sproutsocial.com",
    pros: [
      "Best analytics and reporting of any social media tool",
      "ViralPost AI picks optimal send times per user",
      "Smart Inbox makes social customer service manageable",
      "Excellent team collaboration features",
    ],
    cons: [
      "Very expensive — starts at $249/month",
      "Per-user pricing adds up quickly for teams",
      "Overkill for businesses without significant social volume",
    ],
    useCases: [
      "Generate executive-level social ROI reports for stakeholders",
      "Manage social customer service for a brand with high message volume",
      "Listen for brand mentions and emerging trends across platforms",
    ],
  },
  {
    slug: "later",
    name: "Later",
    tagline: "Visual social media planning for Instagram-first brands",
    description:
      "Later is the social media scheduling tool purpose-built for visual brands, especially Instagram. Its visual content calendar lets you drag and drop photos to plan your feed visually before posting. The Link in Bio tool turns your Instagram feed into a clickable landing page. Later also schedules for TikTok, Pinterest, Facebook, LinkedIn, and X. Its media library organizes all your brand assets in one place, making it ideal for e-commerce brands and content creators.",
    category: "social",
    tags: ["social media", "Instagram", "visual planning", "TikTok", "Pinterest", "link in bio"],
    url: "https://later.com",
    pricing: "freemium",
    featured: false,
    logo: "📸",
    domain: "later.com",
    pros: [
      "Visual drag-and-drop feed planner for Instagram",
      "Link in Bio turns your feed into a shoppable page",
      "Best tool for visual-first brands and e-commerce",
      "Media library for organizing brand assets",
    ],
    cons: [
      "Less powerful for non-visual platforms like LinkedIn",
      "Analytics less detailed than Sprout or Hootsuite",
      "Free plan is limited to 30 posts per month",
    ],
    useCases: [
      "Plan and preview your Instagram grid before posting",
      "Drive traffic from Instagram to products via Link in Bio",
      "Schedule TikToks and Reels in advance for consistent posting",
    ],
  },
  {
    slug: "socialbee",
    name: "SocialBee",
    tagline: "Category-based social scheduling for consistent posting",
    description:
      "SocialBee's unique category-based scheduling system lets you organize content into categories (educational, promotional, curated, etc.) and set how often each category posts — ensuring your feed never gets too salesy or too quiet. Its evergreen recycling feature automatically reposts top-performing content, squeezing maximum value from every piece you create. SocialBee also includes an AI post generator, Canva integration, and an engagement inbox.",
    category: "social",
    tags: ["social media", "scheduling", "evergreen content", "content recycling", "categories"],
    url: "https://socialbee.com",
    pricing: "paid",
    featured: false,
    logo: "🐝",
    domain: "socialbee.com",
    pros: [
      "Category-based scheduling ensures balanced content mix",
      "Evergreen recycling reposts best content automatically",
      "AI post generator creates captions from a brief",
      "Excellent for maintaining consistent posting schedules",
    ],
    cons: [
      "No free plan — 14-day trial only",
      "Engagement features less mature than Buffer",
      "UI takes time to learn",
    ],
    useCases: [
      "Build a content calendar that automatically balances promotional and educational posts",
      "Recycle top blog posts and resources to extend their lifespan",
      "Manage social posting for multiple clients with separate workspaces",
    ],
  },

  // ── ANALYTICS ────────────────────────────────────────────────────────────
  {
    slug: "google-analytics",
    name: "Google Analytics 4",
    tagline: "The world's most used web analytics platform",
    description:
      "Google Analytics 4 (GA4) is the free, industry-standard tool for understanding how visitors interact with your website and apps. It tracks sessions, traffic sources, user journeys, conversion events, and revenue — integrating natively with Google Ads, Search Console, and BigQuery. GA4's event-based model is more flexible than its predecessor Universal Analytics, enabling custom event tracking without code via Google Tag Manager. Despite its complexity, GA4 is non-negotiable for any serious website owner.",
    category: "analytics",
    tags: ["analytics", "website traffic", "Google", "conversion tracking", "free"],
    url: "https://analytics.google.com",
    pricing: "free",
    featured: true,
    logo: "📊",
    domain: "analytics.google.com",
    pros: [
      "Completely free with unlimited data retention",
      "Native integration with Google Ads and Search Console",
      "Event-based tracking is highly flexible",
      "BigQuery export for advanced data analysis",
    ],
    cons: [
      "Steep learning curve compared to simpler tools",
      "Default reports can be confusing for beginners",
      "Sampling on large data sets can affect report accuracy",
    ],
    useCases: [
      "Track which traffic sources bring the most conversions",
      "Set up funnel analysis to identify where users drop off",
      "Connect Google Ads to measure exact ROI on ad spend",
    ],
  },
  {
    slug: "hotjar",
    name: "Hotjar",
    tagline: "Heatmaps and session recordings for understanding user behavior",
    description:
      "Hotjar bridges the gap between numbers and behavior. While Google Analytics tells you what is happening, Hotjar shows you why — through heatmaps (where users click, scroll, and look), session recordings (watch real user journeys), and feedback surveys (ask users directly). These qualitative insights are essential for CRO. The free plan includes 35 daily session recordings and unlimited heatmaps, making it accessible to every website owner.",
    category: "analytics",
    tags: ["heatmaps", "session recording", "user behavior", "CRO", "feedback"],
    url: "https://www.hotjar.com",
    pricing: "freemium",
    featured: true,
    logo: "🔥",
    domain: "hotjar.com",
    pros: [
      "Heatmaps reveal exactly where users click and drop off",
      "Session recordings show real user behavior, not just numbers",
      "Feedback polls and surveys built in",
      "Generous free plan — 35 sessions/day",
    ],
    cons: [
      "Session data is sampled on free plan",
      "Can slow down site if not implemented carefully",
      "Not a replacement for quantitative analytics",
    ],
    useCases: [
      "Identify why visitors aren't clicking your CTA button",
      "Watch session recordings to catch UX issues affecting conversions",
      "Survey users with an exit-intent popup to understand why they're leaving",
    ],
  },
  {
    slug: "mixpanel",
    name: "Mixpanel",
    tagline: "Product analytics for understanding user behavior in apps",
    description:
      "Mixpanel is the leading product analytics platform, built for SaaS and mobile apps rather than websites. It tracks user-level events — sign up, upgrade, invite team member — and lets you build cohort analyses, retention charts, and funnel reports that Google Analytics simply can't match. Its free plan includes up to 20 million events per month, making it accessible even for early-stage startups. Product teams at Uber, Twitter, and Airbnb use Mixpanel to make data-driven decisions.",
    category: "analytics",
    tags: ["product analytics", "SaaS", "retention", "cohort analysis", "event tracking"],
    url: "https://mixpanel.com",
    pricing: "freemium",
    featured: false,
    logo: "🧪",
    domain: "mixpanel.com",
    pros: [
      "Best-in-class user-level event analytics",
      "Retention and cohort analysis are unmatched",
      "Generous free plan — 20M events/month",
      "Real-time reports with no sampling",
    ],
    cons: [
      "Requires developer setup to track events properly",
      "Not ideal for content websites — built for apps",
      "Can get complex for non-technical users",
    ],
    useCases: [
      "Track which features drive users to upgrade to paid",
      "Identify the 30-day retention rate by user acquisition cohort",
      "Build a conversion funnel from signup to first value moment",
    ],
  },
  {
    slug: "plausible",
    name: "Plausible",
    tagline: "Privacy-first web analytics with no cookie banner needed",
    description:
      "Plausible is a lightweight, privacy-focused alternative to Google Analytics. It collects no personal data, uses no cookies, and is fully GDPR-compliant — meaning no cookie consent banner required. Its dashboard is refreshingly simple: one page showing all the key metrics (visitors, pageviews, bounce rate, top sources, top pages) in a clean, fast interface. For publishers and small businesses who want to understand their traffic without the complexity of GA4, Plausible is the perfect choice.",
    category: "analytics",
    tags: ["analytics", "privacy", "GDPR", "no cookies", "lightweight"],
    url: "https://plausible.io",
    pricing: "paid",
    featured: false,
    logo: "🌿",
    domain: "plausible.io",
    pros: [
      "Zero cookies — no consent banner needed",
      "Fully GDPR, CCPA, and PECR compliant",
      "Ultra-fast script (< 1KB) — no performance impact",
      "Simple, beautiful single-page dashboard",
    ],
    cons: [
      "No free plan — from $9/month",
      "Less granular than GA4 by design",
      "No user-level tracking",
    ],
    useCases: [
      "Replace Google Analytics on a European site without cookie banners",
      "Monitor a blog's traffic in a clean dashboard without data overwhelm",
      "Share a public analytics page with your audience for transparency",
    ],
  },
  {
    slug: "microsoft-clarity",
    name: "Microsoft Clarity",
    tagline: "Free heatmaps and session recordings from Microsoft",
    description:
      "Microsoft Clarity is a completely free behavioral analytics tool offering heatmaps, session recordings, and AI-generated insights. It's a direct competitor to Hotjar but with no usage limits and no cost. Clarity integrates with Google Analytics to combine quantitative data with qualitative behavior insights. Its AI Copilot can summarize session recordings and answer questions about user behavior in plain English, making it the most accessible behavioral analytics tool available.",
    category: "analytics",
    tags: ["heatmaps", "session recording", "free", "Microsoft", "user behavior"],
    url: "https://clarity.microsoft.com",
    pricing: "free",
    featured: false,
    logo: "🔬",
    domain: "clarity.microsoft.com",
    pros: [
      "Completely free — no limits on sessions or heatmaps",
      "AI Copilot summarizes recordings in plain English",
      "GA4 integration for combined behavioral + quantitative data",
      "Dead click and rage click detection built in",
    ],
    cons: [
      "Data retention limited to 90 days",
      "Fewer survey and feedback features than Hotjar",
      "Microsoft ownership raises data privacy questions for some",
    ],
    useCases: [
      "Set up free heatmaps and session recordings on any website",
      "Use AI Copilot to identify the most frustrating user journeys",
      "Find rage clicks that indicate broken UI elements",
    ],
  },

  // ── CRM ──────────────────────────────────────────────────────────────────
  {
    slug: "hubspot-crm",
    name: "HubSpot CRM",
    tagline: "The all-in-one CRM for marketing, sales, and support",
    description:
      "HubSpot CRM is the most complete free CRM available, and it's also the platform most teams eventually upgrade into. The free tier includes contact management, deal pipelines, email tracking, meeting scheduling, live chat, and basic reporting. Paid Hubs add marketing automation, lead scoring, custom reporting, and sales sequences. The real power of HubSpot is its unified data model — every interaction a contact has with your marketing, sales, and support teams lives in one place, giving you a complete picture of every relationship.",
    category: "crm",
    tags: ["CRM", "sales", "marketing automation", "email", "deal pipeline"],
    url: "https://www.hubspot.com",
    pricing: "freemium",
    featured: true,
    logo: "🧲",
    domain: "hubspot.com",
    pros: [
      "Genuinely powerful free CRM — no credit card required",
      "Unified data across marketing, sales, and support",
      "World-class ecosystem of integrations (1,500+)",
      "30% recurring commission affiliate program",
      "Best-in-class inbound marketing capabilities",
    ],
    cons: [
      "Enterprise plans are very expensive",
      "Platform lock-in as your data accumulates",
      "Individual Hubs can feel limited without the full suite",
    ],
    useCases: [
      "Manage your entire sales pipeline from lead to closed deal",
      "Track every email open and link click from your CRM",
      "Schedule meetings with an automated calendar link",
    ],
  },
  {
    slug: "pipedrive",
    name: "Pipedrive",
    tagline: "Sales-focused CRM built for dealmakers",
    description:
      "Pipedrive is the CRM designed by salespeople, for salespeople. Its visual pipeline makes it immediately obvious which deals need attention, and its AI Sales Assistant suggests next steps based on your historical data. Unlike HubSpot, Pipedrive is sales-first — it doesn't try to be a full marketing platform, which makes it cleaner and faster for pure sales teams. Its automation builder can handle follow-up sequences, stage-based tasks, and email drips without complexity.",
    category: "crm",
    tags: ["CRM", "sales pipeline", "deal management", "automation", "sales team"],
    url: "https://www.pipedrive.com",
    pricing: "paid",
    featured: false,
    logo: "💼",
    domain: "pipedrive.com",
    pros: [
      "Visual pipeline is the clearest deal view in any CRM",
      "AI Sales Assistant suggests next actions",
      "Clean, fast UI with minimal clutter",
      "Affordable — starts at $14/month",
    ],
    cons: [
      "Limited marketing automation — sales-only focus",
      "No free plan",
      "Reporting not as advanced as Salesforce",
    ],
    useCases: [
      "Visualize your entire sales pipeline and identify stalled deals",
      "Automate follow-up emails when a deal reaches a certain stage",
      "Set activity reminders so no lead falls through the cracks",
    ],
  },
  {
    slug: "salesforce",
    name: "Salesforce",
    tagline: "The world's #1 enterprise CRM platform",
    description:
      "Salesforce is the undisputed leader in enterprise CRM, with over $31 billion in annual revenue and millions of users worldwide. It's infinitely customizable through its AppExchange marketplace (7,000+ apps), custom objects, flows, and APIs. Salesforce handles sales, marketing (Marketing Cloud), customer service (Service Cloud), e-commerce, and analytics in one unified platform. While complex and expensive, there is no upper ceiling to what Salesforce can do — it powers some of the world's most sophisticated revenue operations.",
    category: "crm",
    tags: ["CRM", "enterprise", "sales", "marketing cloud", "customizable"],
    url: "https://www.salesforce.com",
    pricing: "paid",
    featured: false,
    logo: "☁️",
    domain: "salesforce.com",
    pros: [
      "Infinitely customizable for any workflow",
      "Largest app marketplace (7,000+ integrations)",
      "Scales from SMB to enterprise without switching platforms",
      "Best reporting and forecasting in any CRM",
    ],
    cons: [
      "Expensive — Essentials starts at $25/user/month",
      "Complex setup requires dedicated admin or consultant",
      "Overkill for teams under 20 people",
    ],
    useCases: [
      "Build custom sales workflows and approval processes for a large team",
      "Unify sales, marketing, and support data across a global organization",
      "Generate accurate revenue forecasts with AI-powered predictions",
    ],
  },
  {
    slug: "monday-crm",
    name: "Monday CRM",
    tagline: "Flexible CRM for teams who work the way they want",
    description:
      "Monday CRM (built on the monday.com work OS) is the most visually flexible CRM available. You can view your pipeline as a board, timeline, Gantt chart, calendar, or chart — whatever helps your team work best. It's the ideal CRM for teams that already use monday.com for project management, as it integrates contacts, deals, and activities alongside the work itself. The AI email composition and automations make it easy to keep up with leads without manual effort.",
    category: "crm",
    tags: ["CRM", "flexible", "visual", "project management", "pipeline"],
    url: "https://monday.com/crm",
    pricing: "freemium",
    featured: false,
    logo: "📋",
    domain: "monday.com",
    pros: [
      "Most flexible views of any CRM",
      "Seamless integration with monday.com projects",
      "AI email composition built in",
      "Visual, intuitive for non-sales-native teams",
    ],
    cons: [
      "Less CRM-specific depth than Pipedrive",
      "Can get expensive with add-ons",
      "Not ideal for large sales teams with complex needs",
    ],
    useCases: [
      "Manage a sales pipeline alongside ongoing projects in one tool",
      "Visualize lead status on a timeline or Kanban board",
      "Automate follow-up tasks and email sequences based on deal stage",
    ],
  },

  // ── CONTENT MARKETING ────────────────────────────────────────────────────
  {
    slug: "buzzsumo",
    name: "BuzzSumo",
    tagline: "Discover the most shared content and top influencers in any niche",
    description:
      "BuzzSumo is the leading content research and intelligence platform. It indexes billions of articles and social shares, letting you discover what content performs best in any niche, who the top influencers are, and what journalists cover specific topics. Its Content Analyzer shows the most-shared articles for any keyword or domain. The Trending feed surfaces viral content before it peaks. Used by PR teams, content marketers, and publishers to validate content ideas and find outreach opportunities.",
    category: "content",
    tags: ["content marketing", "content research", "influencers", "trending content", "PR"],
    url: "https://buzzsumo.com",
    pricing: "paid",
    featured: false,
    logo: "📡",
    domain: "buzzsumo.com",
    pros: [
      "Unmatched content performance data by topic",
      "Influencer finder across YouTube, Twitter, and blogs",
      "Journalist monitoring for PR pitching",
      "Trending feed surfaces viral content early",
    ],
    cons: [
      "Expensive — starts at $199/month",
      "Social share data is declining in accuracy as platforms restrict APIs",
      "No content creation features",
    ],
    useCases: [
      "Research which content formats and topics get the most shares in your niche",
      "Find influencers to contact for a product launch campaign",
      "Monitor brand mentions and competitor content performance",
    ],
  },
  {
    slug: "frase",
    name: "Frase",
    tagline: "AI-powered content briefs and SEO writing in one tool",
    description:
      "Frase combines SEO research and AI writing into a single workflow. It analyzes the top-ranking pages for any keyword and generates a detailed content brief — complete with suggested headings, questions people ask, and key topics to cover. The AI writer then helps you fill in the brief with well-researched content. Its content scoring feature tells you how comprehensively you've covered a topic compared to competitors, making it one of the most efficient tools for producing SEO-first content.",
    category: "content",
    tags: ["content marketing", "SEO", "AI writing", "content briefs", "research"],
    url: "https://www.frase.io",
    pricing: "paid",
    featured: false,
    logo: "📝",
    domain: "frase.io",
    pros: [
      "Research and AI writing in one seamless workflow",
      "Auto-generates content briefs from SERP analysis",
      "Content scoring ensures topical completeness",
      "Affordable compared to Clearscope or Surfer",
    ],
    cons: [
      "AI writing quality varies — best for outlines and research",
      "Limited to SEO content use cases",
      "Smaller keyword database than Semrush",
    ],
    useCases: [
      "Create a comprehensive SEO content brief in minutes instead of hours",
      "Score an existing article's topical depth and find gaps to fill",
      "Speed up the research phase before writing a long-form post",
    ],
  },
  {
    slug: "coschedule",
    name: "CoSchedule",
    tagline: "Marketing calendar and content planning for teams",
    description:
      "CoSchedule is a marketing calendar platform that keeps content teams organized and on schedule. Its headline analyzer has been used to evaluate over 15 million headlines, scoring them on engagement, clarity, and SEO potential. The marketing calendar gives a bird's-eye view of all campaigns, blog posts, social posts, and emails in one place. The Work Organizer connects content planning to task management, making it ideal for marketing teams that need alignment between strategy and execution.",
    category: "content",
    tags: ["content calendar", "marketing planning", "headline analyzer", "team collaboration"],
    url: "https://coschedule.com",
    pricing: "freemium",
    featured: false,
    logo: "📅",
    domain: "coschedule.com",
    pros: [
      "Best headline analyzer tool in the industry — free to use",
      "Marketing calendar gives full campaign visibility",
      "Task management integrated with content calendar",
      "Team collaboration features built in",
    ],
    cons: [
      "Full platform is expensive for small teams",
      "Integration depth limited compared to HubSpot",
      "Scheduling features lag behind Buffer or Hootsuite",
    ],
    useCases: [
      "Use the free headline analyzer to test blog post titles before publishing",
      "Plan a quarter's content calendar across blog, social, and email",
      "Coordinate a product launch campaign across the whole marketing team",
    ],
  },
  {
    slug: "clearscope",
    name: "Clearscope",
    tagline: "Enterprise content optimization for ranking at scale",
    description:
      "Clearscope is the premium content optimization tool trusted by enterprise SEO teams at G2, Mailchimp, and HubSpot. It analyzes top-ranking pages to generate a list of related terms and topics your content must cover to compete. The Content Inventory feature audits your entire site to find underperforming pages worth optimizing. While expensive at $170/month minimum, the ROI is clear for teams producing high volumes of content where ranking improvements mean significant revenue.",
    category: "content",
    tags: ["content optimization", "SEO", "enterprise", "content grading", "keyword research"],
    url: "https://www.clearscope.io",
    pricing: "paid",
    featured: false,
    logo: "🎯",
    domain: "clearscope.io",
    pros: [
      "Most accurate content grading for SEO completeness",
      "Content Inventory for site-wide optimization audits",
      "Integrates with Google Docs and WordPress",
      "Trusted by enterprise teams for proven ROI",
    ],
    cons: [
      "Expensive — $170/month minimum",
      "No AI writing — purely research and grading",
      "Overkill for small content operations",
    ],
    useCases: [
      "Grade every new article before publishing to ensure SEO coverage",
      "Audit an entire content library to identify pages to refresh",
      "Brief freelance writers with comprehensive content guides",
    ],
  },

  // ── ADVERTISING ──────────────────────────────────────────────────────────
  {
    slug: "google-ads",
    name: "Google Ads",
    tagline: "Reach customers exactly when they search for what you offer",
    description:
      "Google Ads is the world's largest advertising platform, putting your ads in front of people searching for exactly what you sell. Search ads appear at the top of Google results for targeted keywords. Performance Max campaigns use Google's AI to serve ads across Search, Display, YouTube, Gmail, and Maps from a single campaign. Smart Bidding automatically adjusts bids to maximize conversions within your budget. With over 8.5 billion searches per day, Google Ads offers unparalleled reach with purchase-intent targeting.",
    category: "advertising",
    tags: ["PPC", "Google", "search ads", "display ads", "Performance Max"],
    url: "https://ads.google.com",
    pricing: "freemium",
    featured: true,
    logo: "🎯",
    domain: "ads.google.com",
    pros: [
      "Largest audience — over 8.5 billion daily searches",
      "Highest purchase intent of any ad platform",
      "AI-powered Smart Bidding maximizes ROI",
      "Performance Max serves across all Google properties",
    ],
    cons: [
      "Competitive keywords can be very expensive ($10-50+ per click)",
      "Learning curve for campaign optimization",
      "Minimum budget required to gather meaningful data",
    ],
    useCases: [
      "Capture customers actively searching for your product or service",
      "Run YouTube video ads to build brand awareness at scale",
      "Retarget website visitors with display ads across Google's network",
    ],
  },
  {
    slug: "meta-ads",
    name: "Meta Ads Manager",
    tagline: "Reach billions on Facebook and Instagram with precision targeting",
    description:
      "Meta Ads Manager lets you run ads across Facebook, Instagram, Messenger, and the Meta Audience Network — reaching over 3 billion monthly active users. Its audience targeting is the most sophisticated in digital advertising: target by interests, behaviors, demographics, lookalike audiences, and custom audiences from your own customer lists. The Advantage+ AI campaigns automatically optimize creative, audience, and placements to maximize your campaign objective. Essential for any brand wanting to build awareness or drive direct conversions.",
    category: "advertising",
    tags: ["Facebook Ads", "Instagram Ads", "social advertising", "retargeting", "lookalike audiences"],
    url: "https://www.facebook.com/business/tools/ads-manager",
    pricing: "freemium",
    featured: false,
    logo: "📣",
    domain: "facebook.com",
    pros: [
      "Unmatched interest and behavioral targeting",
      "Lookalike audiences find new customers similar to existing ones",
      "Visual ad formats work especially well for e-commerce",
      "Detailed attribution reporting in Ads Manager",
    ],
    cons: [
      "Rising CPMs — less efficient than several years ago",
      "iOS 14+ changes reduced tracking accuracy",
      "Complex to navigate for beginners",
    ],
    useCases: [
      "Run retargeting ads to cart abandoners on Instagram",
      "Use lookalike audiences to find new customers similar to your best buyers",
      "Test multiple ad creatives simultaneously with Advantage+ shopping campaigns",
    ],
  },
  {
    slug: "adespresso",
    name: "AdEspresso",
    tagline: "Simplified Facebook and Google Ads management",
    description:
      "AdEspresso by Hootsuite simplifies the complexity of running Facebook, Instagram, and Google Ads. Its campaign creation wizard guides you through the process step by step, and its automatic A/B testing runs hundreds of ad variations simultaneously to find winners faster. The analytics dashboard surfaces the most important metrics without the noise, making it ideal for small businesses and agencies who want better performance without becoming ad platform experts.",
    category: "advertising",
    tags: ["Facebook Ads", "Google Ads", "A/B testing", "ad management", "agency"],
    url: "https://adespresso.com",
    pricing: "paid",
    featured: false,
    logo: "🧪",
    domain: "adespresso.com",
    pros: [
      "Automatic A/B testing across hundreds of variables",
      "Simplified campaign creation compared to native platforms",
      "Clear, actionable analytics dashboard",
      "Approval workflows for agency teams",
    ],
    cons: [
      "Additional cost on top of ad spend",
      "Less control than native ad platforms for advanced users",
      "Mostly limited to Facebook/Instagram and Google",
    ],
    useCases: [
      "Run automated multivariate tests on Facebook ad creative",
      "Manage ads for multiple clients from one dashboard with approvals",
      "Simplify Google Ads for a small business without a dedicated specialist",
    ],
  },
  {
    slug: "linkedin-ads",
    name: "LinkedIn Ads",
    tagline: "B2B advertising with unmatched professional targeting",
    description:
      "LinkedIn Ads is the only advertising platform that lets you target by job title, company, industry, seniority level, and professional skills — making it the definitive channel for B2B advertising. Sponsored Content appears natively in the LinkedIn feed, while Message Ads land directly in the inbox. Lead Gen Forms pre-populate with LinkedIn profile data, dramatically increasing form completion rates. While CPMs are significantly higher than other platforms, the quality of B2B leads is unmatched.",
    category: "advertising",
    tags: ["LinkedIn", "B2B", "professional targeting", "lead generation", "sponsored content"],
    url: "https://business.linkedin.com/marketing-solutions",
    pricing: "freemium",
    featured: false,
    logo: "💼",
    domain: "linkedin.com",
    pros: [
      "Only platform with professional targeting (title, company, skills)",
      "Highest quality B2B leads of any ad platform",
      "Lead Gen Forms with pre-filled LinkedIn data",
      "Direct access to senior decision-makers",
    ],
    cons: [
      "Highest CPMs of any major ad platform ($6-12+ per click)",
      "Minimum daily budget of $10",
      "Creative can go stale quickly in professional feeds",
    ],
    useCases: [
      "Target CFOs at companies with 500+ employees for enterprise software",
      "Run Lead Gen Form campaigns to book sales demos",
      "Build brand awareness among a specific professional audience",
    ],
  },

  // ── LANDING PAGES ────────────────────────────────────────────────────────
  {
    slug: "unbounce",
    name: "Unbounce",
    tagline: "AI-powered landing pages that convert",
    description:
      "Unbounce pioneered the conversion-focused landing page builder category and remains the most sophisticated option. Its Smart Builder uses AI to recommend page layouts based on your industry and goal, while Smart Traffic automatically routes visitors to the variant most likely to convert them — without waiting for statistical significance. The classic drag-and-drop builder gives pixel-perfect control, and popups and sticky bars can be added to any page. Used by over 15,000 brands to run A/B tests and maximize ad ROI.",
    category: "landing-pages",
    tags: ["landing pages", "A/B testing", "conversion optimization", "popups"],
    url: "https://unbounce.com",
    pricing: "paid",
    featured: true,
    logo: "🚀",
    domain: "unbounce.com",
    pros: [
      "Smart Traffic AI maximizes conversions without manual A/B tests",
      "Most powerful landing page builder with pixel-perfect control",
      "Popups and sticky bars included",
      "Extensive integration library",
    ],
    cons: [
      "Expensive — starts at $74/month",
      "Steeper learning curve than Leadpages",
      "Smart Traffic needs traffic volume to work well",
    ],
    useCases: [
      "Build a dedicated landing page for each Google Ads campaign",
      "Run AI-powered Smart Traffic to improve conversion rates automatically",
      "Create popups that capture email leads from organic traffic",
    ],
  },
  {
    slug: "leadpages",
    name: "Leadpages",
    tagline: "High-converting landing pages for small businesses",
    description:
      "Leadpages is the most beginner-friendly landing page builder, offering 200+ templates optimized for specific industries and goals. Its real-time conversion guidance scores your page as you build, flagging elements likely to hurt conversions. Leadpages also powers websites, pop-ups, alert bars, and checkout pages — making it a complete solution for small businesses who want to generate leads without needing a developer. At $49/month with unlimited pages and traffic, it offers excellent value.",
    category: "landing-pages",
    tags: ["landing pages", "lead generation", "templates", "small business", "website builder"],
    url: "https://www.leadpages.com",
    pricing: "paid",
    featured: false,
    logo: "📄",
    domain: "leadpages.com",
    pros: [
      "Real-time conversion guidance as you build",
      "200+ high-converting templates",
      "Unlimited pages and traffic on all plans",
      "Includes website, popups, and checkouts",
    ],
    cons: [
      "A/B testing only on Pro plan ($99/month)",
      "Less design flexibility than Unbounce",
      "Page speed can vary depending on template",
    ],
    useCases: [
      "Build a lead magnet landing page and connect it to your email list",
      "Create a webinar registration page with automated confirmation emails",
      "Launch a new product with a sales page built in hours, not days",
    ],
  },
  {
    slug: "carrd",
    name: "Carrd",
    tagline: "Beautiful one-page sites for anything",
    description:
      "Carrd is the fastest way to build a professional one-page site or landing page, with a free plan that's genuinely useful. With 75+ beautiful templates, custom domain support, and Stripe payment integration, Carrd is perfect for personal portfolios, coming-soon pages, event landing pages, and link-in-bio pages. The Pro plan costs just $19/year — the best value in the landing page category. It won't replace a full website, but for focused, single-purpose pages, nothing is faster.",
    category: "landing-pages",
    tags: ["landing pages", "one-page site", "portfolio", "affordable", "link in bio"],
    url: "https://carrd.co",
    pricing: "freemium",
    featured: false,
    logo: "🃏",
    domain: "carrd.co",
    pros: [
      "Pro plan is only $19/year — extraordinary value",
      "Beautiful templates, no design skills needed",
      "Free plan includes custom domain on Pro",
      "Forms, Stripe payments, and embeds supported",
    ],
    cons: [
      "One-page only — not for multi-page sites",
      "Limited analytics",
      "Not suitable for complex e-commerce",
    ],
    useCases: [
      "Build a personal portfolio or freelancer profile page",
      "Create a coming-soon or waitlist page in under an hour",
      "Set up a link-in-bio page for Instagram or TikTok profiles",
    ],
  },
  {
    slug: "framer",
    name: "Framer",
    tagline: "Design and publish stunning websites with no code",
    description:
      "Framer has rapidly become the go-to tool for designers who want to publish beautiful, interactive websites without writing code. Its design interface is as powerful as Figma, while the CMS and publishing layer handle SEO, responsive layouts, and animations automatically. Framer sites are consistently the fastest-loading in benchmarks, thanks to its static export architecture. Its template marketplace is filled with world-class designs, making it possible to launch a stunning site in minutes.",
    category: "landing-pages",
    tags: ["website builder", "no-code", "design", "CMS", "interactive"],
    url: "https://www.framer.com",
    pricing: "freemium",
    featured: true,
    logo: "⚡",
    domain: "framer.com",
    pros: [
      "Most beautiful websites of any no-code builder",
      "Designer-level control with no-code simplicity",
      "Blazing fast performance — static architecture",
      "CMS for blogs and dynamic content built in",
    ],
    cons: [
      "Learning curve steeper than Carrd or Leadpages",
      "Free plan shows Framer branding",
      "Not designed for complex e-commerce",
    ],
    useCases: [
      "Build a marketing site or SaaS landing page that looks custom-designed",
      "Create an interactive product demo or presentation",
      "Publish a blog or portfolio with a world-class visual design",
    ],
  },
  {
    slug: "poptin",
    name: "Poptin",
    tagline: "Popups, embedded forms and email automation for lead capture and conversion",
    description: "Poptin is a lead-capture platform built around website popups and embedded forms, with exit-intent triggers, targeting rules and an autoresponder for follow-up. The free plan covers a single domain with 1,000 visitors a month, which is enough to test it on a small site before paying. A documented REST API for contacts makes it easier to wire into custom workflows than most popup builders.",
    category: "landing-pages",
    tags: ["popups","lead generation","forms","exit intent","email automation","conversion"],
    url: "https://www.poptin.com/",
    pricing: "freemium",
    featured: false,
    logo: "🎯",
    domain: "poptin.com",
    pros: [
          "Free plan with unlimited popups on one domain",
          "Exit-intent and behavioral triggers included",
          "Drag-and-drop editor needs no coding",
          "REST API and many native integrations"
    ],
    cons: [
          "Free plan capped at 1,000 visitors per month",
          "A/B testing and higher limits require paid plans",
          "Email features are lighter than dedicated email platforms"
    ],
    useCases: [
          "Capturing email subscribers with exit-intent popups",
          "Reducing cart abandonment on small ecommerce stores",
          "Embedding lead forms that feed a CRM or email tool"
    ],
  },
  {
    slug: "ads-lighthouse",
    name: "Ads Lighthouse",
    tagline: "Monitor paid ads appearing on your brand searches across Google and Bing",
    description: "Ads Lighthouse runs scheduled checks on your brand keywords in Google and Bing and saves every paid ad it sees, with the query, location, device, advertiser, ad copy, and destination. PPC and brand teams use it to spot competitors and affiliates bidding on their name, review advertiser history, and get alerts when someone new shows up. A hosted MCP server also exposes saved observations to compatible AI assistants.",
    category: "advertising",
    tags: ["brand bidding","ppc monitoring","google ads","bing ads","affiliate compliance"],
    url: "https://adslighthouse.com/",
    pricing: "paid",
    featured: false,
    logo: "🔦",
    domain: "adslighthouse.com",
    pros: [
          "Captures full ad copy, advertiser, and landing URL for each observed brand-search ad",
          "Checks can be scheduled by keyword, location, and device",
          "Alerts for new or returning advertisers and affiliate markers",
          "Hosted MCP server lets AI assistants query saved ad observations"
    ],
    cons: [
          "No free plan — only a seven-day trial",
          "Covers Google and Bing text ads only",
          "Newer product with limited independent reviews"
    ],
    useCases: [
          "Detecting competitors bidding on your brand keywords",
          "Auditing affiliates for trademark-bidding violations",
          "Building evidence for trademark complaints to ad platforms"
    ],
  },
  {
    slug: "callatlas",
    name: "CallAtlas",
    tagline: "Call tracking and attribution that ties inbound calls to marketing campaigns",
    description: "CallAtlas tracks, routes and attributes inbound phone calls for advertisers, agencies and pay-per-call networks. Unique tracking numbers and dynamic number insertion connect each call to the campaign, channel or keyword behind it, alongside call recording and performance reporting. It suits businesses where the phone is a main source of leads and form-based analytics miss much of the picture.",
    category: "analytics",
    tags: ["call tracking","attribution","pay-per-call","dynamic number insertion","lead tracking"],
    url: "https://callatlas.io/",
    pricing: "paid",
    featured: false,
    logo: "📞",
    domain: "callatlas.io",
    pros: [
          "Attributes calls to campaigns, channels and keywords",
          "Dynamic number insertion and smart call routing",
          "Call recording and reporting in the same platform",
          "Suits agencies and pay-per-call networks"
    ],
    cons: [
          "No free plan found",
          "Focused on calls rather than every lead type",
          "Fewer independent reviews than larger rivals such as CallRail"
    ],
    useCases: [
          "Agency proving which ads generate phone leads",
          "Service business measuring call quality by channel",
          "Pay-per-call network routing and tracking inbound calls"
    ],
  },
  {
    slug: "whats-trending",
    name: "What's Trending",
    tagline: "Social listening that links content ideas back to the original conversations",
    description: "What's Trending scans public conversations and competitor content, then turns them into content ideas with links to the original posts. It is aimed at founders, small marketing teams and agencies that want to see the evidence behind a trend. The free plan covers one full market scan, and paid plans start at $20 a month for a weekly scan.",
    category: "social",
    tags: ["social listening","content ideas","competitor analysis","trend monitoring","mcp"],
    url: "https://whatstrending.cc",
    pricing: "freemium",
    featured: false,
    logo: "📡",
    domain: "whatstrending.cc",
    pros: [
          "Ideas link back to source posts",
          "Free scan needs no card",
          "Tracks competitor content as well as topics",
          "API and MCP access on the top plan"
    ],
    cons: [
          "Free plan is limited to one full scan",
          "Entry paid plan runs only one full scan a week",
          "New product with few independent reviews"
    ],
    useCases: [
          "Finding timely topics for next week's posts",
          "Agency backing up a content pitch with real conversations",
          "Founder tracking what competitors publish"
    ],
  },
  {
    slug: "admapix",
    name: "AdMapix",
    tagline: "Research competitor ads, app rankings and download estimates in one place",
    description: "AdMapix lets growth teams search competitor ads across Meta, Google, TikTok, YouTube and Apple Search Ads, then study the hooks and calls to action. It also tracks app rankings with estimates for downloads and revenue. You can start free, and the official pricing page lists credit-based plans from $49.90 a month.",
    category: "advertising",
    tags: ["ad intelligence","competitor research","ad creative","app analytics","mobile games","mcp"],
    url: "https://www.admapix.com/",
    pricing: "freemium",
    featured: false,
    logo: "🗺️",
    domain: "admapix.com",
    pros: [
          "Covers several major ad networks",
          "Combines ad and app store research",
          "Free way to start",
          "MCP access for AI assistants"
    ],
    cons: [
          "Usage is limited by credits",
          "Download and revenue figures are estimates",
          "Prices differ between the official site and software directories"
    ],
    useCases: [
          "Finding ad ideas before a campaign",
          "Game studio tracking competing apps",
          "Agency preparing a competitor report"
    ],
  },
  {
    slug: "adsbud",
    name: "AdsBud",
    tagline: "AI assistant for Meta and Google Search ads that asks before making changes",
    description: "AdsBud watches Meta and Google Search campaigns for wasted spend, tired creative and audience drift. It is read-only by default and waits for approval before changing anything, although an optional Autopilot can make spending cuts within a limit you set. Plans start at $29 a month after a 5-day trial, and Performance Max campaigns are not supported.",
    category: "advertising",
    tags: ["meta ads","google ads","ad monitoring","ai agent","mcp"],
    url: "https://adsbud.ai",
    pricing: "paid",
    featured: false,
    logo: "🌱",
    domain: "adsbud.ai",
    pros: [
          "Asks for approval by default",
          "Explains the figures behind each suggestion",
          "Connects to Claude through MCP",
          "Entry plan suits small advertisers"
    ],
    cons: [
          "Google coverage is limited to Search",
          "Trial lasts only five days",
          "We found no independent reviews"
    ],
    useCases: [
          "Solo marketer checking an account each day",
          "Small agency reviewing client campaigns",
          "Finding placements that waste budget"
    ],
  },
];
