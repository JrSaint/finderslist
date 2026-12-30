export type ElearningCategory =
  | "lms"
  | "course-creation"
  | "cohort-learning"
  | "employee-training"
  | "microlearning";

export interface ElearningTool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ElearningCategory;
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

export const ELEARNING_CATEGORIES: Record<
  ElearningCategory,
  { label: string; emoji: string; description: string; gradient: string; guide?: string }
> = {
  lms: {
    label: "Learning Management Systems",
    emoji: "🎓",
    description: "Platforms for hosting, delivering, and tracking online learning at scale.",
    gradient: "from-blue-500 to-indigo-500",
    guide: "Learning management systems host, deliver, and track online learning programs at scale with features like progress tracking, assessments, and completion certificates. They serve educational institutions and corporate training departments that need to manage hundreds or thousands of learners across structured curricula. Evaluate SCORM and xAPI compliance, reporting depth, and whether the platform supports both self-paced and instructor-led formats.",
  },
  "course-creation": {
    label: "Course Creation Platforms",
    emoji: "📹",
    description: "Tools to create, host, and sell online courses to any audience.",
    gradient: "from-purple-500 to-violet-500",
    guide: "Course creation platforms let educators and entrepreneurs build, host, and sell online courses with video lessons, quizzes, and downloadable resources. They are ideal for subject-matter experts, coaches, and creators who want to monetize their knowledge without building custom technology. Compare transaction fees, built-in marketing tools like landing pages and email sequences, and whether the platform lets you own your student data.",
  },
  "cohort-learning": {
    label: "Cohort & Community Learning",
    emoji: "👥",
    description: "Platforms for live, cohort-based courses with community and interaction.",
    gradient: "from-green-500 to-teal-500",
    guide: "Cohort and community learning platforms facilitate live, time-bound courses where students progress together with peer interaction, discussion, and accountability. They serve educators and bootcamp operators who believe learning outcomes improve when students engage with each other in real time rather than consuming content alone. Look for built-in community features, live session hosting, and tools that foster peer accountability and group collaboration.",
  },
  "employee-training": {
    label: "Employee Training & Onboarding",
    emoji: "🏢",
    description: "Corporate L&D tools for employee development and compliance training.",
    gradient: "from-amber-500 to-orange-500",
    guide: "Employee training and onboarding tools deliver structured learning paths for new hires, compliance requirements, and ongoing professional development within organizations. They serve HR and L&D teams that need to ensure consistent onboarding experiences, track mandatory training completion, and demonstrate compliance to auditors. Prioritize platforms with automated assignment rules, manager dashboards, and integrations with your HRIS for seamless employee lifecycle management.",
  },
  microlearning: {
    label: "Microlearning & Just-in-Time Learning",
    emoji: "⚡",
    description: "Short-form learning tools for quick skill building and knowledge reinforcement.",
    gradient: "from-pink-500 to-rose-500",
    guide: "Microlearning tools deliver short, focused lessons of 5-10 minutes that reinforce specific skills or knowledge through spaced repetition and just-in-time delivery. They are effective for sales enablement, product training, and any context where employees need quick knowledge refreshers without sitting through lengthy courses. Evaluate mobile accessibility, push notification capabilities, and whether the platform supports gamification elements that drive engagement with bite-sized content.",
  },
};

export const ELEARNING_EDITORIAL = {
  title: "How to Choose the Right E-Learning Tool in 2026",
  intro: `E-learning tools power online education for course creators, corporate training teams, schools, and universities. The market has matured significantly, with platforms serving every model from self-paced video courses to live cohort-based programs and enterprise employee onboarding. Whether you are an independent instructor building your first course or an L&D team training thousands of employees, the right platform determines your reach, engagement, and learning outcomes.\n\nThe e-learning space divides into distinct categories. Learning management systems (LMS) like Thinkific and Teachable host and deliver courses with enrollment tracking and completion certificates. Course creation tools focus on content authoring with interactive elements, quizzes, and multimedia. Cohort-based platforms support live instruction with community features. Employee training platforms handle onboarding, compliance training, and skills development at enterprise scale.\n\nThe most important factor in choosing an e-learning tool is matching the platform to your teaching model and audience. A self-paced course for individual consumers needs strong marketing and sales features. A corporate training program needs SCORM compliance, reporting dashboards, and SSO integration. A community-driven cohort course needs live video, discussion forums, and peer interaction tools. No single platform excels at all three, so clarity about your model is the first step.`,
  buyerGuide: [
    "Define your teaching model first -- self-paced, cohort-based, or blended learning -- since platforms are optimized for specific models and switching later means migrating content and students.",
    "Evaluate the built-in marketing and sales tools if you are selling courses directly to consumers -- landing pages, email marketing, upsells, and affiliate programs are essential for course revenue.",
    "Check content authoring flexibility -- the best platforms support video, text, quizzes, assignments, downloads, and interactive elements without requiring separate authoring tools.",
    "For corporate training, verify SCORM and xAPI compliance, SSO integration, and reporting capabilities that satisfy your compliance and audit requirements.",
    "Compare pricing models carefully -- some platforms charge a flat monthly fee, others take a percentage of course sales, and some charge per active learner, which dramatically changes cost at scale.",
  ],
  faq: [
    {
      question: "Should I sell courses on a marketplace like Udemy or host on my own platform?",
      answer: "Marketplaces provide built-in traffic and discovery but take a significant revenue share (37-75% on Udemy) and give you limited control over pricing and student relationships. Your own platform on Teachable or Thinkific gives you full control and higher margins but requires you to drive your own traffic. Many successful creators use marketplaces for visibility and their own platform for premium offerings.",
    },
    {
      question: "What is the difference between an LMS and a course creation platform?",
      answer: "An LMS focuses on hosting, delivering, and tracking learning content with features like enrollment management, progress tracking, and certifications. A course creation platform adds tools for building the content itself, marketing the courses, processing payments, and managing student communities. Many modern platforms blur this line by offering both capabilities.",
    },
    {
      question: "How much does it cost to launch an online course?",
      answer: "Platform costs range from free (with revenue sharing) to $99-$499 per month for professional plans. Content creation costs depend on production quality -- a screen-recorded course can be created for under $500, while professionally produced video courses with animations may cost $5,000-$20,000. The biggest investment is usually your time creating the curriculum.",
    },
  ],
};

export const ELEARNING_TOOLS: ElearningTool[] = [
    {
    slug: "teachable",
    name: "Teachable",
    tagline: "Create and sell online courses and coaching",
    description: "Teachable is one of the most popular course creation platforms, used by over 100,000 creators to build and sell online courses, coaching programs, and digital downloads. It handles payments, student management, and delivery so creators can focus on content. Especially popular in the personal development, fitness, and professional skills niches.",
    category: "course-creation",
    tags: ["online courses","coaching","digital products","creator","payments","certificates"],
    url: "https://teachable.com",
    affiliateUrl: "https://teachable.com?ref=finderslist",
    pricing: "paid",
    featured: true,
    logo: "https://www.google.com/s2/favicons?domain=teachable.com&sz=128",
    domain: "teachable.com",
    pros: ["Easy to use for non-technical creators","Built-in payment processing","Good student management tools","No transaction fees on Builder plan and up"],
    cons: ["Transaction fees on lower plans","Limited community features","Less customizable than Kajabi"],
    useCases: ["Online course creators","Life coaches","Fitness instructors","Professional skill trainers"],
    startingPrice: "$39/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-16",
  },
    {
    slug: "kajabi",
    name: "Kajabi",
    tagline: "The all-in-one platform for knowledge entrepreneurs",
    description: "Kajabi is the premium all-in-one platform for creators who want to run their entire knowledge business — courses, memberships, coaching, email marketing, website, and community — from one place. Beloved by top creators for its comprehensive feature set and beautiful product delivery, though it comes at a higher price point.",
    category: "course-creation",
    tags: ["all-in-one","courses","membership","email marketing","website","coaching","community"],
    url: "https://kajabi.com",
    affiliateUrl: "https://kajabi.com?ref=finderslist",
    pricing: "paid",
    featured: true,
    logo: "https://www.google.com/s2/favicons?domain=kajabi.com&sz=128",
    domain: "kajabi.com",
    pros: ["All-in-one — no need for extra tools","Beautiful product delivery","Built-in email marketing","No transaction fees"],
    cons: ["Expensive ($179+/mo)","Overkill for beginners","Community features lag behind Circle"],
    useCases: ["Established course creators","Membership site owners","Coaches running full businesses"],
    startingPrice: "$179/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-16",
  },
    {
    slug: "thinkific",
    name: "Thinkific",
    tagline: "Build and sell online courses with confidence",
    description: "Thinkific is a popular course creation platform known for its strong free plan, flexible course builder, and no transaction fees. It's used by over 50,000 creators worldwide for courses, memberships, and communities. A good middle-ground between Teachable's simplicity and Kajabi's power.",
    category: "course-creation",
    tags: ["online courses","membership","community","no transaction fees","free plan","flexible"],
    url: "https://thinkific.com",
    affiliateUrl: "https://thinkific.com?ref=finderslist",
    pricing: "paid",
    featured: false,
    logo: "https://www.google.com/s2/favicons?domain=thinkific.com&sz=128",
    domain: "thinkific.com",
    pros: ["No transaction fees on any plan","14-day free trial on all plans","Flexible course builder","Good community features (Thinkific Communities)"],
    cons: ["Less all-in-one than Kajabi","Email marketing requires integration","Design customization is limited"],
    useCases: ["Independent course creators","Community-based learning","Professional certification programs"],
    startingPrice: "$49/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-16",
  },
    {
    slug: "podia",
    name: "Podia",
    tagline: "One place to sell courses, webinars, and memberships",
    description: "Podia is an all-in-one platform for creators to sell online courses, digital downloads, webinars, and memberships. It bundles email marketing and community tools in a clean, simple interface at an affordable price. Its free plan was retired in favor of paid plans with a 30-day trial, and the entry Mover plan now carries a 5% transaction fee.",
    category: "course-creation",
    tags: ["courses","digital downloads","webinars","memberships","email marketing","affordable","simple"],
    url: "https://podia.com",
    affiliateUrl: "https://podia.com?ref=finderslist",
    pricing: "paid",
    featured: false,
    logo: "https://www.google.com/s2/favicons?domain=podia.com&sz=128",
    domain: "podia.com",
    pros: ["Simple and beginner-friendly","No transaction fees on the Shaker plan","Includes email marketing","Affordable pricing"],
    cons: ["Less powerful than Kajabi","Community features are basic","Limited course design customization"],
    useCases: ["Beginner creators","Digital product sellers","Simple webinar businesses"],
    startingPrice: "$33/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-16",
  },
  {
    slug: "moodle",
    name: "Moodle",
    tagline: "The world's most widely used open-source LMS",
    description:
      "Moodle is the most popular open-source Learning Management System in the world, used by thousands of universities, schools, and companies for online education. It's self-hosted, free to use, and highly customizable with a vast plugin ecosystem. Requires technical knowledge to set up but offers unmatched flexibility.",
    category: "lms",
    tags: ["open source", "LMS", "universities", "self-hosted", "SCORM", "education", "enterprise"],
    url: "https://moodle.org",
    pricing: "free",
    featured: false,
    logo: "https://www.google.com/s2/favicons?domain=moodle.org&sz=128",
    domain: "moodle.org",
    pros: [
      "Free and open source",
      "Used by millions worldwide — well-tested",
      "Massive plugin ecosystem",
      "Complete control and ownership",
    ],
    cons: [
      "Requires server and technical setup",
      "UI is outdated and less intuitive",
      "Maintenance is your responsibility",
    ],
    useCases: ["Universities and schools", "Corporate L&D on a budget", "Non-profits and governments"],
  },
  {
    slug: "canvas-lms",
    name: "Canvas LMS",
    tagline: "The leading LMS for higher education and K-12",
    description:
      "Canvas is the leading cloud-based LMS adopted by thousands of schools, universities, and corporate training programs. It offers a clean, modern interface, mobile apps, video tools, rich assessments, and deep integrations with educational tools. It's the standard LMS at many US universities.",
    category: "lms",
    tags: ["LMS", "higher education", "K-12", "cloud", "video", "assessments", "grading"],
    url: "https://instructure.com/canvas",
    pricing: "paid",
    featured: false,
    logo: "https://www.google.com/s2/favicons?domain=instructure.com&sz=128",
    domain: "instructure.com",
    pros: [
      "Clean, modern interface",
      "Excellent for structured courses and grading",
      "Strong mobile apps",
      "Large ecosystem of integrations",
    ],
    cons: [
      "Expensive for corporate use",
      "Overkill for informal learning",
      "Requires institutional pricing",
    ],
    useCases: ["University courses", "K-12 online learning", "Structured corporate training"],
  },
  {
    slug: "docebo",
    name: "Docebo",
    tagline: "AI-powered learning suite for enterprise training",
    description:
      "Docebo is an AI-powered enterprise LMS designed for corporate learning, partner training, and customer education. It uses AI to personalize learning paths, automate content curation, and deliver learning at scale across the entire enterprise ecosystem. Trusted by Fortune 500 companies worldwide.",
    category: "lms",
    tags: ["enterprise LMS", "AI", "corporate training", "partner training", "customer education", "personalization"],
    url: "https://docebo.com",
    pricing: "paid",
    featured: true,
    logo: "https://www.google.com/s2/favicons?domain=docebo.com&sz=128",
    domain: "docebo.com",
    pros: [
      "AI-powered personalization",
      "Scales across enterprise ecosystems",
      "Multi-audience: employees, partners, customers",
      "Strong analytics and reporting",
    ],
    cons: [
      "Expensive enterprise pricing",
      "Complex implementation",
      "UI can be overwhelming",
    ],
    useCases: ["Enterprise employee training", "Customer education programs", "Partner enablement"],
  },
  {
    slug: "learnworlds",
    name: "LearnWorlds",
    tagline: "Create, sell, and market your online school",
    description:
      "LearnWorlds is a premium course creation and online school platform known for its interactive video tools, powerful assessments, and white-label capabilities. It's popular with professional training academies, bootcamps, and anyone who wants to build a fully branded online education platform.",
    category: "course-creation",
    tags: ["online school", "white-label", "interactive video", "assessments", "certifications", "branded academy"],
    url: "https://learnworlds.com",
    affiliateUrl: "https://learnworlds.com?ref=finderslist",
    pricing: "paid",
    featured: false,
    logo: "https://www.google.com/s2/favicons?domain=learnworlds.com&sz=128",
    domain: "learnworlds.com",
    pros: [
      "Excellent interactive video tools",
      "Strong white-label branding",
      "Advanced assessments and certifications",
      "Good mobile app",
    ],
    cons: [
      "More expensive than Teachable/Thinkific",
      "Learning curve for setup",
      "Community features are limited",
    ],
    useCases: ["Professional training academies", "Branded online schools", "Certification programs"],
  },
  {
    slug: "mighty-networks",
    name: "Mighty Networks",
    tagline: "Build a thriving community with courses and memberships",
    description:
      "Mighty Networks is a platform for creators and brands to build courses, memberships, and communities all in one place. Unlike pure course platforms, Mighty Networks emphasizes community as the core — where members connect around shared interests, live events, and cohort programs.",
    category: "cohort-learning",
    tags: ["community", "membership", "cohort courses", "live events", "creator economy", "social learning"],
    url: "https://mightynetworks.com",
    affiliateUrl: "https://mightynetworks.com?ref=finderslist",
    pricing: "paid",
    featured: true,
    logo: "https://www.google.com/s2/favicons?domain=mightynetworks.com&sz=128",
    domain: "mightynetworks.com",
    pros: [
      "Strong community + course combination",
      "Native mobile apps for members",
      "Live streaming and events",
      "AI matching for community connections",
    ],
    cons: [
      "Transaction fees on lower plans",
      "Not as polished as Kajabi for course delivery",
      "Expensive for larger communities",
    ],
    useCases: ["Creator communities", "Cohort-based courses", "Membership clubs", "Online schools with community"],
  },
  {
    slug: "circle",
    name: "Circle",
    tagline: "The community platform for creators and brands",
    description:
      "Circle is the leading community platform for creators, coaches, and brands who want to run a paid community alongside courses and live events. It offers spaces for discussion, courses, events, and live streams. Beloved for its clean UX and depth of community features, it's become the default for creator communities.",
    category: "cohort-learning",
    tags: ["community", "courses", "live events", "membership", "creator", "spaces", "live streams"],
    url: "https://circle.so",
    affiliateUrl: "https://circle.so?ref=finderslist",
    pricing: "paid",
    featured: true,
    logo: "https://www.google.com/s2/favicons?domain=circle.so&sz=128",
    domain: "circle.so",
    pros: [
      "Best-in-class community UX",
      "Strong course and event tools",
      "White-label options",
      "Excellent mobile app",
    ],
    cons: [
      "Transaction fees on starter plan",
      "Email marketing requires integration",
      "Expensive at higher tiers",
    ],
    useCases: ["Creator membership communities", "Cohort-based courses", "Brand communities", "Paid newsletters + community"],
  },
  {
    slug: "maven",
    name: "Maven",
    tagline: "The platform for cohort-based courses",
    description:
      "Maven is the leading platform for live, cohort-based courses — where students progress through a curriculum together over weeks, with live sessions and community interaction. Founded by the creators of cohort-based learning, it attracts top creators and educators building premium learning experiences.",
    category: "cohort-learning",
    tags: ["cohort-based", "live courses", "community", "interactive learning", "premium", "creator economy"],
    url: "https://maven.com",
    pricing: "paid",
    featured: false,
    logo: "https://www.google.com/s2/favicons?domain=maven.com&sz=128",
    domain: "maven.com",
    pros: [
      "Best platform for cohort-based courses",
      "Live session tooling built in",
      "Revenue sharing model (no monthly fee)",
      "Strong creator network",
    ],
    cons: [
      "Maven takes a revenue cut",
      "Not suited for self-paced courses",
      "Less control over community branding",
    ],
    useCases: ["Live cohort courses", "Workshop series", "Premium educational programs"],
  },
  {
    slug: "360learning",
    name: "360Learning",
    tagline: "Collaborative learning for teams and enterprises",
    description:
      "360Learning is a collaborative learning platform where subject matter experts can easily create courses from existing knowledge and employees learn from each other. Its unique collaborative approach lets teams build training faster than traditional L&D while increasing engagement through peer interaction.",
    category: "employee-training",
    tags: ["collaborative learning", "L&D", "employee training", "internal experts", "upskilling", "enterprise"],
    url: "https://360learning.com",
    pricing: "paid",
    featured: false,
    logo: "https://www.google.com/s2/favicons?domain=360learning.com&sz=128",
    domain: "360learning.com",
    pros: [
      "Unique collaborative creation model",
      "Fast course creation from internal experts",
      "High engagement through peer learning",
      "Good analytics",
    ],
    cons: [
      "Best suited for collaborative culture teams",
      "Less structured for compliance training",
      "Pricing not transparent",
    ],
    useCases: ["Internal expert-led training", "Fast-scaling companies", "Team skill sharing"],
  },
    {
    slug: "lessonly",
    name: "Seismic Learning (formerly Lessonly)",
    tagline: "Work better training software for teams",
    description: "Lessonly (now part of Seismic) is a training and enablement platform designed for customer-facing teams — sales, support, and customer success. It offers simple lesson creation, practice scenarios, and coaching tools. Widely used by sales and support organizations for onboarding and skills development.",
    category: "employee-training",
    tags: ["sales training","support training","onboarding","coaching","Seismic","enablement"],
    url: "https://seismic.com/lessonly",
    pricing: "paid",
    featured: false,
    logo: "https://www.google.com/s2/favicons?domain=seismic.com&sz=128",
    domain: "seismic.com",
    pros: ["Purpose-built for customer-facing teams","Practice scenarios and role-play","Easy lesson creation","Good manager coaching tools"],
    cons: ["Expensive","Less suited for technical or compliance training","Best value only with full Seismic suite"],
    useCases: ["Sales team onboarding","Support agent training","Customer success enablement"],
    status: "rebranded",
    lastReviewed: "2026-06-16",
  },
  {
    slug: "absorb-lms",
    name: "Absorb LMS",
    tagline: "A powerful, flexible LMS for modern enterprises",
    description:
      "Absorb LMS is a cloud-based enterprise learning management system designed for corporate training, compliance, and customer education. It features an intuitive admin interface, built-in course library, e-commerce, and AI-powered learning recommendations. Popular with mid-enterprise companies across industries.",
    category: "employee-training",
    tags: ["enterprise LMS", "compliance", "corporate training", "e-commerce", "AI recommendations", "cloud"],
    url: "https://absorblms.com",
    pricing: "paid",
    featured: false,
    logo: "https://www.google.com/s2/favicons?domain=absorblms.com&sz=128",
    domain: "absorblms.com",
    pros: [
      "Strong compliance training features",
      "Built-in course library",
      "Good e-commerce for paid training",
      "AI recommendations",
    ],
    cons: [
      "Expensive enterprise pricing",
      "Implementation can be slow",
      "Support quality varies",
    ],
    useCases: ["Corporate compliance training", "Customer education programs", "Partner training portals"],
  },
  {
    slug: "talent-lms",
    name: "TalentLMS",
    tagline: "The LMS your employees will love",
    description:
      "TalentLMS is a cloud-based LMS built for ease of use, offering companies a fast way to deploy employee training, compliance courses, and onboarding programs. It has a clean interface, gamification, and mobile apps. More affordable than enterprise LMS options, it's popular with SMBs and mid-size companies.",
    category: "employee-training",
    tags: ["LMS", "employee training", "onboarding", "gamification", "SMB", "affordable", "cloud"],
    url: "https://talentlms.com",
    affiliateUrl: "https://talentlms.com?ref=finderslist",
    pricing: "freemium",
    featured: false,
    logo: "https://www.google.com/s2/favicons?domain=talentlms.com&sz=128",
    domain: "talentlms.com",
    pros: [
      "Fast to set up and use",
      "Affordable for SMBs",
      "Built-in gamification",
      "Free plan available",
    ],
    cons: [
      "Less powerful than enterprise LMS",
      "Limited advanced reporting",
      "Customization is restricted",
    ],
    useCases: ["SMB employee training", "Quick compliance programs", "Remote team onboarding"],
  },
    {
    slug: "edapp",
    name: "SC Training (formerly EdApp)",
    tagline: "The free microlearning platform for frontline teams",
    description: "EdApp was a mobile-first microlearning platform for frontline and deskless workers. Acquired by SafetyCulture and rebranded as SC Training in 2024, the platform was retired on March 31, 2026, with customers directed to migrate their content, user data, and completion records to other tools. Its authoring suite, spaced-repetition algorithms, and gamification once made it popular across retail, hospitality, and manufacturing.",
    category: "microlearning",
    tags: ["microlearning","mobile-first","frontline workers","gamification","spaced repetition","free"],
    url: "https://training.safetyculture.com",
    pricing: "freemium",
    featured: true,
    logo: "https://www.google.com/s2/favicons?domain=edapp.com&sz=128",
    domain: "training.safetyculture.com",
    pros: ["Free for unlimited users","Mobile-first, ideal for frontline workers","Beautiful interactive lessons","Spaced repetition for retention"],
    cons: ["Less suitable for complex, long-form training","Limited reporting on free plan","Some advanced features require paid plan"],
    useCases: ["Retail staff training","Restaurant and hospitality","Manufacturing safety training","Field teams"],
    status: "shutdown",
    lastReviewed: "2026-06-16",
  },
  {
    slug: "grovo",
    name: "Grovo",
    tagline: "Microlearning for modern teams (now part of Cornerstone)",
    description:
      "Grovo pioneered microlearning for corporate teams with short, focused lessons that fit into the flow of work. Now integrated into Cornerstone OnDemand, its microlearning approach is used by enterprise teams for compliance, soft skills, and management training.",
    category: "microlearning",
    tags: ["microlearning", "compliance", "soft skills", "corporate", "Cornerstone", "management training"],
    url: "https://cornerstone.com",
    pricing: "paid",
    featured: false,
    logo: "https://www.google.com/s2/favicons?domain=cornerstone.com&sz=128",
    domain: "cornerstone.com",
    pros: [
      "High-quality pre-built microlearning content",
      "Part of Cornerstone's larger platform",
      "Good for compliance and soft skills",
    ],
    cons: [
      "Only available through Cornerstone",
      "Expensive",
      "Less flexibility for custom content",
    ],
    useCases: ["Enterprise soft skills training", "Compliance microlearning", "Management development"],
  },
    {
    slug: "articulate-360",
    name: "Articulate 360",
    tagline: "The industry standard for e-learning authoring",
    description: "Articulate 360 is the most widely used e-learning authoring suite in corporate L&D, featuring Storyline 360 for interactive course creation and Rise 360 for responsive, beautiful courses that work on any device. Used by instructional designers at companies worldwide to create SCORM-compliant training.",
    category: "employee-training",
    tags: ["authoring tool","SCORM","Storyline","Rise 360","instructional design","interactive","L&D"],
    url: "https://articulate.com",
    affiliateUrl: "https://articulate.com?ref=finderslist",
    pricing: "paid",
    featured: true,
    logo: "https://www.google.com/s2/favicons?domain=articulate.com&sz=128",
    domain: "articulate.com",
    pros: ["Industry standard — every ID knows Storyline","Rise 360 for fast, beautiful responsive courses","SCORM and xAPI export","Huge community and template library"],
    cons: ["$1,449+/year subscription","Storyline has a steep learning curve","Windows-only for Storyline (Rise is web-based)"],
    useCases: ["Corporate e-learning development","Compliance courses","Interactive simulations","L&D teams"],
    startingPrice: "$1,449/yr",
    priceCurrency: "USD",
    lastReviewed: "2026-06-16",
  },
  {
    slug: "skillshare",
    name: "Skillshare",
    tagline: "Explore your creativity with thousands of classes",
    description:
      "Skillshare is a subscription-based online learning community with over 35,000 classes focused on creative and business skills. Unlike course-selling platforms, instructors earn royalties based on minutes watched. Popular for design, illustration, photography, marketing, and entrepreneurship content.",
    category: "course-creation",
    tags: ["creative skills", "subscription", "royalties", "design", "photography", "business", "illustration"],
    url: "https://skillshare.com",
    affiliateUrl: "https://skillshare.com?ref=finderslist",
    pricing: "freemium",
    featured: false,
    logo: "https://www.google.com/s2/favicons?domain=skillshare.com&sz=128",
    domain: "skillshare.com",
    pros: [
      "Large built-in audience of learners",
      "No selling or marketing required",
      "Good for creative skill content",
      "Passive royalty income potential",
    ],
    cons: [
      "No direct student relationship",
      "Royalties can be low",
      "Limited pricing control",
    ],
    useCases: ["Creative skill instructors", "Passive income via content", "Design and art educators"],
  },
  {
    slug: "udemy",
    name: "Udemy",
    tagline: "Teach the world online — reach 60M+ students",
    description:
      "Udemy is the world's largest online learning marketplace with 60+ million students and 200,000+ courses. Instructors create and publish courses to Udemy's massive built-in audience. Revenue sharing applies (instructors keep 37-97% depending on the channel). Best for technical, business, and certification prep content.",
    category: "course-creation",
    tags: ["marketplace", "large audience", "technical courses", "certifications", "business skills", "passive income"],
    url: "https://udemy.com",
    pricing: "freemium",
    featured: false,
    logo: "https://www.google.com/s2/favicons?domain=udemy.com&sz=128",
    domain: "udemy.com",
    pros: [
      "Access to 60M+ students",
      "No marketing needed",
      "Good for tech and certification content",
      "Free to publish",
    ],
    cons: [
      "Udemy controls discounting and pricing",
      "Crowded and competitive marketplace",
      "Revenue share reduces earnings",
    ],
    useCases: ["Technical skill instructors", "Certification prep courses", "Business skill trainers"],
  },
  {
    slug: "unscript",
    name: "Unscript",
    tagline: "Practice speaking English on iPhone with less and less of a script",
    description: "Unscript is an iPhone and iPad app for English speaking practice built on a fading-script method. Each lesson runs four rounds, moving from the full script to keywords, then first letters, then no script at all. Speech practice runs on-device with recordings and spaced review, and the app needs no account and shows no ads.",
    category: "microlearning",
    tags: ["english speaking","language learning","ios app","spaced repetition","speaking practice"],
    url: "https://hintlib.com",
    pricing: "freemium",
    featured: false,
    logo: "🗨️",
    domain: "hintlib.com",
    pros: [
          "Fading-script method builds toward unscripted speaking",
          "On-device speech practice with no account required",
          "No ads and a sizeable set of free lessons",
          "Spaced review brings back earlier material"
    ],
    cons: [
          "iPhone and iPad only",
          "Full lesson library requires paid access",
          "Covers English speaking only, not grammar or writing"
    ],
    useCases: [
          "English learner rehearsing everyday situations out loud",
          "Professional preparing for meetings held in English",
          "Self-study learner wanting short daily speaking drills"
    ],
  },
  {
    slug: "blynkai-cardify",
    name: "BlynkAI Cardify",
    tagline: "Turn missed homework questions into AI flashcards and practice sets",
    description: "Cardify is an iPhone and iPad study app for middle and high school students that turns photographed mistake questions into concept, weakness and variant flashcards. Students compare their work with step-by-step solutions, review what went wrong and print practice sets. It can also connect to ChatGPT or Claude.",
    category: "microlearning",
    tags: ["flashcards","k12","math","ios","mistake notebook","spaced review"],
    url: "https://blynkai.app/cardify/",
    pricing: "freemium",
    featured: false,
    logo: "🗂️",
    domain: "blynkai.app",
    pros: [
          "Targets each student's actual mistakes",
          "Generates variant questions for extra practice",
          "Printable A4 practice sets",
          "Connects to ChatGPT or Claude"
    ],
    cons: [
          "iPhone and iPad only",
          "Focused mainly on K-12 math",
          "New app with few reviews"
    ],
    useCases: [
          "Students building a mistake notebook for exam prep",
          "Parents helping kids review graded homework",
          "Tutors creating targeted practice from errors"
    ],
  },
  {
    slug: "train-n-back",
    name: "Train N-Back",
    tagline: "Free visual, auditory and dual n-back practice in your browser",
    description: "Train N-Back is a free browser tool for practicing n-back working memory tasks in visual, auditory or dual mode. You choose a level, respond with keys or on-screen buttons, and review your accuracy, with session history kept in your browser. The site is candid that research on whether the practice carries over to other skills is mixed.",
    category: "microlearning",
    tags: ["n-back","working memory","brain training","practice","free tool"],
    url: "https://trainnback.com/",
    pricing: "free",
    featured: false,
    logo: "🧠",
    domain: "trainnback.com",
    pros: [
          "Free with no account required",
          "Visual, auditory and dual modes",
          "Automatic level adjustment",
          "Session history stays in your browser"
    ],
    cons: [
          "Evidence of benefits beyond the task itself is mixed",
          "History is lost if browser data is cleared",
          "Single type of exercise"
    ],
    useCases: [
          "Practicing n-back tasks in short daily sessions",
          "Psychology student trying the task first-hand",
          "Tracking accuracy across difficulty levels"
    ],
  },
  {
    slug: "nursevi",
    name: "Nursevi",
    tagline: "Care-plan builder that helps nursing students explain their reasoning",
    description: "Nursevi helps nursing students and nurses turn case details into an editable care plan. It links cues and priorities to goals, interventions, rationales and evaluation, so each step can be explained and checked. AI suggestions need to be verified against the patient context and approved references, and the site says it does not replace professional judgment.",
    category: "microlearning",
    tags: ["nursing","care plans","nursing students","clinical reasoning","study tool"],
    url: "https://nursevi.soliceapp.ai/",
    pricing: "paid",
    featured: false,
    logo: "🩺",
    domain: "nursevi.soliceapp.ai",
    pros: [
          "Shows the reasoning behind each intervention",
          "Plans stay editable",
          "Prompts users to verify AI suggestions",
          "Free checklist and tools on the site"
    ],
    cons: [
          "Pricing is not shown on the website",
          "The app is for iPhone",
          "Not a substitute for clinical judgment or local policy"
    ],
    useCases: [
          "Nursing student drafting a care-plan assignment",
          "Reviewing how interventions link to goals",
          "Preparing to explain a plan to an instructor"
    ],
  },
  {
    slug: "calculator-campus",
    name: "Calculator Campus",
    tagline: "Free grade, GPA and classroom calculators that show how the answer is worked out",
    description: "Calculator Campus offers free calculators for grades, GPA, percentages, statistics and other classroom sums. Each page explains the method and gives worked examples, so students can check the result. Teachers can also use the quiz calculator as a quick grading chart, although letter grades still depend on their own class policy.",
    category: "microlearning",
    tags: ["gpa calculator","grade calculator","statistics","teachers","students","free tool"],
    url: "https://www.calculatorcampus.com/",
    pricing: "free",
    featured: false,
    logo: "🧮",
    domain: "calculatorcampus.com",
    pros: [
          "Free to use",
          "Shows methods and worked examples",
          "Grading chart for teachers",
          "States what each calculator cannot account for"
    ],
    cons: [
          "Does not know your school's grading policy",
          "Uses AI in drafting its pages, with human editing",
          "Does not track grades over time"
    ],
    useCases: [
          "Student working out the final exam score they need",
          "Teacher grading a short quiz",
          "Checking a statistics homework answer"
    ],
  },
  {
    slug: "flow-for-teachers",
    name: "Flow for Teachers",
    tagline: "Free planner for lessons, classes and homework, with a student hub",
    description: "Flow for Teachers brings lesson plans, classes and the teaching week into one planner. Teachers can share lessons and homework with students through a Student Hub, and use a FlowBoard in class. It is free, with ads on teacher pages after the first 60 days unless you pay to remove them, and its listing says it does not use AI.",
    category: "lms",
    tags: ["lesson planning","teacher planner","homework","student communication","free tool"],
    url: "https://flowforteachers.com/en",
    pricing: "freemium",
    featured: false,
    logo: "🍎",
    domain: "flowforteachers.com",
    pros: [
          "Core planner is free",
          "Shares homework and messages with students",
          "First 60 days have no ads",
          "Made for individual teachers"
    ],
    cons: [
          "Ads appear on teacher pages after 60 days unless you pay",
          "No parent accounts yet",
          "New product without independent reviews"
    ],
    useCases: [
          "Teacher planning a week across several classes",
          "Sharing homework in one place",
          "Moving from a paper planner"
    ],
  },
  {
    slug: "gonit",
    name: "Gonit",
    tagline: "Math practice app that builds from school basics to Olympiad problems",
    description: "Gonit offers math practice for school students, moving from number basics to competition problems. It covers contests such as AMC, MATHCOUNTS, Math Kangaroo and MOEMS, with step-by-step explanations and progress tracking. The app is free to start with paid upgrades, and store listings differ on which grades are covered, so check before you subscribe.",
    category: "microlearning",
    tags: ["math olympiad","math practice","amc","students","competition prep"],
    url: "https://gonit.app/",
    pricing: "freemium",
    featured: false,
    logo: "➗",
    domain: "gonit.app",
    pros: [
          "Covers several well-known contests",
          "Step-by-step explanations",
          "Starts with basic skills",
          "Free to try"
    ],
    cons: [
          "Grade coverage varies between store listings",
          "Premium price is not clear before you install",
          "No substitute for official past papers"
    ],
    useCases: [
          "Student preparing for a first math contest",
          "Parent looking for extra practice at home",
          "Reviewing weak topics between lessons"
    ],
  },
];
