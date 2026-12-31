export type AccountingCategory = "small-business" | "enterprise-erp" | "bookkeeping" | "accounts-payable" | "financial-reporting";

export interface AccountingTool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: AccountingCategory;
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

export const ACCOUNTING_CATEGORIES: Record<AccountingCategory, { label: string; emoji: string; description: string; gradient: string; guide?: string }> = {
  "small-business": { label: "Small Business Accounting", emoji: "🏢", description: "All-in-one accounting for small businesses covering invoicing, expenses, and taxes.", gradient: "from-blue-600/30 to-indigo-800/40", guide: "Small business accounting software bundles invoicing, expense tracking, bank reconciliation, and basic tax prep into a single platform designed for owners without an accounting background. These tools are ideal for freelancers, startups, and businesses with under 50 employees who need reliable financials without hiring a full-time bookkeeper. Prioritize software that connects to your bank and payment processor, supports your state's sales tax rules, and gives your accountant easy access at tax time." },
  "enterprise-erp": { label: "Enterprise ERP & Accounting", emoji: "🏛️", description: "Full-scale ERP systems handling complex financials for mid-market and enterprise.", gradient: "from-blue-700/30 to-violet-800/40", guide: "Enterprise ERP accounting systems handle multi-entity consolidation, intercompany transactions, multi-currency operations, and complex revenue recognition for mid-market and large organizations. They are best suited for companies that have outgrown entry-level tools and need audit-ready financials, departmental reporting, and compliance with GAAP or IFRS standards. Evaluate implementation timelines carefully, as ERP deployments typically take months and require dedicated project management." },
  "bookkeeping": { label: "Bookkeeping Services", emoji: "📚", description: "Tech-enabled bookkeeping services that handle your books with real accountants.", gradient: "from-indigo-600/30 to-blue-800/40", guide: "Tech-enabled bookkeeping services pair dedicated human bookkeepers with modern software to manage your books, categorize transactions, and deliver monthly financial statements without you lifting a finger. They are ideal for small business owners who want accurate books but lack the time or expertise to do it themselves. Compare pricing models closely, as some charge flat monthly fees while others bill based on transaction volume or revenue tiers." },
  "accounts-payable": { label: "Accounts Payable & Receivable", emoji: "💳", description: "Automate bill pay, vendor management, and collections workflows.", gradient: "from-blue-600/30 to-cyan-800/40", guide: "Accounts payable and receivable automation tools streamline bill payments, invoice processing, vendor management, and collections by replacing manual data entry with OCR, approval workflows, and scheduled payments. They are essential for growing businesses processing more than a handful of bills or invoices each month. Look for tools that integrate with your existing accounting software, support multi-level approval chains, and offer early-payment discount capture to save money." },
  "financial-reporting": { label: "Financial Reporting & FP&A", emoji: "📊", description: "Business intelligence and reporting tools built for finance teams.", gradient: "from-blue-600/30 to-slate-800/40", guide: "Financial reporting and FP&A tools help finance teams build dashboards, generate board-ready reports, create budgets, and run scenario models that go far beyond what basic accounting software provides. They serve CFOs, controllers, and finance analysts who need to consolidate data from multiple systems and present actionable insights. Look for real-time data connectors to your GL and ERP, flexible report builders, and collaboration features that let stakeholders comment directly on reports." },
};

export const ACCOUNTING_EDITORIAL = {
  title: "How to Choose the Right Accounting Software in 2026",
  intro: `Accounting software automates the financial record-keeping that every business needs to survive — tracking income and expenses, reconciling bank accounts, generating invoices, and producing the reports required for tax filing and strategic decision-making. Without it, businesses rely on error-prone spreadsheets or expensive manual bookkeeping that can't scale.\n\nThe market ranges from simple bookkeeping apps for freelancers to full ERP suites for enterprises managing multi-entity consolidations across countries. The right choice depends on your business size, complexity, and whether you need features like inventory tracking, payroll, project profitability, or multi-currency support. Most small businesses start with QuickBooks or Xero and graduate to mid-market platforms like Sage Intacct or NetSuite as they grow.\n\nPrice alone is misleading — a $30/month tool that requires a $200/month bookkeeper to operate costs more than a $80/month tool your team can run independently. Evaluate total cost of ownership including add-ons, integrations, and the accountant or bookkeeper time each platform demands.`,
  buyerGuide: [
    "Integration with your bank and payment processors — automatic bank feeds and reconciliation save hours weekly and reduce errors compared to manual data entry.",
    "Scalability path — choose software that handles your next stage of growth, whether that means multi-entity support, inventory modules, or international subsidiaries.",
    "Accountant access and ecosystem — your CPA or bookkeeper needs to work efficiently in the platform, and popular tools like QuickBooks have vastly larger talent pools than niche alternatives.",
    "Reporting depth — basic P&L and balance sheets are table stakes; look for cash flow forecasting, departmental reporting, and custom report builders if you need management-level insights.",
    "Automation capabilities — recurring invoices, automatic payment reminders, expense categorization rules, and bank rule matching dramatically reduce the manual work of bookkeeping.",
  ],
  faq: [
    {
      question: "Can I switch accounting software without losing my historical data?",
      answer: "Yes, most platforms offer data import tools for chart of accounts, customers, vendors, and open balances. However, migrating detailed transaction history is harder — many businesses migrate at the start of a fiscal year and keep the old system as a read-only archive for prior periods.",
    },
    {
      question: "Do I still need a bookkeeper or CPA if I use accounting software?",
      answer: "Software handles data entry and reporting, but most small businesses still benefit from a bookkeeper for monthly reconciliation and a CPA for tax strategy and annual filing. The software reduces their hours significantly, lowering your overall costs.",
    },
    {
      question: "What is the difference between bookkeeping software and full accounting software?",
      answer: "Bookkeeping software focuses on recording transactions, categorizing expenses, and basic invoicing. Full accounting software adds general ledger management, accrual accounting, financial statement generation, fixed asset tracking, and audit trails needed for GAAP or IFRS compliance.",
    },
  ],
};

export const ACCOUNTING_TOOLS: AccountingTool[] = [
    {
    slug: "quickbooks-online",
    name: "QuickBooks Online",
    tagline: "The most popular accounting software for small businesses in the US",
    description: "QuickBooks Online dominates the small business accounting market with 80%+ market share in the US. It handles invoicing, expense tracking, bank reconciliation, tax preparation, and financial reporting. The platform connects to 750+ business apps and most accountants know it well — finding QBO-experienced bookkeepers is trivial. Features scale across Simple Start ($38/mo), Essentials, Plus, and Advanced tiers. The trade-off is pricing complexity and a tendency to push add-ons (payroll, payments, time tracking) that increase your total cost. For straightforward small business accounting, nothing has a larger ecosystem.",
    category: "small-business",
    tags: ["accounting","small business","invoicing","tax prep","bookkeeping","quickbooks"],
    url: "https://quickbooks.intuit.com",
    affiliateUrl: "https://quickbooks.intuit.com",
    pricing: "freemium",
    featured: true,
    logo: "📗",
    domain: "quickbooks.intuit.com",
    pros: ["Largest ecosystem — 750+ app integrations and most accountants know it","Comprehensive feature set covering invoicing, expenses, reporting, and tax","Excellent mobile app for receipt capture and invoicing on the go","Automated bank feeds and smart categorization save hours weekly","Scales from solo freelancer to 25+ employee businesses"],
    cons: ["Pricing increases frequently and add-ons inflate the real cost","Customer support quality has declined with growth","File limits and user caps on lower tiers feel artificial","Can be overwhelming for very simple businesses that just need invoicing"],
    useCases: ["Small business needing full double-entry accounting","Freelancer wanting invoicing + expense tracking in one tool","Business working with an external accountant or CPA"],
    startingPrice: "$38/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-19",
  },
    {
    slug: "freshbooks",
    name: "FreshBooks",
    tagline: "Invoicing-first accounting software built for service businesses and freelancers",
    description: "FreshBooks started as an invoicing tool and evolved into a full accounting platform, but invoicing remains its superpower. Creating and sending professional invoices takes seconds, automated payment reminders improve collection rates, and the client portal lets customers view and pay invoices online. Time tracking and project profitability features make it ideal for agencies, consultants, and freelancers who bill by the hour. FreshBooks recently added double-entry accounting, bank reconciliation, and financial reports to compete with QuickBooks. The UI is the friendliest in the category — you don't need accounting knowledge to use it.",
    category: "small-business",
    tags: ["invoicing","freelancer accounting","time tracking","expense tracking","small business","client billing"],
    url: "https://www.freshbooks.com",
    affiliateUrl: "https://www.freshbooks.com",
    pricing: "paid",
    featured: true,
    logo: "🟢",
    domain: "freshbooks.com",
    pros: ["Best-in-class invoicing with automated reminders and online payments","Incredibly easy to use — no accounting knowledge required","Built-in time tracking and project profitability analysis","Client portal for viewing invoices and making payments","Excellent mobile app for receipts and invoicing on the go"],
    cons: ["Limited inventory management capabilities","Double-entry accounting features are newer and less mature","Client/invoice limits on lower-tier plans","Not ideal for product-based businesses or complex accounting"],
    useCases: ["Freelancer or consultant billing clients by the hour","Agency tracking project profitability across clients","Service business wanting beautiful, professional invoices"],
    startingPrice: "$19/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-19",
  },
  {
    slug: "xero",
    name: "Xero",
    tagline: "Beautiful cloud accounting for small businesses and their advisors",
    description: "Xero is the leading cloud accounting platform outside the US, with particular dominance in the UK, Australia, and New Zealand. It offers a clean, modern interface for invoicing, bank reconciliation, expense tracking, and financial reporting. Xero's strength is its advisor ecosystem — accountants and bookkeepers love it. The platform includes unlimited users on all plans (unlike QuickBooks), multi-currency support, and 1,000+ app integrations. Xero shines for businesses with international operations. Pricing is competitive, though US-based businesses may find fewer local integrations compared to QuickBooks.",
    category: "small-business",
    tags: ["cloud accounting", "international", "invoicing", "bank reconciliation", "multi-currency", "xero"],
    url: "https://www.xero.com",
    affiliateUrl: "https://www.xero.com",
    pricing: "paid",
    featured: true,
    logo: "🔵",
    domain: "xero.com",
    pros: ["Unlimited users on all plans — no per-seat charges", "Excellent multi-currency support for international businesses", "Beautiful, intuitive interface with clean design", "Strong advisor ecosystem with dedicated partner program", "1,000+ app integrations through Xero Marketplace"],
    cons: ["Less dominant in the US market — fewer US-specific integrations", "Limited inventory features on lower plans", "Payroll is a separate add-on (not built in)", "Transaction limits on Starter plan can be restrictive"],
    useCases: ["International business needing multi-currency accounting", "Company working with a Xero-certified accountant", "Business wanting unlimited users without per-seat pricing"],
  },
  {
    slug: "wave-accounting",
    name: "Wave",
    tagline: "100% free accounting and invoicing for small businesses",
    description: "Wave offers genuinely free accounting software — not a trial, not freemium, but free forever. It includes double-entry accounting, unlimited invoicing, receipt scanning, and financial reporting at no cost. Wave monetizes through paid add-ons for payroll and payment processing. The platform is best for solopreneurs, freelancers, and very small businesses that need basic but capable accounting without a monthly fee. It's not as feature-rich as QuickBooks or Xero, but for what it costs (nothing), it's remarkably capable.",
    category: "small-business",
    tags: ["free accounting", "invoicing", "small business", "freelancer", "receipt scanning", "free"],
    url: "https://www.waveapps.com",
    pricing: "free",
    featured: true,
    logo: "🌊",
    domain: "waveapps.com",
    pros: ["Completely free accounting and invoicing — no credit card required", "Clean, easy-to-use interface for non-accountants", "Unlimited invoicing with online payment acceptance", "Receipt scanning via mobile app included free", "Bank connections and automatic transaction import"],
    cons: ["No inventory management at all", "Limited integrations compared to QuickBooks/Xero", "Customer support is limited on the free plan", "Payroll and payments are paid add-ons"],
    useCases: ["Freelancer needing free invoicing and expense tracking", "Side business that doesn't justify a monthly subscription", "Startup wanting to minimize costs in early stages"],
  },
  {
    slug: "netsuite",
    name: "NetSuite",
    tagline: "The world's leading cloud ERP for mid-market and growing businesses",
    description: "Oracle NetSuite is the leading cloud ERP, serving 37,000+ organizations worldwide. It unifies financial management, CRM, e-commerce, inventory, and HR in a single platform. NetSuite's strength is scalability — it grows from startup to IPO to global enterprise without switching systems. The platform handles multi-subsidiary consolidation, revenue recognition (ASC 606), multi-currency, and advanced financial planning. Pricing starts around $999/month with implementation costs of $25,000-$100,000+. Best for companies outgrowing QuickBooks that need a serious ERP.",
    category: "enterprise-erp",
    tags: ["erp", "enterprise accounting", "financial management", "multi-subsidiary", "cloud erp", "oracle"],
    url: "https://www.netsuite.com",
    pricing: "paid",
    featured: true,
    logo: "🟠",
    domain: "netsuite.com",
    pros: ["True cloud ERP that scales from startup to public company", "Multi-subsidiary and multi-currency consolidation built in", "Unified platform: financials, CRM, inventory, e-commerce", "SuiteAnalytics provides powerful real-time reporting", "Strong ecosystem of implementation partners"],
    cons: ["High total cost: $999+/mo plus $25K-$100K+ implementation", "Steep learning curve — requires dedicated admin or consultant", "Customization often requires SuiteScript development", "Long implementation timeline (3-6 months typical)"],
    useCases: ["Growing company outgrowing QuickBooks at 50-100+ employees", "Multi-entity business needing consolidated financials", "Pre-IPO company needing ASC 606 revenue recognition"],
  },
  { slug: "zoho-books", name: "Zoho Books", tagline: "Affordable cloud accounting that's part of the Zoho ecosystem", description: "Zoho Books is a capable, affordable accounting platform that shines when used alongside other Zoho products (CRM, Projects, Inventory). It offers invoicing, expense tracking, bank reconciliation, project tracking, and tax compliance. The free plan supports up to $50K annual revenue. For businesses already in the Zoho ecosystem, it's a no-brainer — data flows seamlessly between apps.", category: "small-business", tags: ["accounting", "zoho", "affordable", "invoicing", "small business", "ecosystem"], url: "https://www.zoho.com/books/", affiliateUrl: "https://www.zoho.com/books/", pricing: "freemium", featured: false, logo: "📒", domain: "zoho.com", pros: ["Free plan for businesses under $50K annual revenue", "Seamless integration with 45+ Zoho apps including CRM and Inventory", "Affordable paid plans starting well below QuickBooks pricing", "Built-in project tracking and time-sheet management", "Strong multi-currency and international tax support"], cons: ["Smaller third-party integration ecosystem outside Zoho", "US payroll not available — requires a separate provider", "Reporting is less customizable than QuickBooks or Xero", "Free plan has strict revenue and transaction limits"], useCases: ["Small business already using Zoho CRM wanting unified data flow", "International freelancer needing multi-currency invoicing on a budget", "Startup under $50K revenue wanting genuinely free accounting software"] },
  { slug: "sage-intacct", name: "Sage Intacct", tagline: "Best-in-class cloud financial management for mid-market companies", description: "Sage Intacct is the AICPA's preferred financial management solution, trusted by thousands of accounting firms and mid-market companies. It excels at multi-entity consolidation, dimensional reporting, and complex revenue recognition. The platform handles accounts payable, accounts receivable, cash management, and project accounting with deep automation. Best for companies with complex financial needs that have outgrown QuickBooks but don't need a full ERP like NetSuite.", category: "enterprise-erp", tags: ["financial management", "mid-market", "consolidation", "revenue recognition", "aicpa", "cloud accounting"], url: "https://www.sage.com/en-us/sage-business-cloud/intacct/", pricing: "paid", featured: false, logo: "🟩", domain: "sage.com", pros: ["AICPA's only preferred financial management solution", "Best-in-class dimensional reporting with custom dimensions", "Multi-entity consolidation handles complex organizational structures", "ASC 606 revenue recognition built into the platform", "True cloud architecture with 99.8% uptime SLA"], cons: ["Expensive — pricing starts around $400/month and scales with modules", "Requires implementation partner for setup (typically $15K-$50K+)", "Less suitable for product-based businesses needing inventory management", "Smaller integration ecosystem compared to NetSuite or QuickBooks"], useCases: ["Multi-entity nonprofit needing consolidated financial reporting across chapters", "SaaS company requiring ASC 606 revenue recognition compliance", "Professional services firm tracking project profitability across departments"] },
  { slug: "bench", name: "Bench", tagline: "Human-powered bookkeeping with dedicated bookkeepers and tax support", description: "Bench pairs proprietary software with a dedicated team of bookkeepers who handle your books monthly. You connect your accounts, and Bench's team categorizes transactions, reconciles accounts, and delivers monthly financial statements. Year-end tax packages and tax filing support are available. Best for small business owners who want hands-off bookkeeping without learning accounting software.", category: "bookkeeping", tags: ["bookkeeping service", "dedicated bookkeeper", "tax support", "small business", "hands-off", "financial statements"], url: "https://bench.co", affiliateUrl: "https://bench.co", pricing: "paid", featured: false, logo: "📘", domain: "bench.co", pros: ["Completely hands-off — real bookkeepers handle everything monthly", "Year-end tax package simplifies CPA handoff and filing", "Clean visual dashboard shows financial health at a glance", "Dedicated bookkeeper who learns your business over time", "Catch-up bookkeeping available for months or years of backlog"], cons: ["Expensive compared to DIY software ($299-$499/month)", "Less control over how transactions are categorized", "No real-time bookkeeping — statements delivered monthly", "Limited to small businesses with straightforward financials"], useCases: ["Busy founder who wants monthly P&L without touching accounting software", "Small business with a year of messy books needing catch-up bookkeeping", "E-commerce seller wanting tax-ready financials delivered to their CPA annually"] },
    {
    slug: "pilot",
    name: "Pilot",
    tagline: "Expert bookkeeping, tax, and CFO services for startups and growing businesses",
    description: "Pilot provides professional bookkeeping, tax preparation, and fractional CFO services for startups and high-growth businesses. Backed by Sequoia and Bezos Expeditions, Pilot handles accrual-basis bookkeeping, R&D tax credits, and financial reporting. The platform integrates with QuickBooks Online and provides a dashboard for real-time financial visibility. Best for VC-backed startups that need startup-savvy bookkeeping.",
    category: "bookkeeping",
    tags: ["startup bookkeeping","tax preparation","cfo services","r&d credits","venture-backed","accrual accounting"],
    url: "https://pilot.com",
    pricing: "paid",
    featured: false,
    logo: "✈️",
    domain: "pilot.com",
    pros: ["Startup-savvy team understands VC metrics, burn rate, and board reporting","R&D tax credit expertise can save startups tens of thousands annually","Accrual-basis bookkeeping meets investor and audit requirements","Fractional CFO services available for financial strategy and fundraising","Backed by top VCs — trusted by hundreds of venture-backed companies"],
    cons: ["Premium tiers add up quickly for full bookkeeping plus CFO services","Less cost-effective for simple lifestyle businesses","Relies on QuickBooks Online as the underlying system","Turnaround times can slow during busy tax season"],
    useCases: ["Series A startup needing investor-ready financials and board reporting","Tech company maximizing R&D tax credits across engineering spend","Growing startup adding fractional CFO support for fundraising preparation"],
    startingPrice: "$99/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-19",
  },
  { slug: "bill-com", name: "BILL", tagline: "Automate accounts payable and receivable to save your finance team hours", description: "BILL (formerly Bill.com) automates the entire accounts payable and receivable workflow. It handles invoice capture, approval routing, payment scheduling, and vendor management. Payments can be made via ACH, virtual card, or international wire. BILL integrates deeply with QuickBooks, Xero, NetSuite, and Sage. Used by 400,000+ businesses, it's the standard for AP automation in the mid-market.", category: "accounts-payable", tags: ["accounts payable", "ap automation", "bill pay", "invoice management", "vendor payments", "approval workflow"], url: "https://www.bill.com", pricing: "paid", featured: false, logo: "💸", domain: "bill.com", pros: ["Deep two-way sync with QuickBooks, Xero, NetSuite, and Sage", "Customizable multi-step approval workflows for invoice payments", "Virtual card payments earn cash back to offset costs", "OCR invoice capture reduces manual data entry significantly", "400,000+ businesses use it — well-proven at scale"], cons: ["Pricing starts at $45/user/month and adds per-transaction fees", "Learning curve for setting up approval workflows", "International payment fees are higher than specialized services", "Customer support can be slow during peak periods"], useCases: ["Finance team automating a 3-step approval workflow for vendor invoices", "Controller paying 200+ monthly vendor bills across ACH and virtual card", "Growing business replacing manual check writing with scheduled digital payments"] },
  { slug: "tipalti", name: "Tipalti", tagline: "End-to-end payables automation for high-growth and global businesses", description: "Tipalti automates the entire payables process: vendor onboarding, tax compliance, global payments (196 countries, 120 currencies), and reconciliation. It reduces payment processing time by 80% and handles supplier tax validation, W-8/W-9 collection, and 1099 preparation. Best for companies making 50+ monthly payments to vendors, affiliates, or publishers.", category: "accounts-payable", tags: ["payables automation", "global payments", "vendor management", "tax compliance", "mass payments", "reconciliation"], url: "https://tipalti.com", pricing: "paid", featured: false, logo: "🌐", domain: "tipalti.com", pros: ["Global payments to 196 countries in 120 currencies from one platform", "Automated W-8/W-9 collection and 1099 preparation at scale", "Self-service supplier portal reduces AP team inquiries by 50%+", "Reduces payment processing time by up to 80%", "Built-in OFAC screening and sanctions compliance"], cons: ["Minimum spend requirements make it impractical for small businesses", "Implementation takes 4-8 weeks for enterprise deployments", "Overkill for companies making fewer than 50 monthly payments", "Per-payment fees add up for high-volume, low-value transactions"], useCases: ["Marketplace paying thousands of sellers across 40+ countries monthly", "Ad network processing affiliate commissions with automated tax compliance", "High-growth company automating vendor onboarding and global mass payments"] },
  { slug: "ramp", name: "Ramp", tagline: "Corporate cards and spend management that save companies 5% on average", description: "Ramp combines corporate cards with expense management, bill pay, and accounting automation. It automatically categorizes expenses, enforces spending policies, and identifies duplicate subscriptions. Ramp claims to save companies an average of 5% on total spend. The platform is free — Ramp makes money from interchange fees. Best for startups and mid-market companies wanting modern spend management.", category: "accounts-payable", tags: ["corporate cards", "expense management", "spend management", "bill pay", "free", "startup finance"], url: "https://ramp.com", pricing: "freemium", featured: false, logo: "🟡", domain: "ramp.com", pros: ["Completely free — no monthly fees, annual fees, or hidden charges", "AI-powered duplicate subscription detection saves money automatically", "Real-time spend controls and policy enforcement per card", "Automatic receipt matching and expense categorization", "1.5% cash back on all purchases"], cons: ["Requires a minimum cash balance or revenue to qualify", "Corporate card limits based on cash deposits, not credit history", "Limited international card acceptance compared to major banks", "Bill pay features are less mature than dedicated AP tools like BILL"], useCases: ["Startup issuing virtual cards with per-vendor spending limits for each team", "Finance team using AI to find and cancel duplicate SaaS subscriptions", "Growing company replacing manual expense reports with automatic categorization"] },
    {
    slug: "brex",
    name: "Brex",
    tagline: "Financial stack for growing companies — cards, banking, and spend management",
    description: "Brex provides corporate cards, business accounts, bill pay, and travel management for startups and mid-market companies. It offers higher credit limits based on cash balance (not personal credit), automatic receipt matching, and policy enforcement. Brex Empower provides real-time budget tracking and approval workflows. The platform integrates with NetSuite, QuickBooks, and major ERPs. Capital One completed its acquisition of Brex in April 2026, adding it to the bank's commercial spend-management portfolio.",
    category: "accounts-payable",
    tags: ["corporate cards","startup finance","business banking","travel management","spend control","credit"],
    url: "https://brex.com",
    affiliateUrl: "https://brex.com",
    pricing: "freemium",
    featured: false,
    logo: "🔶",
    domain: "brex.com",
    pros: ["High credit limits based on cash balance — no personal guarantee needed","Integrated travel management with negotiated corporate rates","Brex Empower provides real-time budget tracking and approval workflows","Deep ERP integrations with NetSuite, QuickBooks, and Sage","Business banking with FDIC-insured deposits up to $6M"],
    cons: ["Shifted focus to mid-market — dropped many small business customers","Requires substantial cash balance for meaningful credit limits","Premium tier pricing ($12/user/month) for advanced features","Less flexible for very early-stage companies with low balances"],
    useCases: ["VC-backed startup needing corporate cards without personal credit checks","Mid-market company consolidating cards, banking, and travel into one platform","Finance team building multi-level approval workflows for department budgets"],
    status: "acquired",
    lastReviewed: "2026-06-19",
  },
  { slug: "mosaic", name: "Mosaic", tagline: "Strategic finance platform for real-time business intelligence and FP&A", description: "Mosaic is a strategic finance platform that provides real-time financial dashboards, budgeting, forecasting, and metric tracking. It integrates with your ERP, CRM, HRIS, and billing systems to create a single source of truth for finance teams. Pre-built SaaS metrics (ARR, burn rate, runway, CAC payback) and automated board reporting save FP&A teams hours weekly.", category: "financial-reporting", tags: ["fp&a", "financial planning", "business intelligence", "saas metrics", "forecasting", "budgeting"], url: "https://mosaic.tech", pricing: "paid", featured: false, logo: "🎨", domain: "mosaic.tech", pros: ["Pre-built SaaS metrics like ARR, burn rate, and CAC payback out of the box", "Real-time dashboards pull from ERP, CRM, HRIS, and billing simultaneously", "Automated board reporting saves finance teams hours each month", "Scenario modeling for headcount planning and revenue forecasting", "Clean, modern interface designed for presenting to executives"], cons: ["Pricing is premium and targeted at funded SaaS companies", "Requires clean data in source systems for accurate reporting", "Limited value for non-SaaS businesses without recurring revenue metrics", "Newer platform with smaller customer base than established FP&A tools"], useCases: ["SaaS CFO building a real-time dashboard of ARR, churn, and runway for the board", "FP&A team modeling the financial impact of hiring 20 engineers next quarter", "Finance leader automating monthly board deck generation from live data sources"] },
  { slug: "jirav", name: "Jirav", tagline: "FP&A software for driver-based planning, budgeting, and forecasting", description: "Jirav provides financial planning and analysis tools with driver-based modeling, scenario planning, budget vs. actuals analysis, and automated reporting. It connects to QuickBooks, Xero, NetSuite, and HRIS systems for real-time data. Built for small and mid-market finance teams that need FP&A capabilities without the complexity of Adaptive Planning or Anaplan.", category: "financial-reporting", tags: ["fp&a", "budgeting", "forecasting", "scenario planning", "financial modeling", "reporting"], url: "https://jirav.com", pricing: "paid", featured: false, logo: "📈", domain: "jirav.com", pros: ["Driver-based modeling makes forecasting intuitive for non-spreadsheet experts", "Direct integrations with QuickBooks, Xero, NetSuite, and HRIS platforms", "Budget vs. actuals reporting with variance analysis built in", "More accessible pricing than enterprise FP&A tools like Anaplan", "Scenario planning allows quick what-if analysis on key assumptions"], cons: ["Less powerful modeling engine compared to enterprise-grade FP&A platforms", "Limited customization for highly complex multi-entity structures", "Reporting templates may not suit every industry vertical", "Smaller user community and fewer third-party resources"], useCases: ["Small business CFO creating a 12-month rolling forecast connected to QuickBooks", "Finance team comparing three hiring scenarios to model budget impact", "Accounting firm offering FP&A advisory services to multiple SMB clients"] },
    {
    slug: "digits",
    name: "Digits",
    tagline: "AI-powered accounting with real-time reporting and automated bookkeeping",
    description: "Digits uses AI to automate bookkeeping, transaction categorization, and financial reporting. It provides real-time P&L, balance sheet, and cash flow reports with drill-down capabilities. The platform highlights anomalies, tracks burn rate, and provides natural-language search across your financial data. Best for tech-savvy small businesses wanting modern, AI-enhanced accounting.",
    category: "small-business",
    tags: ["ai accounting","automated bookkeeping","real-time reporting","small business","anomaly detection","modern accounting"],
    url: "https://digits.com",
    pricing: "paid",
    featured: false,
    logo: "🔢",
    domain: "digits.com",
    pros: ["AI automatically categorizes transactions with high accuracy","Real-time financial reports — no waiting for monthly close","Anomaly detection flags unusual spending patterns instantly","Natural-language search lets you query your financial data conversationally","Modern, visually appealing interface designed for founders"],
    cons: ["Newer platform with a smaller track record than established tools","May not satisfy CPAs who prefer traditional accounting workflows","Limited third-party integrations compared to QuickBooks ecosystem","Pricing is not always transparent — requires demo for some plans"],
    useCases: ["Startup founder monitoring burn rate and runway in real time","Business owner using natural-language search to find specific vendor payments","Tech company wanting AI-categorized books without manual bookkeeping effort"],
    startingPrice: "$100/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-19",
  },
    {
    slug: "botkeeper",
    name: "Botkeeper",
    tagline: "AI-powered bookkeeping platform for accounting firms and businesses",
    description: "Botkeeper combines AI/ML automation with human oversight to deliver bookkeeping services at scale. It automates transaction categorization, bank reconciliation, and financial reporting while human reviewers handle exceptions. Best for accounting firms wanting to scale their bookkeeping practice and businesses wanting automated but supervised bookkeeping.",
    category: "bookkeeping",
    tags: ["ai bookkeeping","accounting firms","automated bookkeeping","machine learning","scalable","financial reporting"],
    url: "https://botkeeper.com",
    pricing: "paid",
    featured: false,
    logo: "🤖",
    domain: "botkeeper.com",
    pros: ["AI handles routine categorization with human reviewers for edge cases","Purpose-built for accounting firms to scale bookkeeping services","Integrates with QuickBooks and Xero for seamless data flow","Dashboard provides real-time visibility into bookkeeping status","Reduces per-client bookkeeping costs for accounting practices"],
    cons: ["Expensive for individual businesses — pricing designed for firms","AI accuracy depends on training and initial setup quality","Less transparent pricing — requires consultation to get quotes","Not a standalone solution — requires an underlying GL platform"],
    useCases: ["Accounting firm scaling bookkeeping to 50+ clients without proportional headcount","CFO outsourcing routine bookkeeping while retaining oversight through dashboards","Multi-entity business automating bank reconciliation across 10+ accounts"],
    startingPrice: "$69/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-19",
  },
  { slug: "bookkeeper360", name: "Bookkeeper360", tagline: "Tech-enabled bookkeeping with real accountants and an integrated app", description: "Bookkeeper360 combines a dedicated bookkeeping team with proprietary software that provides real-time dashboards, KPI tracking, and financial insights. It integrates with QuickBooks and Xero and serves as both a bookkeeping service and a technology platform. Advisory services include tax planning, CFO consulting, and business valuation.", category: "bookkeeping", tags: ["bookkeeping service", "advisory", "cfo consulting", "real-time dashboards", "tax planning", "small business"], url: "https://bookkeeper360.com", pricing: "paid", featured: false, logo: "📖", domain: "bookkeeper360.com", pros: ["Combines human bookkeepers with proprietary tech for real-time dashboards", "Advisory services span tax planning, CFO consulting, and business valuation", "Integrates with both QuickBooks and Xero — your choice of platform", "KPI tracking gives business owners actionable financial insights", "Scalable services from basic bookkeeping to full-service advisory"], cons: ["Higher cost than pure software solutions due to human service component", "Advisory services require separate engagement and pricing", "Less suited for very small businesses with minimal transactions", "Dashboard customization is limited compared to standalone BI tools"], useCases: ["E-commerce business wanting bookkeeping plus tax planning advisory in one vendor", "Small business owner tracking KPIs like gross margin and cash runway in real time", "Growing company adding fractional CFO support alongside monthly bookkeeping"] },
    {
    slug: "divvy",
    name: "BILL Spend & Expense",
    tagline: "Free expense management and virtual cards now part of BILL",
    description: "BILL Spend & Expense (formerly Divvy) provides free expense management software with corporate cards, budgeting, and real-time reporting. Managers set budget controls, employees spend within limits, and transactions auto-categorize. Virtual cards can be created instantly for one-time purchases or specific vendors. Now part of BILL, it integrates with QuickBooks, NetSuite, and Sage.",
    category: "accounts-payable",
    tags: ["expense management","virtual cards","budgeting","free","corporate cards","spend control"],
    url: "https://www.bill.com/product/spend-expense",
    pricing: "freemium",
    featured: false,
    logo: "💳",
    domain: "bill.com",
    pros: ["Completely free expense management software — no subscription fees","Instant virtual cards with customizable spending limits per employee","Real-time budget tracking eliminates end-of-month expense report surprises","Integrates with QuickBooks, NetSuite, and Sage for automatic GL coding","Manager controls prevent overspending before it happens"],
    cons: ["Credit limits depend on business cash balance and creditworthiness","Now part of BILL — product direction may shift over time","Less feature-rich bill pay compared to standalone BILL product","Cash-back rewards are modest compared to premium corporate cards"],
    useCases: ["Office manager issuing virtual cards with $500 limits to department heads","CFO eliminating paper expense reports with real-time receipt capture","Company setting per-category budgets that lock spending when limits are reached"],
    status: "rebranded",
    lastReviewed: "2026-06-19",
  },
  { slug: "vareto", name: "Vareto", tagline: "Collaborative FP&A platform connecting finance with business teams", description: "Vareto is a modern FP&A platform that enables collaborative planning between finance and business teams. It provides real-time dashboards, driver-based modeling, and scenario analysis with a spreadsheet-like interface finance teams love. Vareto connects to 200+ data sources and automates data aggregation for headcount planning, revenue forecasting, and expense management.", category: "financial-reporting", tags: ["fp&a", "collaborative planning", "headcount planning", "revenue forecasting", "financial modeling", "real-time"], url: "https://vareto.com", pricing: "paid", featured: false, logo: "📊", domain: "vareto.com", pros: ["Spreadsheet-like interface lets finance teams work without retraining", "Connects to 200+ data sources for automatic data aggregation", "Collaborative workflows let department leads input directly into plans", "Real-time dashboards update as underlying data changes", "Purpose-built headcount planning with loaded cost calculations"], cons: ["Newer platform — smaller customer base and community than established tools", "Enterprise pricing not suitable for small businesses", "Requires clean, structured data sources for maximum value", "Limited pre-built industry templates compared to mature FP&A tools"], useCases: ["VP of Finance running a collaborative annual planning process across 8 departments", "FP&A analyst connecting Salesforce, NetSuite, and BambooHR into one forecast model", "Finance team modeling three revenue scenarios for board presentation in real time"] },
  {
    slug: "arkrel",
    name: "Arkrel",
    tagline: "Turn statement PDFs into transactions you review merchant by merchant",
    description: "Arkrel converts bank and credit card statement PDFs into transactions that self-employed users review merchant by merchant, then produces Schedule C category totals, a cash-basis P&L and accountant-ready exports. The first statement is free, with a one-time catch-up package per tax year or a monthly plan for ongoing books. It exports QuickBooks CSV, Xero CSV and OFX files rather than syncing directly, and it is a software tool, not a tax preparer.",
    category: "bookkeeping",
    tags: ["bookkeeping","bank statements","self-employed","schedule c","pdf to csv"],
    url: "https://arkrel.com",
    pricing: "freemium",
    featured: false,
    logo: "🧾",
    domain: "arkrel.com",
    pros: [
          "First statement is free with no card",
          "Works from statement PDFs with no bank login",
          "Schedule C totals and a cash-basis P&L",
          "Read-only share link and CSV exports for accountants"
    ],
    cons: [
          "Catch-up package is a large one-time cost per tax year",
          "File exports only, with no direct QuickBooks or Xero sync",
          "Does not file taxes or replace an accountant"
    ],
    useCases: [
          "Catching up a year of neglected books before tax season",
          "Turning PDF statements into categorised transactions",
          "Handing an accountant clean Schedule C totals"
    ],
  },
  {
    slug: "fiscus-ai",
    name: "FISCUS AI",
    tagline: "AI-supported accounting and finance workspace for Turkish SMEs",
    description: "FISCUS AI is a Turkish-language finance platform that brings bookkeeping, invoices, receivables, expenses, stock, bank reconciliation, and reporting into one workspace for small businesses and their accountants. AI helps classify and match transactions, but its suggestions stay separate from approved records, with human review and audit trails on critical actions. It supports Turkish e-invoice and e-archive workflows, with live submission depending on plan and provider availability.",
    category: "small-business",
    tags: ["turkey","e-invoice","bookkeeping","bank reconciliation","ai accounting"],
    url: "https://fiscusai.org/",
    pricing: "paid",
    featured: false,
    logo: "🧮",
    domain: "fiscusai.org",
    pros: [
          "Built around Turkish e-invoice and e-archive requirements",
          "AI suggestions are kept separate from approved accounting records",
          "Covers invoicing, expenses, stock, and reconciliation in one place",
          "14-day free trial"
    ],
    cons: [
          "Turkish-language product aimed only at the Turkish market",
          "Live e-invoice sending and bank connections depend on plan and provider approval",
          "Pricing is not shown up front"
    ],
    useCases: [
          "Turkish SMEs consolidating bookkeeping and e-invoicing",
          "Accountants managing several small-business clients",
          "Speeding up bank reconciliation with AI matching"
    ],
  },
  {
    slug: "qfxtoqbo",
    name: "QFXtoQBO",
    tagline: "Convert QFX, OFX and CSV bank files to QuickBooks QBO privately in your browser",
    description: "QFXtoQBO converts QFX, OFX and CSV bank transaction files into QuickBooks Web Connect (.qbo) files, processing everything locally in the browser so financial data is not uploaded. You can preview transactions and map CSV columns before exporting. Guests get 5 exports a month, a free account raises that to 20, and an optional $9 30-day Pro pass is available; it is an independent tool not affiliated with Intuit.",
    category: "bookkeeping",
    tags: ["qbo converter","quickbooks","bank import","qfx","ofx","csv"],
    url: "https://qfxtoqbo.com/",
    pricing: "freemium",
    featured: false,
    logo: "🔁",
    domain: "qfxtoqbo.com",
    pros: [
          "Conversion runs locally in the browser — file contents are not uploaded",
          "Transaction preview and CSV column mapping before export",
          "Usable without an account for up to 5 exports a month",
          "Low-cost short-term Pro pass instead of a subscription"
    ],
    cons: [
          "Limited to single-account, posted USD transactions",
          "QuickBooks import compatibility depends on edition and institution identifiers",
          "Single-purpose utility with no bookkeeping features of its own"
    ],
    useCases: [
          "Bookkeeper importing statements from a bank that QuickBooks does not connect to",
          "Small business owner converting a CSV export into a QBO file for catch-up bookkeeping",
          "Accountant handling client bank files without uploading them to a third-party server"
    ],
  },
  {
    slug: "ledger-file-lab",
    name: "Ledger File Lab",
    tagline: "View QBO, OFX and QFX bank files and convert them to Excel or CSV in your browser",
    description: "Ledger File Lab opens QuickBooks Web Connect, OFX and QFX bank files so you can search transactions and export them to Excel or CSV. It highlights duplicate transaction IDs and can also build a QBO file from a bank CSV. The site says files are processed in the browser, and it is not affiliated with Intuit.",
    category: "bookkeeping",
    tags: ["qbo converter","ofx","bank transactions","csv","excel","quickbooks"],
    url: "https://ledgerfilelab.com/",
    pricing: "free",
    featured: false,
    logo: "🧮",
    domain: "ledgerfilelab.com",
    pros: [
          "Bank files stay in the browser, according to the site",
          "Flags duplicate transaction IDs",
          "Converts in both directions",
          "Previews transactions before export"
    ],
    cons: [
          "Homepage does not state pricing or limits",
          "No operator is named on the homepage",
          "File converter only, not accounting software"
    ],
    useCases: [
          "Bookkeeper opening a client's QBO file in Excel",
          "Turning a bank CSV into a file for QuickBooks import",
          "Checking a download for duplicate transactions"
    ],
  },
  {
    slug: "ajirbook",
    name: "AjirBook",
    tagline: "Cloud accounting and ERP for growing businesses in Africa",
    description: "AjirBook combines double-entry accounting with invoicing, inventory, purchasing, payroll and approvals. It is aimed at African companies that have outgrown spreadsheets, and an Accountant plan covers firms with several clients. Prices start at 20,500 naira a month, billed annually, with setup and integrations quoted separately.",
    category: "small-business",
    tags: ["accounting","erp","africa","inventory","payroll"],
    url: "https://ajirbook.com/",
    pricing: "paid",
    featured: false,
    logo: "📗",
    domain: "ajirbook.com",
    pros: [
          "Accounting and operations in one system",
          "Local-currency pricing",
          "Dedicated plan for accounting firms",
          "Audit trail and approvals on the entry plan"
    ],
    cons: [
          "Billed annually",
          "Payroll needs the Business plan",
          "Setup and integrations cost extra"
    ],
    useCases: [
          "Nigerian business replacing spreadsheets",
          "Accounting firm managing up to ten clients",
          "Company tracking stock across branches"
    ],
  },
  {
    slug: "pathquest",
    name: "PathQuest",
    tagline: "Financial reporting and accounts payable automation for growing companies",
    description: "PathQuest offers two connected products: reporting and forecasting on top of your accounting data, and software that automates supplier invoices and approvals. It suits mid-sized companies and accounting firms, especially those with several entities. Pricing is by quote and depends on the number of entities, reporting needs and integrations.",
    category: "financial-reporting",
    tags: ["financial reporting","accounts payable","forecasting","multi-entity","accounting firms"],
    url: "https://pathquest.com",
    pricing: "paid",
    featured: false,
    logo: "📊",
    domain: "pathquest.com",
    pros: [
          "Reporting and accounts payable from one provider",
          "Supports companies with several entities",
          "Automates invoice approvals",
          "Useful for accounting firms with many clients"
    ],
    cons: [
          "No public price list",
          "More than a very small business needs",
          "Works alongside your accounting system rather than replacing it"
    ],
    useCases: [
          "Finance team combining reports from several companies",
          "Controller speeding up invoice approvals",
          "Accounting firm preparing client reports"
    ],
  },
];
