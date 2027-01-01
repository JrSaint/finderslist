export type RealEstateCategory = "crm" | "transaction-management" | "lead-generation" | "property-management" | "investor-tools";

export interface RealEstateTool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: RealEstateCategory;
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

export const REAL_ESTATE_CATEGORIES: Record<RealEstateCategory, { label: string; emoji: string; description: string; gradient: string; guide?: string }> = {
  "crm": { label: "Real Estate CRM", emoji: "📇", description: "CRM platforms built for agents and brokerages to manage leads and clients.", gradient: "from-amber-600/30 to-orange-800/40", guide: "Real estate CRMs are built specifically for agents and brokerages, with lead management, drip campaigns tied to listing milestones, and integration with MLS and lead portals like Zillow. They are essential for agents who want to systematize follow-ups and never lose track of a prospect. Look for CRMs with automatic lead routing, speed-to-lead notifications, and production reporting that tracks leads from source to closing." },
  "transaction-management": { label: "Transaction Management", emoji: "📝", description: "Tools for managing contracts, disclosures, and closing workflows digitally.", gradient: "from-blue-600/30 to-indigo-800/40", guide: "Transaction management platforms digitize the contract-to-close process, handling document storage, e-signatures, deadline tracking, and compliance checklists. They are best for agents and transaction coordinators who need to manage multiple active deals without missing disclosure deadlines or compliance requirements. Prioritize platforms with state-specific form libraries, automated deadline reminders, and integration with your CRM and e-signature provider." },
  "lead-generation": { label: "Lead Generation", emoji: "🎯", description: "Platforms for generating, capturing, and nurturing real estate leads.", gradient: "from-green-600/30 to-emerald-800/40", guide: "Real estate lead generation platforms help agents and teams acquire buyer and seller leads through IDX websites, paid advertising, and social media marketing. They are ideal for agents and teams looking to grow their pipeline beyond referrals and sphere of influence. Look for platforms that track lead-to-close attribution so you can measure which sources actually produce closings, not just leads." },
  "property-management": { label: "Property Management", emoji: "🏘️", description: "Software for managing rental properties, tenants, and maintenance requests.", gradient: "from-purple-600/30 to-violet-800/40", guide: "Property management software helps landlords and property managers handle tenant screening, rent collection, lease management, and maintenance requests across their rental portfolio. They are best for landlords with multiple units and property management companies that need to scale operations efficiently. Prioritize platforms with online rent collection, tenant portals, maintenance tracking, and accounting features that simplify tax reporting." },
  "investor-tools": { label: "Investor & Analysis", emoji: "📊", description: "Tools for real estate investors including deal analysis and portfolio management.", gradient: "from-red-600/30 to-rose-800/40", guide: "Real estate investor tools provide deal analysis calculators, portfolio tracking, and market data to help investors evaluate properties and manage their holdings. They are ideal for buy-and-hold investors, house flippers, and syndicators who need to analyze cap rates, cash flow projections, and ROI across multiple properties. Look for tools with accurate comparable data, scenario modeling, and portfolio-level reporting that aggregates performance across all your investments." },
};

export const REAL_ESTATE_EDITORIAL = {
  title: "How to Choose the Right Real Estate Software in 2026",
  intro: `Real estate software helps agents, brokerages, property managers, and investors streamline the complex workflows of buying, selling, renting, and managing properties. The right technology stack can mean the difference between closing deals and losing them -- in a business where speed-to-lead and relationship management drive revenue, your CRM, transaction management, and lead generation tools are competitive advantages.\n\nThe real estate tech landscape includes CRM platforms for managing client relationships and lead nurturing, transaction management tools for handling contracts and compliance, lead generation platforms for acquiring and converting prospects, property management software for landlords and managers, and investment analysis tools for evaluating deals. Most successful agents and teams use a combination of these tools connected through integrations.\n\nThe real estate industry has been slower than many sectors to adopt modern software, but that is changing rapidly. AI-powered tools now automate lead follow-up, predict which contacts are most likely to transact, and generate property descriptions and marketing materials. Teams that embrace these tools gain a measurable productivity edge over competitors still relying on spreadsheets and manual processes.`,
  buyerGuide: [
    "Lead source integration -- your CRM should automatically ingest leads from Zillow, Realtor.com, Facebook, your website, and open houses into a single pipeline with instant notification and automated follow-up sequences.",
    "Transaction management compliance -- evaluate whether the platform handles state-specific disclosures, e-signatures, document deadlines, and audit trails to keep you compliant and reduce errors during closings.",
    "Mobile experience -- real estate professionals work from the field; the platform must offer a full-featured mobile app for lead follow-up, showing confirmations, document signing, and CRM updates on the go.",
    "Team and brokerage scalability -- solo agents need simple contact management while teams need lead routing, accountability tracking, and production reporting; choose a platform that fits your current size with room to grow.",
    "ROI tracking and attribution -- the best platforms track which lead sources produce closings (not just leads) so you can allocate your marketing budget to channels that actually generate commission revenue.",
  ],
  faq: [
    {
      question: "Do I need a real estate-specific CRM or can I use a general one?",
      answer: "Real estate-specific CRMs are strongly recommended because they include industry workflows like drip campaigns tied to listing milestones, integration with MLS and lead portals (Zillow, Realtor.com), transaction pipeline stages, and commission tracking. General CRMs like HubSpot or Salesforce can work but require significant customization to handle real estate workflows effectively.",
    },
    {
      question: "What is the most important feature in real estate software?",
      answer: "Speed-to-lead automation. Research shows that responding to a new lead within 5 minutes versus 30 minutes increases contact rates by 100x. The most valuable feature is automatic lead routing with instant notification, auto-text/email response, and intelligent follow-up sequences that engage leads before they contact another agent.",
    },
    {
      question: "How much should a real estate agent spend on software?",
      answer: "Most successful agents invest $200-$500 per month in their technology stack, including a CRM ($50-$150), transaction management ($30-$50), lead generation tools ($100-$300), and ancillary subscriptions. Teams and brokerages spend more per agent but benefit from volume pricing. The key metric is ROI -- if your tech stack helps close even one additional deal per year, it more than pays for itself.",
    },
  ],
};

export const REAL_ESTATE_TOOLS: RealEstateTool[] = [
  {
    slug: "follow-up-boss",
    name: "Follow Up Boss",
    tagline: "The #1 real estate CRM for high-performing teams and agents",
    description: "Follow Up Boss is the CRM of choice for top-producing real estate teams. It aggregates leads from 250+ sources (Zillow, Realtor.com, Facebook, your website) into one inbox and routes them to agents automatically. Smart Lists surface the hottest leads based on engagement, and the built-in dialer, texting, and email make it easy to work leads without switching tools. Follow Up Boss is known for the fastest speed-to-lead in the industry — leads are routed and contacted in seconds.",
    category: "crm",
    tags: ["follow up boss", "real estate crm", "lead routing", "speed to lead", "team management", "agents"],
    url: "https://www.followupboss.com",
    affiliateUrl: "https://www.followupboss.com",
    pricing: "paid",
    featured: true,
    logo: "⭐",
    domain: "followupboss.com",
    pros: ["Aggregates leads from 250+ sources into one inbox automatically", "Industry-fastest speed-to-lead with instant routing and response", "Smart Lists surface the most engaged leads for priority follow-up", "Built-in calling, texting, and email — no switching tools", "Excellent reporting on agent performance and lead source ROI"],
    cons: ["Pricing starts at $69/month and scales up quickly for teams", "No built-in transaction management — requires integration", "Learning curve for setting up automation rules and action plans", "Mobile app is functional but not as polished as desktop"],
    useCases: ["High-volume real estate teams managing hundreds of leads monthly", "Agents wanting to optimize speed-to-lead across multiple lead sources", "Brokerages needing visibility into agent performance and lead ROI"],
  },
  {
    slug: "kvcore",
    name: "kvCORE",
    tagline: "All-in-one real estate platform with IDX website, CRM, and marketing",
    description: "kvCORE (by Inside Real Estate) is a comprehensive real estate technology platform combining IDX websites, CRM, lead generation, marketing automation, and transaction management. It serves over 300,000 agents across major brokerages. The platform includes AI-powered lead scoring, behavioral automation, and a smart CRM that prioritizes your most engaged contacts. kvCORE's breadth makes it a one-stop solution for brokerages wanting a unified tech stack.",
    category: "crm",
    tags: ["kvcore", "real estate platform", "idx website", "lead generation", "brokerage", "all-in-one"],
    url: "https://insiderealestate.com/kvcore/",
    pricing: "paid",
    featured: true,
    logo: "🏠",
    domain: "insiderealestate.com",
    pros: ["All-in-one platform: IDX website, CRM, marketing, and transactions", "AI-powered lead scoring prioritizes highest-potential contacts", "Serves 300,000+ agents — proven at scale", "Behavioral automation triggers follow-up based on lead activity", "Built-in listing marketing with automated social media posts"],
    cons: ["Complex platform with steep learning curve", "Pricing requires contacting sales — not transparent", "Being all-in-one means some features aren't as deep as specialists", "Customer support can be slow during peak times"],
    useCases: ["Brokerages wanting a single platform for their entire tech stack", "Teams needing IDX websites with integrated lead capture and CRM", "Agents wanting AI-powered lead prioritization and automated follow-up"],
  },
  {
    slug: "dotloop",
    name: "Dotloop",
    tagline: "Real estate transaction management with e-signatures and compliance",
    description: "Dotloop (owned by Zillow Group) is the leading transaction management platform in real estate. It handles the entire transaction workflow: document creation, e-signatures, compliance review, and audit trail. Dotloop's editor lets agents fill out, edit, and sign contracts from any device. Used by 9,000+ brokerages and 200+ MLS organizations, it's deeply embedded in the real estate industry's transaction workflow.",
    category: "transaction-management",
    tags: ["dotloop", "transaction management", "e-signatures", "compliance", "zillow", "contracts"],
    url: "https://www.dotloop.com",
    pricing: "freemium",
    featured: true,
    logo: "🔄",
    domain: "dotloop.com",
    pros: ["Industry standard used by 9,000+ brokerages and 200+ MLS orgs", "Complete transaction workflow from contract to closing", "E-signatures, document editing, and compliance in one platform", "Mobile-friendly — agents can manage transactions from their phone", "Free plan available for individual agents"],
    cons: ["Owned by Zillow — some agents prefer platform-independent tools", "Document editor can be clunky for complex form editing", "Storage limits on lower-tier plans", "Integration options are more limited than DocuSign"],
    useCases: ["Real estate agents managing contracts and e-signatures digitally", "Brokerages needing compliance review and audit trails for transactions", "Teams wanting a shared transaction workspace with clients and agents"],
  },
  {
    slug: "zillow-premier-agent",
    name: "Zillow Premier Agent",
    tagline: "The largest real estate lead generation platform in the US",
    description: "Zillow Premier Agent connects agents with home buyers and sellers through Zillow's massive traffic (over 200 million monthly visitors). Agents pay for advertising placement on Zillow, Trulia, and StreetEasy to receive exclusive or shared leads in their target zip codes. It's the most expensive but highest-volume lead source in real estate. The platform includes a basic CRM, lead management, and performance tracking.",
    category: "lead-generation",
    tags: ["zillow", "premier agent", "lead generation", "buyer leads", "advertising", "real estate leads"],
    url: "https://www.zillow.com/premier-agent/",
    pricing: "paid",
    featured: true,
    logo: "🏡",
    domain: "zillow.com",
    pros: ["Access to 200M+ monthly visitors — largest real estate audience", "High-intent leads from buyers actively searching properties", "Targeting by zip code for hyperlocal lead generation", "Includes basic CRM and lead management tools", "Brand exposure on Zillow, Trulia, and StreetEasy listings"],
    cons: ["Very expensive — costs can run $1,000+/month in competitive markets", "Leads are often shared with other agents unless you buy exclusivity", "Lead quality varies significantly by market and price point", "ROI can be unpredictable and requires consistent follow-up"],
    useCases: ["Agents wanting high-volume buyer leads in specific zip codes", "Teams with strong follow-up systems to convert Zillow leads", "New agents needing to quickly build a pipeline in a new market"],
  },
  {
    slug: "appfolio",
    name: "AppFolio",
    tagline: "Modern property management software for residential and commercial portfolios",
    description: "AppFolio is one of the two leading property management platforms (alongside Buildium). It handles everything property managers need: tenant screening, online rent collection, maintenance requests, accounting, and owner reporting. AppFolio's AI-powered features include smart maintenance coordination, automated communications, and intelligent screening. It serves property managers with 50-10,000+ units.",
    category: "property-management",
    tags: ["appfolio", "property management", "rent collection", "tenant screening", "maintenance", "accounting"],
    url: "https://www.appfolio.com",
    pricing: "paid",
    featured: true,
    logo: "🏢",
    domain: "appfolio.com",
    pros: ["Comprehensive platform covering the full property management workflow", "AI-powered features for maintenance coordination and screening", "Online rent collection with tenant portal", "Strong accounting with owner statements and reporting", "Modern, intuitive interface that tenants and owners actually use"],
    cons: ["Minimum unit requirements — not ideal for very small portfolios", "Pricing per unit adds up for larger portfolios", "Implementation and onboarding takes several weeks", "Some advanced features require add-on fees"],
    useCases: ["Property managers with 50-5,000+ residential units", "Commercial property management needing CAM reconciliation", "Management companies wanting to modernize with AI-powered tools"],
  },
  { slug: "skyslope", name: "SkySlope", tagline: "Real estate transaction management and digital audit platform", description: "SkySlope provides transaction management, digital signatures, and audit compliance for real estate brokerages. Its DigiSign feature handles e-signatures, and the compliance dashboard gives brokers visibility into every transaction's status and missing documents.", category: "transaction-management", tags: ["skyslope", "transaction management", "e-signatures", "compliance", "audit", "brokerage"], url: "https://skyslope.com", pricing: "paid", featured: false, logo: "📋", domain: "skyslope.com", pros: ["Strong compliance and audit trail capabilities for broker oversight", "DigiSign e-signature feature eliminates need for third-party signing tools", "Compliance dashboard provides real-time transaction status visibility", "Popular with large brokerages for standardized transaction workflows"], cons: ["Limited CRM and lead management features compared to all-in-one platforms", "Interface can feel dated compared to modern transaction management tools", "Pricing requires contacting sales with no transparent published rates", "Integration options are more limited than Dotloop or DocuSign"], useCases: ["Brokerage compliance officer monitoring all open transactions in real time", "Agent managing contracts and disclosures with built-in e-signatures", "Broker running audit reviews on completed transactions for quality control"] },
  { slug: "buildium", name: "Buildium", tagline: "Property management software for residential managers and community associations", description: "Buildium serves residential property managers and community associations with tenant management, online rent collection, accounting, maintenance tracking, and a tenant portal. It handles 1M+ properties and is particularly popular with small to mid-sized management companies.", category: "property-management", tags: ["buildium", "property management", "residential", "hoa", "rent collection", "tenant portal"], url: "https://www.buildium.com", pricing: "paid", featured: false, logo: "🏠", domain: "buildium.com", pros: ["Manages over 1 million properties with proven scalability", "Strong tenant portal for online rent payments and maintenance requests", "HOA and community association management features included", "Affordable pricing tiers for small to mid-sized property managers"], cons: ["Less feature-rich than AppFolio for larger or commercial portfolios", "Reporting capabilities can feel limited for advanced analytics needs", "Mobile app experience is less polished than competitors", "Onboarding requires time investment to configure properly"], useCases: ["Small property manager handling 50-500 residential units with online rent collection", "HOA management company tracking dues, violations, and community communications", "Landlord wanting a tenant portal for maintenance requests and payment tracking"] },
  { slug: "realgeeks", name: "Real Geeks", tagline: "Real estate websites and CRM designed for lead generation and conversion", description: "Real Geeks provides IDX real estate websites with integrated CRM and Facebook advertising tools. The platform focuses on lead generation through high-converting websites, PPC management, and automated nurture campaigns. Known for strong ROI on advertising spend.", category: "lead-generation", tags: ["real geeks", "idx website", "lead generation", "facebook ads", "ppc", "conversion"], url: "https://www.realgeeks.com", pricing: "paid", featured: false, logo: "🤓", domain: "realgeeks.com", pros: ["High-converting IDX websites designed specifically for lead capture", "Integrated Facebook advertising tools for targeted lead generation", "Automated nurture campaigns keep leads engaged over time", "Strong ROI on advertising spend compared to many competitors"], cons: ["CRM features are less advanced than dedicated real estate CRMs", "Website design customization is more limited than custom-built sites", "Requires ongoing ad spend budget to maximize the platform's value", "Support response times can be slow during peak periods"], useCases: ["Agent investing in PPC and Facebook ads wanting integrated lead capture and CRM", "Team wanting high-converting IDX websites that turn visitors into registered leads", "Solo agent building a lead generation pipeline with automated follow-up nurturing"] },
  { slug: "rent-manager", name: "Rent Manager", tagline: "Flexible property management software for diverse real estate portfolios", description: "Rent Manager is a highly customizable property management platform handling residential, commercial, and mixed portfolios. It offers accounting, maintenance, tenant screening, and a built-in API for custom integrations. Popular with larger management companies needing flexibility.", category: "property-management", tags: ["rent manager", "property management", "commercial", "customizable", "accounting", "api"], url: "https://www.rentmanager.com", pricing: "paid", featured: false, logo: "🔧", domain: "rentmanager.com", pros: ["Highly customizable platform for diverse and mixed-use property portfolios", "Built-in API enables custom integrations with third-party systems", "Handles residential, commercial, and association management in one system", "Strong accounting features for complex property financial management"], cons: ["Steeper learning curve due to extensive customization options", "Implementation and onboarding takes longer than simpler alternatives", "Interface can feel dated compared to modern cloud-native competitors", "Pricing is higher than entry-level property management tools"], useCases: ["Large management company handling mixed residential and commercial portfolios", "Property manager needing API integrations with custom accounting or maintenance systems", "Company managing diverse property types requiring highly customizable workflows"] },
  { slug: "boomtown", name: "BoomTown", tagline: "Real estate lead generation and CRM platform for teams", description: "BoomTown combines IDX websites, PPC advertising management, and CRM for real estate teams. The platform's Success Assurance program provides lead concierge services to qualify and nurture leads before passing them to agents. Known for high-quality lead generation.", category: "lead-generation", tags: ["boomtown", "lead generation", "ppc management", "concierge", "real estate teams", "idx"], url: "https://boomtownroi.com", pricing: "paid", featured: false, logo: "💥", domain: "boomtownroi.com", pros: ["Success Assurance concierge service qualifies leads before passing to agents", "Strong PPC advertising management with proven lead generation results", "IDX websites optimized for lead capture and registration", "Known for delivering high-quality leads with strong conversion potential"], cons: ["Premium pricing makes it one of the more expensive lead generation platforms", "Leads generated through the platform may overlap with other agent's territories", "CRM features are solid but less customizable than standalone CRM tools", "Requires commitment to the full BoomTown ecosystem for maximum value"], useCases: ["Real estate team investing in PPC wanting a managed lead concierge service", "Brokerage seeking high-quality pre-qualified leads for their agents", "Top-producing agent wanting to scale lead generation with professional ad management"] },
  { slug: "dealcheck", name: "DealCheck", tagline: "Real estate investment analysis for rental, flip, and BRRRR deals", description: "DealCheck lets real estate investors analyze rental properties, fix-and-flips, BRRRR deals, and multifamily investments. It calculates cash flow, ROI, cap rate, and other metrics with detailed financial projections. Import property data from MLS listings and generate professional reports for partners and lenders.", category: "investor-tools", tags: ["dealcheck", "investment analysis", "rental property", "fix and flip", "brrrr", "cash flow"], url: "https://dealcheck.io", pricing: "freemium", featured: false, logo: "📊", domain: "dealcheck.io", pros: ["Detailed financial analysis for rental, flip, BRRRR, and multifamily deals", "Import property data directly from MLS listings to save time on data entry", "Professional report generation for presenting deals to partners and lenders", "Free tier provides access to basic deal analysis functionality"], cons: ["Advanced features and unlimited analyses require a paid subscription", "Market data accuracy depends on the source and may need manual verification", "Primarily an analysis tool with no CRM or transaction management features", "Learning curve for understanding all financial metrics and projections"], useCases: ["Investor analyzing potential rental property cash flow and ROI before making an offer", "Wholesaler generating professional deal reports to present to cash buyers", "BRRRR investor modeling the full buy-rehab-rent-refinance-repeat cycle"] },
  { slug: "stessa", name: "Stessa", tagline: "Free rental property financial management and tracking for investors", description: "Stessa (part of Roofstock) provides free financial management tools for rental property investors. It automatically tracks income, expenses, and performance metrics across your portfolio. Bank account linking, receipt capture, and tax-ready reports simplify rental property accounting.", category: "investor-tools", tags: ["stessa", "rental tracking", "portfolio management", "free", "roofstock", "tax reporting"], url: "https://www.stessa.com", pricing: "free", featured: false, logo: "📈", domain: "stessa.com", pros: ["Completely free for rental property financial tracking and reporting", "Automatic bank account linking imports income and expenses automatically", "Tax-ready reports simplify year-end rental property tax preparation", "Portfolio dashboard shows performance metrics across all properties"], cons: ["Limited to financial tracking without property management features like maintenance", "Part of the Roofstock ecosystem which may push toward their marketplace", "Reporting customization is limited compared to dedicated accounting software", "Free model means the platform may push premium services over time"], useCases: ["Small landlord tracking income and expenses across 2-10 rental properties for free", "Investor generating Schedule E tax reports for annual tax preparation", "Portfolio owner monitoring performance metrics across multiple rental units"] },
  { slug: "wise-agent", name: "Wise Agent", tagline: "Affordable all-in-one real estate CRM for agents and small teams", description: "Wise Agent is an affordable real estate CRM ($49/mo flat) with contact management, transaction tracking, email marketing, and landing pages. Known for excellent customer support and fair pricing, it's a favorite among solo agents and small teams.", category: "crm", tags: ["wise agent", "affordable crm", "real estate", "email marketing", "transaction tracking", "solo agent"], url: "https://wiseagent.com", pricing: "paid", featured: false, logo: "🦉", domain: "wiseagent.com", pros: ["Flat $49/month pricing covers all features with no per-user charges", "Excellent and responsive customer support consistently praised by users", "Includes contact management, transactions, email marketing, and landing pages", "Affordable for solo agents and small teams without enterprise budgets"], cons: ["Interface feels dated compared to modern real estate platforms", "Integration options are more limited than larger CRM platforms", "Advanced features like AI lead scoring are not available", "Marketing automation is less sophisticated than premium competitors"], useCases: ["Solo agent wanting an affordable all-in-one CRM with transaction tracking", "Small team needing email marketing and landing pages without a large budget", "Agent switching from spreadsheets who wants a simple CRM with great support"] },
  { slug: "reipro", name: "REIPro", tagline: "All-in-one real estate investment software for finding and analyzing deals", description: "REIPro helps real estate investors find motivated sellers, analyze deals, generate marketing campaigns, and manage leads. It includes comps analysis, direct mail marketing, and deal calculators. Designed for active investors and wholesalers.", category: "investor-tools", tags: ["reipro", "motivated sellers", "wholesaling", "deal analysis", "direct mail", "investor crm"], url: "https://reipro.io", pricing: "paid", featured: false, logo: "🏗️", domain: "reipro.io", pros: ["All-in-one investor tool covering lead finding, analysis, and marketing", "Built-in direct mail marketing to reach motivated sellers", "Comps analysis helps investors evaluate property values quickly", "Deal calculators for multiple investment strategies including wholesaling"], cons: ["Interface and user experience are less polished than modern SaaS tools", "Data accuracy for property information varies by market", "Learning curve for newer investors to understand all available features", "Pricing can add up when using direct mail and skip tracing features"], useCases: ["Real estate wholesaler finding and marketing to motivated sellers", "Investor running comps analysis and deal calculations on potential acquisitions", "Active investor managing a pipeline of leads from direct mail campaigns"] },
  { slug: "propertyware", name: "Propertyware", tagline: "Property management software for single-family rental portfolios", description: "Propertyware specializes in single-family rental management — a niche underserved by platforms focused on multifamily. It handles accounting, maintenance, online payments, owner portals, and marketing. Owned by RealPage, it integrates with the broader RealPage ecosystem.", category: "property-management", tags: ["propertyware", "single family", "rental management", "realpage", "owner portal", "accounting"], url: "https://www.propertyware.com", pricing: "paid", featured: false, logo: "🏡", domain: "propertyware.com", pros: ["Specialized in single-family rental management — a niche most competitors underserve", "Strong accounting and owner portal for investor communication", "Part of the RealPage ecosystem with access to broader property tech integrations", "Marketing tools help reduce vacancy through listing syndication"], cons: ["Less suited for multifamily or commercial property management", "Interface can feel complex with a steeper learning curve than simpler tools", "Pricing per unit can be expensive for smaller single-family portfolios", "RealPage ownership means potential for price increases and platform changes"], useCases: ["Single-family rental investor managing a scattered portfolio across multiple markets", "Property management company specializing in single-family home rentals", "Owner wanting a robust owner portal to share statements and performance data"] },
  {
    slug: "rentals369",
    name: "Rentals369",
    tagline: "All-in-one property management software for independent landlords and small teams.",
    description: "Rentals369 is a cloud-based rental property management platform designed for independent landlords and small property management teams who need a single organized workspace. It covers the full landlord workflow including property and unit records, tenant and lease management, rent tracking, maintenance requests, notices, documents, and vendor coordination. Optional add-ons for QuickBooks sync and email integration make it a flexible choice for operators who want to scale without switching tools.",
    category: "property-management",
    tags: ["property-management","landlord-software","rent-tracking","lease-management","maintenance-requests"],
    url: "https://www.rentals369.com/?utm_source=finderslist&utm_medium=directory&utm_campaign=directory_launch_2026_07&utm_content=submit-form",
    pricing: "paid",
    featured: false,
    logo: "🏠",
    domain: "rentals369.com",
    pros: [
          "Covers end-to-end landlord workflows in one connected workspace",
          "Role-based access control suits small teams with multiple users",
          "Optional QuickBooks and email sync add-ons extend functionality without bloat",
          "Handles maintenance requests, vendor workflows, and notices alongside financials"
    ],
    cons: [
          "Paid-only pricing may be a barrier for landlords with just one or two units",
          "Add-on model means QuickBooks and email sync cost extra beyond the base plan",
          "Newer product with less market presence than established competitors like Buildium or AppFolio"
    ],
    useCases: [
          "Independent landlords tracking rent payments and lease expirations across multiple units",
          "Small property management teams coordinating maintenance requests and vendor work orders",
          "Landlords who need organized document storage and tenant communication records in one place"
    ],
  },
  {
    slug: "fivura",
    name: "Fivura",
    tagline: "Cloud property management software for estate and letting agencies",
    description: "Fivura is a cloud workspace for estate and letting agencies in the UK and Gulf, combining property and contact boards, email and WhatsApp conversations, viewings, offers, tenancies, rent invoicing and landlord statements. Maintenance tracking, document storage and built-in e-signatures sit alongside a branded client portal and an AI assistant that integrates with the agency website. Multi-branch, multi-currency and role-based access make it suited to growing agencies.",
    category: "property-management",
    tags: ["letting agents","estate agents","tenancy management","landlord statements","uk"],
    url: "https://fivura.com/",
    pricing: "paid",
    featured: false,
    logo: "🏘️",
    domain: "fivura.com",
    pros: [
          "Sales, lettings and property management in one workspace",
          "WhatsApp and email conversations tied to properties and contacts",
          "Built-in e-signatures and branded client portal",
          "Free setup and onboarding"
    ],
    cons: [
          "Per-user pricing adds up for larger teams",
          "Focused on UK and Gulf markets",
          "Few independent user reviews so far"
    ],
    useCases: [
          "Running a letting agency's tenancies, rent and landlord statements",
          "Managing viewings and offers for an estate agency",
          "Coordinating multi-branch agencies across currencies"
    ],
  },
  {
    slug: "my-property-pages",
    name: "My Property Pages",
    tagline: "Single-property websites and WhatsApp lead capture for real estate agents",
    description: "My Property Pages lets agents spin up a mobile-friendly page for each listing, with photos, details, brochures, video and an enquiry form, plus an agent profile that ties listings together. Pages are built to be shared in social ads, WhatsApp and bio links, and enquiries land in a leads inbox with push notifications and one-tap contact actions. The free plan covers two property pages, while paid tiers add follow-up tools, team access, CRM features and custom domains.",
    category: "lead-generation",
    tags: ["single property websites","lead capture","whatsapp","listing pages","agents"],
    url: "https://mypropertypages.com/",
    pricing: "freemium",
    featured: false,
    logo: "🏡",
    domain: "mypropertypages.com",
    pros: [
          "Free plan includes two property pages and an agent profile",
          "Pages built for sharing on WhatsApp and social ads",
          "Leads inbox with push notifications",
          "Agency plan supports custom domains and owner reports"
    ],
    cons: [
          "Not a full CRM or IDX website",
          "Limited independent reviews",
          "Free tier caps the number of listings"
    ],
    useCases: [
          "Promoting individual listings through social and WhatsApp",
          "Capturing buyer enquiries for each property",
          "Giving solo agents a simple listings showcase"
    ],
  },
  {
    slug: "adestate-home-decision-engine",
    name: "AdEstate Home Decision Engine",
    tagline: "Free calculator for comparing the full cost of buying, renting or investing",
    description: "AdEstate's Home Decision Engine connects several property calculations, so affordability, mortgage payments, ownership costs and rental returns use the same assumptions. It covers the US and Canada and includes tests for higher rates, lower income and falling prices. It is free without an account, but the results are planning estimates and not a lender's quote.",
    category: "investor-tools",
    tags: ["mortgage calculator","affordability","rent vs buy","rental returns","canada"],
    url: "https://adestate.com/real-estate-calculators/home-decision-engine/",
    pricing: "free",
    featured: false,
    logo: "🏡",
    domain: "adestate.com",
    pros: [
          "Free with no account",
          "Uses one set of figures across several calculations",
          "Tests less favorable scenarios",
          "Supports US and Canadian rules"
    ],
    cons: [
          "Estimates may differ from a lender's decision",
          "Accuracy depends on the figures you enter",
          "Does not include live listings or rates"
    ],
    useCases: [
          "First-time buyer checking a realistic budget",
          "Comparing renting with buying",
          "Investor estimating returns on a rental"
    ],
  },
  {
    slug: "mapgrid",
    name: "MapGrid",
    tagline: "Property map with parcels, flood zones, regulations and tax sale dates",
    description: "MapGrid puts parcel data, flood zones, regulatory layers and environmental risk on one interactive map for land and property research. Parcel coverage includes 16 states and Washington, DC, and the site lists what each layer covers. The free Explorer plan allows 10 parcel lookups a day, with paid plans from $39 a month and a 14-day trial.",
    category: "investor-tools",
    tags: ["parcel data","gis","flood zones","tax sales","land research"],
    url: "https://mapgrid.us/",
    pricing: "freemium",
    featured: false,
    logo: "🗺️",
    domain: "mapgrid.us",
    pros: [
          "Several property data layers on one map",
          "Free plan without a card",
          "Publishes its data sources and coverage",
          "API for developers"
    ],
    cons: [
          "Parcel data does not cover every state",
          "Free plan is limited to 10 lookups a day",
          "Confirm findings with the local authority before buying"
    ],
    useCases: [
          "Checking flood risk before making an offer",
          "Investor researching tax sale properties",
          "Land buyer comparing zoning limits"
    ],
  },
  {
    slug: "simple-virtual-tour",
    name: "Simple Virtual Tour",
    tagline: "Build 360° property tours on your own server or in the cloud",
    description: "Simple Virtual Tour lets agents, photographers and agencies create 360° tours with hotspots, maps and lead forms. You can buy the self-hosted version once, from $79, or use the cloud service, which has a small free plan and paid plans from €2.99 a month. Plugins for AI tools, Google Street View and reselling tours cost extra on the self-hosted version.",
    category: "lead-generation",
    tags: ["virtual tours","360 photos","self-hosted","property marketing","one-time purchase"],
    url: "https://simplevirtualtour.com",
    pricing: "freemium",
    featured: false,
    logo: "🏠",
    domain: "simplevirtualtour.com",
    pros: [
          "One-time price for the self-hosted version",
          "Low-cost cloud plans",
          "Lead forms inside the tour",
          "Can be resold as a service with a plugin"
    ],
    cons: [
          "Free cloud plan covers one tour and adds a watermark",
          "Self-hosting needs a PHP and MySQL server",
          "Several features are sold as separate plugins"
    ],
    useCases: [
          "Agent adding a walkthrough to a listing",
          "Photographer selling tours to property clients",
          "Agency hosting tours on its own server"
    ],
  },
];
