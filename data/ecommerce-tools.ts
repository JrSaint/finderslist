export type EcommerceCategory =
  | "store-builders"
  | "print-on-demand"
  | "shipping"
  | "inventory"
  | "analytics"
  | "dropshipping";

export interface EcommerceTool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: EcommerceCategory;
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

export const ECOMMERCE_CATEGORIES: Record<EcommerceCategory, { label: string; emoji: string; description: string; gradient: string; guide?: string }> = {
  "store-builders": { label: "Store Builders", emoji: "🏪", description: "Build and launch your online store with the world's best e-commerce platforms.", gradient: "from-blue-600/30 to-indigo-800/40", guide: "Store builders provide the complete infrastructure to launch and run an online store, including storefront design, product catalog management, checkout, and payment processing. They are the foundation of any ecommerce business and the first tool choice you should make, since every other tool in your stack needs to integrate with it. Shopify dominates for ease of use, but evaluate WooCommerce and BigCommerce if you need more customization or lower transaction fees." },
  "print-on-demand": { label: "Print on Demand", emoji: "👕", description: "Sell custom products with no inventory or upfront investment.", gradient: "from-indigo-600/30 to-purple-800/40", guide: "Print-on-demand services produce custom products like t-shirts, mugs, and phone cases only after a customer places an order, eliminating inventory risk and upfront investment. They are ideal for designers, influencers, and entrepreneurs who want to sell branded merchandise without managing production or fulfillment. Order samples from every supplier before listing products, as print quality, material feel, and shipping times vary dramatically between providers." },
  shipping: { label: "Shipping & Fulfillment", emoji: "📦", description: "Streamline shipping, get discounted rates, and delight customers with fast delivery.", gradient: "from-sky-600/30 to-blue-800/40", guide: "Shipping and fulfillment tools negotiate discounted carrier rates, automate label printing, and provide tracking updates to customers. They can save 30-60% on shipping costs compared to retail carrier rates, making them one of the highest-ROI tools in your ecommerce stack. Compare the discounted rates offered across USPS, UPS, and FedEx, and evaluate whether the platform supports batch label printing and automated shipment notifications." },
  inventory: { label: "Inventory Management", emoji: "🗃️", description: "Track stock levels, sync across channels, and never oversell again.", gradient: "from-blue-600/30 to-cyan-800/40", guide: "Inventory management tools maintain accurate stock counts across all your sales channels, trigger low-stock alerts, and automate purchase orders when replenishment is needed. They are essential once you sell on multiple channels or manage more than a few hundred SKUs where manual tracking becomes error-prone. Focus on real-time sync speed between channels and whether the platform supports automated reorder point calculations based on sales velocity." },
  analytics: { label: "E-commerce Analytics", emoji: "📈", description: "Understand your customers, measure attribution, and optimize for profit.", gradient: "from-indigo-600/30 to-blue-800/40", guide: "Ecommerce analytics tools go beyond basic revenue reporting to show true profitability by factoring in COGS, shipping costs, returns, and advertising spend per product and channel. They are critical for growing stores that need to understand which products, campaigns, and traffic sources actually generate profit rather than just revenue. Evaluate whether the platform provides cohort analysis, customer lifetime value tracking, and marketing attribution modeling." },
  dropshipping: { label: "Dropshipping", emoji: "🚚", description: "Source products and fulfill orders without holding any inventory.", gradient: "from-cyan-600/30 to-indigo-800/40", guide: "Dropshipping tools connect your store to suppliers who ship products directly to your customers, allowing you to sell without purchasing or storing inventory upfront. They are suited for entrepreneurs testing product ideas with minimal financial risk, though margins are typically thin at 15-30%. Vet suppliers thoroughly by ordering samples, checking shipping times, and reading reviews from other sellers before committing to any dropshipping partner." },
};

export const ECOMMERCE_EDITORIAL = {
  title: "How to Choose the Right Ecommerce Tools in 2026",
  intro: `Running a successful online store requires more than just a storefront. The ecommerce ecosystem includes dozens of specialized tools covering store building, shipping and fulfillment, inventory management, analytics, print-on-demand, and dropshipping. Each tool addresses a specific operational need, and assembling the right stack directly impacts your profit margins, customer experience, and ability to scale.\n\nThe most critical decision is your store builder, which serves as the hub connecting all other tools. Beyond that, shipping and fulfillment tools help you negotiate carrier rates, print labels, and track packages. Inventory management prevents overselling and stockouts across channels. Analytics platforms reveal which products, channels, and campaigns actually drive profit. Print-on-demand and dropshipping tools let you sell products without holding inventory.\n\nThe best ecommerce stack is one where tools integrate seamlessly with each other, minimizing manual data entry and ensuring that orders, inventory, and customer data flow automatically between systems. Before adding any new tool, check that it integrates natively with your store platform and the other tools you already use. A simpler, well-integrated stack always outperforms a complex collection of disconnected point solutions.`,
  buyerGuide: [
    "Start with your store platform and choose tools that integrate natively with it -- Shopify's app ecosystem is the largest, but WooCommerce, BigCommerce, and others have strong integration libraries too.",
    "Prioritize shipping tools that offer discounted carrier rates -- platforms like ShipStation and Pirate Ship negotiate commercial rates with USPS, UPS, and FedEx that can save 30-60% on shipping costs.",
    "Evaluate analytics tools that show true profitability, not just revenue -- factor in COGS, shipping costs, returns, and advertising spend to understand which products and channels actually make money.",
    "For print-on-demand or dropshipping, order samples from every supplier before listing products -- product quality, packaging, and shipping times vary dramatically and directly impact customer reviews.",
    "Watch for per-order or percentage-based fees that scale with your volume -- a tool that costs $50 per month but adds $0.10 per order becomes expensive quickly at 5,000 orders per month.",
  ],
  faq: [
    {
      question: "What tools do I need to start an online store?",
      answer: "At minimum, you need a store builder (Shopify, WooCommerce), a payment processor (usually built into the platform), and a shipping solution. As you grow, add inventory management, email marketing, and analytics. Avoid over-investing in tools before you have consistent sales -- start simple and add complexity as your order volume justifies it.",
    },
    {
      question: "How do I reduce shipping costs for my ecommerce business?",
      answer: "Use a shipping platform that provides commercial carrier discounts, compare rates across USPS, UPS, and FedEx for each shipment, use poly mailers instead of boxes when possible, and consider flat-rate shipping for heavy items. Negotiating directly with carriers becomes possible once you ship 100 or more packages per month.",
    },
    {
      question: "Is dropshipping still viable in 2026?",
      answer: "Dropshipping remains viable but highly competitive. Success requires finding reliable suppliers with fast shipping times, building a strong brand identity rather than just reselling generic products, and investing in marketing and customer service. Margins are typically thin at 15-30%, so volume and efficient advertising spend are essential for profitability.",
    },
  ],
};

export const ECOMMERCE_TOOLS: EcommerceTool[] = [
  // ── STORE BUILDERS ───────────────────────────────────────────────────────
    {
    slug: "shopify",
    name: "Shopify",
    tagline: "The world's leading e-commerce platform",
    description: "Shopify powers over 4.6 million businesses in 175 countries, making it the undisputed leader in e-commerce. Every Shopify store includes a fast, customizable online storefront, the world's highest-converting checkout (15% better than competitors), built-in payment processing, inventory management, and analytics. The App Store has 8,000+ extensions for everything from email marketing to loyalty programs. Shopify's Shop Pay accelerated checkout reduces cart abandonment dramatically. Whether you're selling your first product or scaling to millions in revenue, Shopify grows with you.",
    category: "store-builders",
    tags: ["e-commerce","online store","Shopify","checkout","dropshipping","omnichannel"],
    url: "https://www.shopify.com",
    affiliateUrl: "https://www.shopify.com",
    pricing: "paid",
    featured: true,
    logo: "🛍️",
    domain: "shopify.com",
    pros: ["$150 affiliate commission per new merchant — top-tier payout","Highest-converting checkout in e-commerce — 15% better than average","8,000+ app integrations for every use case","Omnichannel: sell online, in-store, on social, and marketplaces from one dashboard","Shopify Payments eliminates third-party transaction fees"],
    cons: ["Transaction fees apply if not using Shopify Payments","Advanced customization requires Liquid templating knowledge","Monthly costs add up with apps"],
    useCases: ["Launch a fully branded online store in one day with no technical skills required","Sell on Instagram, TikTok, and your website simultaneously with synced inventory","Enable Shop Pay to offer one-tap checkout for returning customers"],
    startingPrice: "$39/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-11",
  },
    {
    slug: "bigcommerce",
    name: "BigCommerce",
    tagline: "Enterprise e-commerce without enterprise complexity",
    description: "BigCommerce is the open-SaaS e-commerce platform that gives enterprise-level features without the enterprise price tag. It charges no transaction fees when you use an embedded payment provider — though a new 2.0% Open Payment Provider Fee applies to GMV settled outside one as of 2026 — and includes features like multi-currency, faceted search, and B2B functionality that competitors charge extra for. Its headless commerce capabilities let brands build custom storefronts with any tech stack while using BigCommerce as the backend. The entry plan was renamed Core in June 2026, and BigCommerce handles up to $400M in GMV per year as a Gartner Magic Quadrant leader.",
    category: "store-builders",
    tags: ["e-commerce","enterprise","B2B","headless","multi-currency"],
    url: "https://www.bigcommerce.com",
    pricing: "paid",
    featured: true,
    logo: "🏢",
    domain: "bigcommerce.com",
    pros: ["No transaction fees when using an embedded payment provider","Built-in multi-currency and multi-storefront support","B2B features included — price lists, bulk pricing, corporate accounts","Headless capabilities for custom frontends","More built-in features than Shopify at the same price"],
    cons: ["Annual sales thresholds trigger mandatory plan upgrades","App ecosystem smaller than Shopify's","Steeper learning curve than Shopify for beginners"],
    useCases: ["Run a B2C and B2B store simultaneously with separate pricing rules","Build a custom storefront in React while keeping BigCommerce as the commerce engine","Expand to international markets with local currencies and tax rules per region"],
    startingPrice: "$39/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-11",
  },
  {
    slug: "woocommerce",
    name: "WooCommerce",
    tagline: "The open-source e-commerce plugin for WordPress",
    description: "WooCommerce is the most installed e-commerce platform in the world, powering 36% of all online stores. As a WordPress plugin, it's completely free and gives unlimited customization with no transaction fees. Thousands of themes and extensions extend its capabilities for every use case imaginable. WooCommerce is ideal for businesses that already have a WordPress site, want maximum control over their store, or need a self-hosted solution. The trade-off is that it requires more technical management than hosted platforms like Shopify.",
    category: "store-builders",
    tags: ["e-commerce", "WordPress", "open source", "free", "self-hosted"],
    url: "https://woocommerce.com",
    pricing: "free",
    featured: true,
    logo: "🟣",
    domain: "woocommerce.com",
    pros: [
      "Free core plugin — no platform fees or transaction fees",
      "Unlimited customization with thousands of themes and plugins",
      "Full data ownership with self-hosted solution",
      "Largest community and developer ecosystem in e-commerce",
    ],
    cons: [
      "Requires WordPress hosting and maintenance",
      "Security updates and backups are your responsibility",
      "Premium extensions can get expensive",
    ],
    useCases: [
      "Add a fully functional online store to an existing WordPress blog or website",
      "Build a niche e-commerce site with completely custom functionality via plugins",
      "Sell digital downloads, subscriptions, or memberships without any platform fees",
    ],
  },
  {
    slug: "squarespace-commerce",
    name: "Squarespace Commerce",
    tagline: "Beautiful online stores with world-class design",
    description: "Squarespace Commerce is the e-commerce solution for brands where visual design is everything. Its award-winning templates are the most beautiful in the industry — and they adapt automatically to any product type, whether you're selling physical goods, digital downloads, or services. Squarespace handles inventory, shipping, taxes, and analytics in one place. It's the preferred platform for jewelry designers, artists, clothing brands, and anyone whose brand identity depends on stunning presentation.",
    category: "store-builders",
    tags: ["e-commerce", "design", "templates", "small business", "creative brands"],
    url: "https://www.squarespace.com",
    pricing: "paid",
    featured: false,
    logo: "⬛",
    domain: "squarespace.com",
    pros: [
      "Most beautiful templates of any e-commerce platform",
      "All-in-one: website, blog, store, and booking in one subscription",
      "No third-party apps needed for most basic e-commerce needs",
      "Excellent for visual brands and creative businesses",
    ],
    cons: [
      "Less flexible than Shopify for complex stores",
      "App ecosystem very limited",
      "Transaction fees on lower plans",
    ],
    useCases: [
      "Launch a stunning jewelry or fashion store that looks like a luxury brand",
      "Sell both physical products and digital downloads from the same storefront",
      "Build a portfolio + shop combo for an artist or photographer",
    ],
  },
  {
    slug: "wix-ecommerce",
    name: "Wix eCommerce",
    tagline: "Drag-and-drop online store builder for beginners",
    description: "Wix eCommerce makes it genuinely easy for anyone to launch an online store, even with zero technical experience. The drag-and-drop editor lets you design any layout, and Wix's AI site builder can generate a complete storefront from a text description. It supports 500+ payment methods and 100+ currencies, making it easy to sell globally. Advanced features include abandoned cart recovery, dropshipping via Modalyst, loyalty programs, and multi-channel selling on Amazon and eBay. Best for small businesses prioritizing ease of use over maximum scalability.",
    category: "store-builders",
    tags: ["e-commerce", "drag-and-drop", "beginners", "AI builder", "small business"],
    url: "https://www.wix.com/ecommerce",
    pricing: "paid",
    featured: false,
    logo: "🌀",
    domain: "wix.com",
    pros: [
      "Easiest drag-and-drop builder — no skills needed",
      "AI-powered site generator creates your store from a description",
      "500+ payment methods across 100+ currencies",
      "Abandoned cart recovery built in",
    ],
    cons: [
      "Not scalable for high-volume stores",
      "Monthly fees higher than WooCommerce at scale",
      "Limited flexibility compared to Shopify or BigCommerce",
    ],
    useCases: [
      "Build a complete online store in an afternoon with no coding experience",
      "Use Wix ADI to generate a store layout from a text description of your business",
      "Recover abandoned carts with automated email sequences built into the platform",
    ],
  },
  {
    slug: "sellfy",
    name: "Sellfy",
    tagline: "The easiest way to sell digital products and subscriptions",
    description: "Sellfy is the simplest e-commerce platform for selling digital products, subscriptions, and print-on-demand merchandise. Unlike Gumroad or Payhip, Sellfy gives you a full storefront — not just a payment page — and handles print-on-demand fulfillment natively. You can sell ebooks, music, software, memberships, video downloads, and physical products with print-on-demand — all from one store. Sellfy's starter plan at $19/month has no transaction fees, making it ideal for creators monetizing a following.",
    category: "store-builders",
    tags: ["digital products", "subscriptions", "creators", "ebooks", "print-on-demand"],
    url: "https://sellfy.com",
    pricing: "paid",
    featured: false,
    logo: "📱",
    domain: "sellfy.com",
    pros: [
      "Native digital + physical + print-on-demand in one store",
      "No transaction fees on any plan",
      "Built-in email marketing for customers",
      "Works well for creators with an existing audience",
    ],
    cons: [
      "Annual revenue caps require plan upgrades",
      "Less powerful than Shopify for physical-first brands",
      "Limited app integrations",
    ],
    useCases: [
      "Sell a course, ebook, and branded merchandise from the same storefront",
      "Create a membership with recurring billing and gated digital content",
      "Launch a print-on-demand store selling your designs on 100+ products",
    ],
  },

  // ── PRINT ON DEMAND ──────────────────────────────────────────────────────
    {
    slug: "printful",
    name: "Printful",
    tagline: "Print-on-demand fulfillment for your brand",
    description: "Printful is the world's leading print-on-demand fulfillment service, used by over 1 million businesses. Upload a design, choose from 340+ products (t-shirts, hoodies, mugs, phone cases, posters, and more), connect your Shopify or Etsy store, and Printful prints and ships every order on demand — with no inventory risk. Products are printed in Printful's own facilities in the US, Europe, Mexico, and Japan, with typical delivery in 2–5 days. Printful handles all customer service related to print quality issues.",
    category: "print-on-demand",
    tags: ["print on demand","dropshipping","custom products","t-shirts","Shopify","Etsy"],
    url: "https://www.printful.com",
    pricing: "freemium",
    featured: true,
    logo: "👕",
    domain: "printful.com",
    pros: ["340+ products including apparel, accessories, and home goods","Own production facilities ensure quality control","Integrates with Shopify, Etsy, WooCommerce, and 20+ platforms","Free to use — only pay when you make a sale","White-label packaging and branded inserts"],
    cons: ["Base prices higher than some competitors, reducing margins","Production time of 2–5 days before shipping","Some niche products not available"],
    useCases: ["Launch a branded merchandise store for your YouTube channel with zero upfront cost","Add a print-on-demand product line to an existing Shopify store in minutes","Sell custom art prints with Printful fulfilling every order automatically"],
    startingPrice: "$24.99/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-11",
  },
    {
    slug: "printify",
    name: "Printify",
    tagline: "Print-on-demand with the best prices through a global network",
    description: "Printify operates differently from Printful — instead of its own facilities, it's a marketplace of 90+ print providers worldwide. This means you can compare prices and shipping times from different printers for the same product and choose the best option. Products range from 900+ items at lower base prices than Printful. Printify's print network across the US, UK, Europe, China, and Australia enables fast local delivery almost everywhere. A Premium plan ($24.99/month) offers up to 20% off all products, significantly improving margins.",
    category: "print-on-demand",
    tags: ["print on demand","dropshipping","custom products","marketplace","margins"],
    url: "https://printify.com",
    pricing: "freemium",
    featured: true,
    logo: "🖨️",
    domain: "printify.com",
    pros: ["900+ products across 90+ print providers","Lower base prices than Printful — better profit margins","Premium plan saves up to 20% on all products","Choose the best local provider for fast delivery in any region"],
    cons: ["Quality varies by print provider — must test each","Less quality control than Printful's owned facilities","Provider stock can run out unexpectedly"],
    useCases: ["Compare 5 different print providers for the same t-shirt and choose the best price","Use a local Australian print provider for Australian customers to reduce delivery time","Upgrade to Premium and increase margins by 20% on your best-selling products"],
    startingPrice: "$24.99/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-11",
  },
  {
    slug: "gelato",
    name: "Gelato",
    tagline: "The most local print-on-demand network in the world",
    description: "Gelato operates a network of 130+ print partners in 32 countries, enabling it to print and ship most orders within the same country as the customer — reducing delivery times to 1–3 days and cutting shipping costs dramatically. It offers 130+ customizable products including wall art, greeting cards, calendars, and apparel. Gelato+'s subscription unlocks premium products and free personalization features. For stores with global customers, Gelato's local production model is a significant competitive advantage over US-centric competitors.",
    category: "print-on-demand",
    tags: ["print on demand", "local production", "wall art", "cards", "fast shipping"],
    url: "https://www.gelato.com",
    pricing: "freemium",
    featured: false,
    logo: "🍦",
    domain: "gelato.com",
    pros: [
      "Print locally in 32 countries — 1–3 day delivery in most markets",
      "Lowest carbon footprint from local production",
      "Strong for wall art, stationery, and cards",
      "Personalization features for unique, made-to-order products",
    ],
    cons: [
      "Smaller product catalog than Printful or Printify",
      "Apparel selection more limited",
      "Premium products locked behind subscription",
    ],
    useCases: [
      "Sell wall art prints globally with 1–3 day local delivery rather than 2-week international shipping",
      "Create a personalized greeting card store where customers add custom messages",
      "Reduce shipping emissions by printing orders in the customer's own country",
    ],
  },

  // ── SHIPPING ─────────────────────────────────────────────────────────────
    {
    slug: "shipstation",
    name: "ShipStation",
    tagline: "The all-in-one shipping solution for e-commerce businesses",
    description: "ShipStation is the shipping platform of choice for serious e-commerce brands, connecting to 100+ sales channels and 70+ carriers. It imports orders from Amazon, Shopify, eBay, Etsy, and dozens more, then lets you batch-print shipping labels at deeply discounted carrier rates — up to 88% off UPS, USPS, DHL, and FedEx. Automation rules automatically select the cheapest carrier for each order based on your criteria. ShipStation's returns portal makes it easy for customers to generate return labels.",
    category: "shipping",
    tags: ["shipping","fulfillment","multi-channel","labels","automation","carriers"],
    url: "https://www.shipstation.com",
    pricing: "paid",
    featured: true,
    logo: "🚢",
    domain: "shipstation.com",
    pros: ["Discounted rates up to 88% off USPS, UPS, DHL, FedEx","100+ sales channel integrations — the most in the industry","Automation rules handle carrier selection and order routing","Branded tracking pages and return portal"],
    cons: ["Plans start at $9.99/month with limited shipments","UI can feel overwhelming for new users","Per-shipment pricing on lower plans adds up"],
    useCases: ["Import all orders from Shopify, Amazon, and Etsy and print all labels in one batch","Set a rule to automatically select the cheapest carrier under $10 for orders under 1 lb","Set up a branded returns portal so customers can generate their own return labels"],
    startingPrice: "$9.99/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-11",
  },
  {
    slug: "shippo",
    name: "Shippo",
    tagline: "Affordable multi-carrier shipping for growing e-commerce brands",
    description: "Shippo is the shipping API and dashboard that gives e-commerce businesses access to discounted rates from USPS, UPS, FedEx, DHL, and 85+ other carriers globally. The Pay As You Go plan (5 cents per label) is ideal for small stores, while monthly plans make sense at higher volumes. Shippo's API is developer-friendly, making it the go-to for custom shipping integrations. Tracking updates, branded tracking pages, and scan-based returns are included on all plans. Integrates with Shopify, Etsy, WooCommerce, and most major platforms.",
    category: "shipping",
    tags: ["shipping", "labels", "API", "USPS", "FedEx", "multi-carrier"],
    url: "https://goshippo.com",
    pricing: "freemium",
    featured: false,
    logo: "📦",
    domain: "goshippo.com",
    pros: [
      "Pay As You Go — just 5¢ per label with no monthly fee",
      "Developer API for custom shipping integrations",
      "85+ carriers including international options",
      "Branded tracking pages on all plans",
    ],
    cons: [
      "Customer support slower than ShipStation",
      "UI less polished than competitors",
      "Some carrier integrations require configuration",
    ],
    useCases: [
      "Print discounted USPS labels with no monthly fee for a low-volume store",
      "Build a custom shipping integration using Shippo's REST API",
      "Offer customers branded tracking emails with your logo and colors",
    ],
  },
  {
    slug: "pirateship",
    name: "PirateShip",
    tagline: "The lowest USPS rates with no monthly fees or markups",
    description: "PirateShip is the most loved shipping platform for small e-commerce businesses shipping primarily within the US via USPS. It offers the absolute lowest USPS rates legally available (Cubic rates, Commercial Plus pricing, and USPS Ground Advantage) with zero monthly fees, zero markup, and zero transaction fees. The interface is refreshingly simple — connect your store, import orders, and print labels. For businesses shipping under 200 packages per month primarily through USPS, PirateShip often beats every competitor on both price and simplicity.",
    category: "shipping",
    tags: ["shipping", "USPS", "low cost", "small business", "no fees"],
    url: "https://www.pirateship.com",
    pricing: "free",
    featured: false,
    logo: "🏴‍☠️",
    domain: "pirateship.com",
    pros: [
      "Lowest USPS rates available — no markup, no monthly fee",
      "Completely free — pay only for postage",
      "Simple, clean interface loved by small businesses",
      "USPS Cubic pricing saves 50–80% on small heavy packages",
    ],
    cons: [
      "USPS only — no UPS, FedEx, or international options",
      "Limited automation compared to ShipStation",
      "Not suitable for high-volume or multi-carrier operations",
    ],
    useCases: [
      "Save 50% on shipping a 5 lb box using USPS Cubic pricing instead of weight-based rates",
      "Import Shopify or Etsy orders and print labels at the cheapest USPS rate in 30 seconds",
      "Ship handmade goods as a solo seller with zero overhead on shipping software",
    ],
  },
  {
    slug: "easyship",
    name: "Easyship",
    tagline: "Global shipping with 250+ carriers from one dashboard",
    description: "Easyship is the most complete multi-carrier global shipping platform, aggregating 250+ couriers including DHL, UPS, FedEx, TNT, and dozens of local carriers for last-mile delivery. Its landed cost calculator automatically calculates and displays duties and taxes at checkout, eliminating surprise fees for international customers. Easyship's dynamic rates feature shows customers the actual shipping cost at checkout based on their location, increasing conversion and reducing disputes. Ideal for brands shipping internationally to multiple markets.",
    category: "shipping",
    tags: ["shipping", "international", "global", "250 carriers", "duties", "customs"],
    url: "https://www.easyship.com",
    pricing: "freemium",
    featured: false,
    logo: "✈️",
    domain: "easyship.com",
    pros: [
      "250+ carriers including local last-mile couriers",
      "Landed cost calculator shows duties and taxes at checkout",
      "Dynamic rates at checkout increase conversion",
      "Automated customs documentation",
    ],
    cons: [
      "Free plan limited to 50 shipments/month",
      "UI can be complex for new international shippers",
      "Rates not always competitive for domestic-only US shipping",
    ],
    useCases: [
      "Show international customers the total landed cost including duties at checkout",
      "Compare 250 courier rates and automatically select the cheapest per order",
      "Generate all customs documents automatically for cross-border shipments",
    ],
  },

  // ── INVENTORY ────────────────────────────────────────────────────────────
    {
    slug: "linnworks",
    name: "Linnworks",
    tagline: "Multi-channel inventory and order management at scale",
    description: "Linnworks is the inventory and order management platform for e-commerce businesses selling across multiple channels. It syncs inventory levels in real time across Amazon, eBay, Shopify, Etsy, and 100+ other platforms — ensuring you never oversell. When an order comes in from any channel, Linnworks routes it to the correct fulfillment center, generates the shipping label, and updates tracking across all platforms. Its analytics show profitability by channel, SKU, and marketplace — giving multi-channel sellers a unified view of their business.",
    category: "inventory",
    tags: ["inventory management","multi-channel","Amazon","eBay","order management"],
    url: "https://www.linnworks.com",
    pricing: "paid",
    featured: true,
    logo: "📊",
    domain: "linnworks.com",
    pros: ["Real-time inventory sync across 100+ sales channels","Multi-warehouse and 3PL support","Profitability reporting by channel and SKU","Automated purchase order creation when stock falls below threshold"],
    cons: ["Pricing is hidden and annual-only, with reports of steep renewal increases under PE owner Marlin Equity","Complex setup for businesses with many SKUs","Customer support primarily via tickets"],
    useCases: ["Sell the same product on Amazon, Shopify, and eBay with one shared inventory pool","Route Amazon orders to a US warehouse and international orders to a UK 3PL automatically","Set reorder points on every SKU and auto-generate purchase orders when stock is low"],
    status: "acquired",
    lastReviewed: "2026-06-11",
  },
    {
    slug: "cin7",
    name: "Cin7",
    tagline: "Inventory management for product businesses that are growing fast",
    description: "Cin7 is the cloud inventory platform for product-based businesses that have outgrown spreadsheets but aren't ready for a full ERP. It handles inventory, sales orders, purchase orders, production, B2B portals, and 700+ integrations. Cin7's built-in EDI (Electronic Data Interchange) module enables selling to major retailers like Walmart and Target without third-party EDI providers. For wholesale brands expanding into retail or e-commerce brands adding wholesale channels, Cin7 handles the complexity elegantly.",
    category: "inventory",
    tags: ["inventory management","B2B","wholesale","EDI","manufacturing","multi-channel"],
    url: "https://www.cin7.com",
    pricing: "paid",
    featured: false,
    logo: "📦",
    domain: "cin7.com",
    pros: ["Built-in EDI for selling to large retailers","B2B wholesale portal included","Manufacturing and assembly tracking","700+ integrations via direct and API connections"],
    cons: ["Starts around $349/month — premium pricing","Complex to set up for businesses with many SKUs and variants","Reporting less intuitive than Linnworks"],
    useCases: ["Manage inventory for a brand selling DTC, wholesale, and on Amazon simultaneously","Process EDI orders from Walmart and Target without a separate EDI provider","Track raw materials and finished goods for a business with light manufacturing"],
    startingPrice: "$349/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-11",
  },
  {
    slug: "skubana",
    name: "Extensiv (Skubana)",
    tagline: "Unified operations for high-volume e-commerce brands",
    description: "Extensiv (formerly Skubana) is the operations platform for high-volume e-commerce brands doing $1M+ in annual sales. It combines order management, inventory, analytics, and 3PL integrations into one platform. Its predictive analytics engine recommends reorder quantities based on velocity and lead times, reducing both stockouts and overstock. Extensiv's open API and pre-built integrations with major 3PLs, FBA, and shipping carriers make it the platform of choice for brands with complex fulfillment operations.",
    category: "inventory",
    tags: ["inventory management", "high volume", "3PL", "FBA", "order management", "analytics"],
    url: "https://www.extensiv.com",
    pricing: "paid",
    featured: false,
    logo: "⚡",
    domain: "extensiv.com",
    pros: [
      "Predictive reorder recommendations reduce stockouts",
      "Best-in-class 3PL and FBA integration",
      "Profitability analytics down to SKU level",
      "Built for $1M+ brands with complex operations",
    ],
    cons: [
      "Enterprise pricing — requires a demo for a quote",
      "Not suitable for businesses under $500K in sales",
      "Onboarding takes several weeks",
    ],
    useCases: [
      "Manage inventory across FBA, a 3PL, and your own warehouse simultaneously",
      "Get AI-powered reorder recommendations based on demand forecasting",
      "See true profit per SKU after COGS, shipping, and fulfillment costs",
    ],
  },

  // ── ANALYTICS ────────────────────────────────────────────────────────────
    {
    slug: "triple-whale",
    name: "Triple Whale",
    tagline: "The e-commerce analytics platform that replaces your spreadsheets",
    description: "Triple Whale is the revenue analytics platform purpose-built for Shopify and DTC brands, providing the unified attribution, customer analytics, and creative reporting that brands need to scale profitably. Its Pixel tracks customer journeys across channels for true multi-touch attribution even in a post-iOS 14 world, and the Summary dashboard surfaces real-time revenue, ROAS, CAC, and AOV at a glance. In May 2026 Triple Whale launched Moby 2, an AI ecommerce operator built on its Context Engine that can generate campaigns and creative, forecast inventory, build landing pages, and take action directly across your marketing stack — pushing the platform toward usage-based pricing.",
    category: "analytics",
    tags: ["e-commerce analytics","Shopify","attribution","ROAS","customer analytics"],
    url: "https://www.triplewhale.com",
    pricing: "paid",
    featured: true,
    logo: "🐋",
    domain: "triplewhale.com",
    pros: ["True multi-touch attribution solves iOS 14 tracking gaps","Real-time P&L dashboard with blended ROAS","Creative analytics shows ROI per ad creative","AI analyst answers business questions in plain English"],
    cons: ["Shopify-only — not for other platforms","Pricing starts at $179/month, and the strongest AI features need a paid Moby AI Pro add-on","Data takes time to train for accurate attribution"],
    useCases: ["See which ad creative drives the most profitable customers, not just clicks","Understand true blended ROAS across Meta, Google, and TikTok in one dashboard","Ask 'What's my best-performing product by LTV?' and get the answer instantly"],
    startingPrice: "$179/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-11",
  },
    {
    slug: "northbeam",
    name: "Northbeam",
    tagline: "Multi-touch attribution for scaling DTC brands",
    description: "Northbeam is the marketing attribution platform for DTC brands that need to understand their true customer acquisition economics. It tracks every touchpoint in the customer journey — including view-through attribution from Meta, YouTube, and TikTok — to show you where customers actually come from, not just where they converted. Media Mix Modeling validates paid media performance against business outcomes, not platform-reported numbers. Used by brands like Vuori, True Classic, and 1847 to make smarter media allocation decisions.",
    category: "analytics",
    tags: ["attribution","DTC","marketing analytics","media mix modeling","customer journey"],
    url: "https://www.northbeam.io",
    pricing: "paid",
    featured: false,
    logo: "🧭",
    domain: "northbeam.io",
    pros: ["Most sophisticated multi-touch attribution in DTC e-commerce","Media Mix Modeling provides platform-agnostic truth","View-through attribution captures the full funnel","Trusted by some of the fastest-growing DTC brands"],
    cons: ["Enterprise pricing requires custom quote","Requires time to train the model accurately","Best for brands spending $50K+/month on ads"],
    useCases: ["Reallocate $50K/month in ad spend based on true attribution rather than platform data","Discover that 40% of conversions are driven by TikTok view-through that Meta doesn't count","Validate whether increasing Meta budget actually lifts total revenue or just shifts credit"],
    startingPrice: "$1,500/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-11",
  },
    {
    slug: "lifetimely",
    name: "Lifetimely",
    tagline: "Customer lifetime value analytics for Shopify brands",
    description: "Lifetimely is the LTV and profitability analytics platform for Shopify brands, now part of the AMP app suite (branded 'Lifetimely LTV & Profit by AMP'). It calculates true Customer Lifetime Value, cohort retention, and purchase behavior by acquisition channel — showing which customers are actually profitable over time, not just at first purchase. Its P&L dashboard combines Shopify (and now Amazon) revenue with COGS, shipping costs, ad spend, and subscription fees to show real profit. Lifetimely's benchmarks compare your metrics against other brands in your category for added context.",
    category: "analytics",
    tags: ["LTV","customer analytics","Shopify","profitability","cohort analysis"],
    url: "https://lifetimely.io",
    pricing: "paid",
    featured: false,
    logo: "📊",
    domain: "lifetimely.io",
    pros: ["True LTV calculation by acquisition channel","Cohort analysis shows which months generate best customers","P&L dashboard shows real profit including all costs","Industry benchmarks for context"],
    cons: ["Shopify-only","Learning curve to interpret cohort data","Some features require connecting ad accounts manually"],
    useCases: ["Discover that customers from SEO have 3x higher LTV than customers from Meta","Build a P&L that includes ad spend, COGS, and shipping to see true profitability","Identify which product is best at generating repeat purchases"],
    status: "acquired",
    lastReviewed: "2026-06-11",
  },

  // ── DROPSHIPPING ─────────────────────────────────────────────────────────
    {
    slug: "spocket",
    name: "Spocket",
    tagline: "Dropship from US and EU suppliers for fast delivery",
    description: "Spocket is the dropshipping marketplace focused on high-quality products from suppliers in the US and EU, enabling 2–5 day delivery times that competitors sourcing from China cannot match. Its 100,000+ products span fashion, beauty, home goods, electronics, and more. The branded invoicing feature lets you add your logo and a custom message to every shipment, maintaining your brand experience. Spocket integrates with Shopify, WooCommerce, BigCommerce, and Wix, and suppliers are vetted for quality and reliability.",
    category: "dropshipping",
    tags: ["dropshipping","US suppliers","EU suppliers","fast shipping","Shopify"],
    url: "https://www.spocket.co",
    pricing: "paid",
    featured: true,
    logo: "🌟",
    domain: "spocket.co",
    pros: ["US and EU suppliers — 2–5 day delivery beats AliExpress","Branded invoicing maintains your brand identity","High product quality from vetted suppliers","One-click product import to Shopify or WooCommerce"],
    cons: ["Higher product costs than AliExpress-based alternatives","No free plan — 14-day trial only, then plans from $39.99/month","Supplier stock can be unreliable"],
    useCases: ["Build a premium dropshipping store offering 3-day US delivery without holding inventory","Import 50 vetted US products to your Shopify store in under an hour","Send orders with your brand's invoice and thank-you message in every package"],
    startingPrice: "$39.99/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-11",
  },
    {
    slug: "dsers",
    name: "DSers",
    tagline: "The official AliExpress dropshipping tool by Shopify",
    description: "DSers is the official AliExpress dropshipping solution endorsed by Shopify, replacing the discontinued Oberlo. It lets you import products from AliExpress to your store and fulfill hundreds of orders simultaneously with a few clicks — a massive time-saver for high-volume dropshippers. Its Supplier Optimizer automatically finds the cheapest AliExpress supplier for any product, and the Bundle feature lets you create multi-product bundles or variants. DSers handles order tracking updates and syncs them back to your store and customers automatically.",
    category: "dropshipping",
    tags: ["dropshipping","AliExpress","Shopify","bulk ordering","automation"],
    url: "https://www.dsers.com",
    pricing: "freemium",
    featured: false,
    logo: "🔗",
    domain: "dsers.com",
    pros: ["Official Shopify-endorsed Oberlo replacement","Place hundreds of AliExpress orders in minutes","Supplier Optimizer finds cheapest source per product","Free plan supports 3 stores and 3,000 products"],
    cons: ["AliExpress shipping can take 2–4 weeks to US","Requires constant monitoring for supplier stock issues","Customer service expectations must be managed carefully"],
    useCases: ["Import 100 winning products from AliExpress to your store in one session","Fulfill 300 orders simultaneously with 3 clicks instead of one by one","Switch a product to a cheaper AliExpress supplier without changing the product page"],
    startingPrice: "$19.90/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-11",
  },
  {
    slug: "zendrop",
    name: "Zendrop",
    tagline: "US-based dropshipping fulfillment for faster delivery",
    description: "Zendrop bridges the gap between AliExpress-style product variety and US-based Spocket-style delivery speeds. It has a fulfillment center in the US that stocks winning products, enabling 3–5 day US delivery on its most popular inventory. For custom branded packaging, private labeling, and subscription boxes, Zendrop's brand-building features are unmatched in the dropshipping space. The Auto-fulfillment feature processes orders without manual input, and the winning product database helps you find trending products before they peak.",
    category: "dropshipping",
    tags: ["dropshipping", "US fulfillment", "private label", "branded packaging", "automation"],
    url: "https://zendrop.com",
    pricing: "freemium",
    featured: false,
    logo: "💧",
    domain: "zendrop.com",
    pros: [
      "US fulfillment center for 3–5 day domestic delivery",
      "Private label and custom branded packaging",
      "Trending product database with winning product research",
      "Auto-fulfillment runs without manual order processing",
    ],
    cons: [
      "US-stocked inventory is more limited than AliExpress",
      "Pro plan at $49/month required for premium features",
      "Some products still ship from China with longer lead times",
    ],
    useCases: [
      "Build a premium dropshipping brand with custom packaging and a US delivery promise",
      "Find trending products early using Zendrop's winning product feed",
      "Set up auto-fulfillment so every new order ships automatically without manual input",
    ],
  },
  {
    slug: "b2b-supplier-hub",
    name: "B2B Supplier Hub",
    tagline: "Find verified wholesale distributors, stock levels and prices by brand, product or UPC",
    description: "B2B Supplier Hub helps Amazon wholesale sellers and online resellers find which distributors carry a product, along with stock, minimum orders and wholesale cost ranges, before paying anything. You pay to unlock a specific supplier's contact details, and a Chrome extension shows the distributors behind Amazon listings as you browse.",
    category: "dropshipping",
    tags: ["wholesale","sourcing","amazon-fba","suppliers","chrome-extension"],
    url: "https://b2bsupplierhub.com",
    pricing: "paid",
    featured: false,
    logo: "🏭",
    domain: "b2bsupplierhub.com",
    pros: [
          "Stock, price range and data freshness visible before you unlock a supplier",
          "Search by UPC, MPN, brand or keyword",
          "Target Price calculation accounts for Amazon fees and shipping",
          "Unlocked suppliers stay accessible even after cancelling"
    ],
    cons: [
          "Plans start at $99/month with only a few supplier unlocks",
          "Extra unlocks cost $100 each",
          "Card required to start the 14-day trial"
    ],
    useCases: [
          "Amazon wholesale sellers sourcing new brands",
          "Online resellers comparing distributors on stock and minimum order",
          "Small retail buyers looking for authorized suppliers"
    ],
  },
  {
    slug: "productlair",
    name: "ProductLair",
    tagline: "Curated dropshipping product research and launch plans for Shopify sellers",
    description: "ProductLair helps Shopify dropshippers decide which products to test, combining curated products, supplier costs, profit calculations, scoring and competitor analysis. Higher tiers add Shopify product copy, ad scripts and a four-week launch plan. It favors a smaller hand-picked catalog over the data overload of big ad-spy databases.",
    category: "dropshipping",
    tags: ["product research","shopify","dropshipping","winning products","launch plan"],
    url: "https://productlair.com/",
    pricing: "paid",
    featured: false,
    logo: "🦁",
    domain: "productlair.com",
    pros: [
          "Curated picks instead of overwhelming ad-spy data",
          "Profit, break-even ROAS and risk scoring",
          "Launch plans with copy and ad scripts on higher tiers",
          "Free calculators and public research pages"
    ],
    cons: [
          "Smaller product catalog than large spy tools",
          "Launch features locked to higher tiers",
          "No research tool can guarantee a product will sell"
    ],
    useCases: [
          "New dropshippers choosing a first product to test",
          "Shopify sellers validating margins before running ads",
          "Planning a structured four-week product launch"
    ],
  },
  {
    slug: "mcfly-analytics",
    name: "Mcfly Analytics",
    tagline: "Shopify LTV, cohorts and multi-year sales built from your own order data",
    description: "Mcfly Analytics is an embedded Shopify app that reads your store's own orders, with no tracking pixel or ad connectors, so its numbers reconcile with Shopify. It reports customer LTV at 30/90/365 days by first-order month, cohort retention, multi-year daily sales comparisons, true return rates and a bot-filtered funnel. It deliberately skips profit/COGS and ad attribution, making it a focused retention and LTV tool rather than a full profit dashboard.",
    category: "analytics",
    tags: ["shopify","ltv","cohort analysis","retention","sales reporting"],
    url: "https://mcflyanalytics.com",
    pricing: "paid",
    featured: false,
    logo: "📈",
    domain: "mcflyanalytics.com",
    pros: [
          "Numbers match Shopify because they come straight from order data",
          "LTV at 30/90/365 days grouped by first-order month",
          "Compare up to five years of daily sales side by side",
          "Every feature included on every plan"
    ],
    cons: [
          "No profit, COGS or ad attribution reporting",
          "Shopify-only",
          "New app with few reviews so far"
    ],
    useCases: [
          "Tracking customer lifetime value by acquisition cohort",
          "Comparing seasonal sales across multiple years",
          "Monitoring true return rates and repeat purchase behavior"
    ],
  },
  {
    slug: "bestprintondemand",
    name: "BestPrintOnDemand",
    tagline: "Compare print-on-demand suppliers by real print and shipping cost",
    description: "BestPrintOnDemand is a free cost comparison for print-on-demand sellers, showing what Printful, Printify, Gelato and other suppliers charge to print and ship products in the US. Prices are sourced and dated, and a profit estimator factors in Etsy, Shopify, Amazon or eBay fees at your selling price. The site earns from disclosed supplier affiliate links and sells an optional paid launch kit, so treat its recommendations as a starting point and order samples yourself.",
    category: "print-on-demand",
    tags: ["print on demand","supplier comparison","pricing","profit calculator","etsy"],
    url: "https://bestprintondemand.co/",
    pricing: "free",
    featured: false,
    logo: "👕",
    domain: "bestprintondemand.co",
    pros: [
          "Free like-for-like cost comparison across a dozen suppliers",
          "Every price is sourced and dated",
          "Profit estimator includes marketplace fees",
          "Affiliate relationships are disclosed"
    ],
    cons: [
          "US print and shipping costs only",
          "Earns affiliate commission from the suppliers it compares",
          "Compares cost, not print quality or delivery reliability"
    ],
    useCases: [
          "Finding the cheapest supplier for a specific product",
          "Estimating margin on Etsy or Shopify before listing",
          "Shortlisting print-on-demand suppliers to sample"
    ],
  },
  {
    slug: "vinted-fee-calculator",
    name: "Vinted Fee Calculator",
    tagline: "Free fee and profit calculators for Vinted, Depop, Poshmark, Mercari and eBay sellers",
    description: "Vinted Fee Calculator is a free set of marketplace fee calculators for resellers, covering Vinted across the UK, US, France, Germany and Spain plus Depop, Poshmark, Mercari, TikTok Shop, Whatnot and eBay UK. It shows seller payout and buyer total, compares profit across platforms and works backward to a break-even price. Fee schedules are dated and source-linked, though some figures rely on secondary reporting, so confirm against the marketplace before pricing high-value items.",
    category: "analytics",
    tags: ["fee calculator","reselling","vinted","profit calculator","marketplaces"],
    url: "https://vintedfeecalculator.com/",
    pricing: "free",
    featured: false,
    logo: "🧮",
    domain: "vintedfeecalculator.com",
    pros: [
          "Completely free with no account needed",
          "Covers seven resale marketplaces in one place",
          "Cross-platform profit comparison and break-even calculator",
          "Fee schedules are dated with source links"
    ],
    cons: [
          "Some fee figures come from secondary sources rather than official pages",
          "Calculators only, with no listing or inventory features",
          "Independent site, so fee changes may lag the marketplaces"
    ],
    useCases: [
          "Working out net payout before listing an item",
          "Choosing which marketplace gives the best margin",
          "Setting a minimum price that still breaks even"
    ],
  },
  {
    slug: "jst-fulfill",
    name: "JST Fulfill",
    tagline: "Product sourcing, quality checks and order fulfillment for Shopify sellers",
    description: "JST Fulfill is a sourcing and fulfillment agent for Shopify and ecommerce sellers, shipping from warehouses in China and the US. It handles product sourcing, quality checks, custom packaging, blind dropshipping and tracking, with orders synced from your store. There is no monthly platform fee, and product and shipping costs are quoted per order.",
    category: "dropshipping",
    tags: ["dropshipping","fulfillment","product sourcing","shopify","print on demand"],
    url: "https://jstfulfill.com/",
    pricing: "paid",
    featured: false,
    logo: "📦",
    domain: "jstfulfill.com",
    pros: [
          "No monthly platform fee",
          "Sourcing and quality checks in the same service",
          "Warehouses in both China and the US",
          "Order sync through a Shopify app"
    ],
    cons: [
          "Costs are quoted rather than published",
          "The Shopify app is new, with no reviews yet",
          "Delivery from China can be slower than local suppliers"
    ],
    useCases: [
          "Dropshipper replacing marketplace suppliers",
          "Shopify seller adding custom packaging",
          "Store owner testing products without holding stock"
    ],
  },
  {
    slug: "cartrevival",
    name: "CartRevival",
    tagline: "Free abandoned cart recovery for WooCommerce by email and WhatsApp",
    description: "CartRevival is an open-source WooCommerce plugin that shows carts as they fill and follows up on the ones left behind. The free core includes a three-step recovery email series, exit-intent and early-capture popups, and a WhatsApp reminder. An optional Pro add-on, at $6 a month or $99.99 for life, extends the WhatsApp sequence.",
    category: "analytics",
    tags: ["woocommerce","abandoned cart","wordpress plugin","email recovery","whatsapp","open source"],
    url: "https://cartrevival.com",
    pricing: "freemium",
    featured: false,
    logo: "🛒",
    domain: "cartrevival.com",
    pros: [
          "Free core with no cart limits",
          "Three-step recovery emails included",
          "Open source and listed on WordPress.org",
          "Lifetime option for the Pro add-on"
    ],
    cons: [
          "Small user base, with about 40 active installs",
          "Free WhatsApp use is limited to one reminder",
          "WooCommerce only"
    ],
    useCases: [
          "Small WooCommerce store recovering lost sales",
          "Shop owner seeing live carts in the dashboard",
          "Merchant adding WhatsApp follow-up to email"
    ],
  },
  {
    slug: "roas-compare",
    name: "ROAS Compare",
    tagline: "Free break-even ROAS calculator for comparing pricing scenarios",
    description: "ROAS Compare helps ecommerce sellers work out how much they can afford to spend on ads before losing money on an order. Enter revenue, product, shipping and payment costs to see break-even ROAS, contribution margin and maximum cost per acquisition across up to three scenarios. It is free, needs no account and exports to CSV.",
    category: "analytics",
    tags: ["roas","break-even calculator","ecommerce margins","cpa","ad budget","free tool"],
    url: "https://roascompare.com/",
    pricing: "free",
    featured: false,
    logo: "⚖️",
    domain: "roascompare.com",
    pros: [
          "Free with no account",
          "Compares up to three pricing scenarios",
          "Inputs stay in your browser",
          "CSV and print export"
    ],
    cons: [
          "Figures are entered by hand",
          "No connection to stores or ad platforms",
          "Shows cost thresholds, not campaign forecasts"
    ],
    useCases: [
          "Checking whether a discount leaves room for ads",
          "Setting a target CPA before launch",
          "Comparing the effect of supplier price changes"
    ],
  },
  {
    slug: "bl-country-blocker",
    name: "BL Country Blocker",
    tagline: "Block or redirect online store visitors by country",
    description: "BL Country Blocker lets store owners block visitors from chosen countries or send them to another page. It works with Shopify, Wix, Ecwid and Shoper, and rules are managed from a dashboard with a custom message for blocked visitors. On Shopify, one country is free, three cost $2.99 a month and unlimited countries cost $4.99.",
    category: "store-builders",
    tags: ["shopify app","country blocking","geo redirect","wix","ecwid"],
    url: "https://backlip.com/product/bl-country-blocker/",
    pricing: "freemium",
    featured: false,
    logo: "🚧",
    domain: "backlip.com",
    pros: [
          "Free plan for one country",
          "Redirects as well as blocks",
          "Low price for unlimited countries",
          "Works on several store platforms"
    ],
    cons: [
          "IP location can be wrong, and a VPN can get around it",
          "Not a security firewall",
          "Only a handful of Shopify reviews"
    ],
    useCases: [
          "Store that cannot ship to certain countries",
          "Sending visitors to a regional storefront",
          "Showing a notice where a product is not sold"
    ],
  },
  {
    slug: "bl-bulk-product-image-uploader",
    name: "BL Bulk Product Image Uploader",
    tagline: "Match and upload product images in bulk by SKU, product ID or handle",
    description: "BL Bulk Product Image Uploader matches image filenames to products by SKU, ID or handle, then uploads them in one pass. It supports JPEG, PNG, GIF and WebP files and is available for Shopify, with versions listed for other store platforms. The free Shopify plan covers 30 images, and unlimited use costs $3.99 a month.",
    category: "inventory",
    tags: ["shopify app","product images","bulk upload","sku","catalog management"],
    url: "https://backlip.com/product/bl-bulk-product-image-uploader-smart-batch-image-upload-tool-for-shopify/",
    pricing: "freemium",
    featured: false,
    logo: "🏷️",
    domain: "backlip.com",
    pros: [
          "Matches images by SKU, ID or handle",
          "Unlimited plan costs $3.99 a month",
          "Supports common image formats",
          "Drag-and-drop upload on Shopify"
    ],
    cons: [
          "Free plan stops at 30 images",
          "Depends on consistent file names",
          "Few reviews, and features vary by platform"
    ],
    useCases: [
          "Adding photos to a new product catalog",
          "Replacing images after a reshoot",
          "Moving a store to a new platform"
    ],
  },
  {
    slug: "canweship",
    name: "CanWeShip",
    tagline: "Check whether USPS, UPS or FedEx will carry a product before you ship it",
    description: "CanWeShip explains carrier rules for everyday items such as laptops, perfume, nail polish and food. Each page compares USPS, UPS and FedEx for shipments within the lower 48 states and links to official sources. It is a planning guide, not approval to ship, so confirm regulated items with the carrier.",
    category: "shipping",
    tags: ["shipping rules","usps","ups","fedex","hazardous materials"],
    url: "https://canweship.com/can-i-ship/",
    pricing: "free",
    featured: false,
    logo: "📮",
    domain: "canweship.com",
    pros: [
          "Compares three carriers on one page",
          "Covers common problem items such as batteries",
          "Links to official carrier rules",
          "Free to use"
    ],
    cons: [
          "Focused on the lower 48 US states",
          "Not a replacement for carrier approval",
          "Does not create labels or quote prices"
    ],
    useCases: [
          "Seller checking how to ship a used phone",
          "Finding out why perfume needs ground shipping",
          "Preparing to send food as a gift"
    ],
  },
];
