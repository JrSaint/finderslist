export type DesignCategory =
  | "ui-design"
  | "graphic-design"
  | "prototyping"
  | "motion"
  | "asset-management";

export interface DesignTool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: DesignCategory;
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

export const DESIGN_CATEGORIES: Record<DesignCategory, { label: string; emoji: string; description: string; gradient: string; guide?: string }> = {
  "ui-design": { label: "UI/UX Design", emoji: "🎨", description: "Interface design tools for creating digital products, apps, and websites.", gradient: "from-fuchsia-600/30 to-pink-800/40", guide: "UI/UX design tools are purpose-built for creating digital product interfaces with components, design systems, and developer handoff capabilities. They serve product designers, UX researchers, and frontend teams building apps and websites that need to maintain consistency across screens. Figma has become the industry standard, but evaluate whether your team needs its specific collaboration model or if alternatives better fit your workflow." },
  "graphic-design": { label: "Graphic Design", emoji: "✏️", description: "Visual design tools for branding, marketing materials, and digital artwork.", gradient: "from-pink-600/30 to-fuchsia-800/40", guide: "Graphic design tools handle branding, marketing collateral, social media graphics, and print materials with advanced typography and illustration capabilities. They serve marketing teams, brand designers, and freelancers who produce a high volume of visual assets across digital and print formats. Consider whether you need professional vector tools like Illustrator or if a template-driven platform like Canva better matches your team's skill level." },
  "prototyping": { label: "Prototyping", emoji: "🖱️", description: "Create interactive mockups and user flows to test designs before development.", gradient: "from-fuchsia-700/30 to-purple-800/40", guide: "Prototyping tools create interactive, clickable mockups that simulate the real user experience before any code is written. They are essential for UX teams conducting usability testing and for stakeholder presentations that require more than static screens. Dedicated prototyping tools are only necessary when you need advanced micro-interactions or sensor-based prototypes beyond what Figma's built-in prototyping provides." },
  "motion": { label: "Motion & Animation", emoji: "🎬", description: "Tools for creating animated graphics, motion design, and interactive animations.", gradient: "from-purple-600/30 to-fuchsia-800/40", guide: "Motion and animation tools create animated graphics, transitions, explainer videos, and interactive visual effects for web and video content. They serve motion designers, video producers, and marketing teams who need animated content for social media, product launches, or UI animations. Evaluate whether you need timeline-based animation control or code-driven animation libraries depending on whether the output is for video or interactive web use." },
  "asset-management": { label: "Asset Management", emoji: "📁", description: "Manage, organize, and share brand assets and design system components.", gradient: "from-fuchsia-600/30 to-violet-800/40", guide: "Design asset management tools organize logos, icons, brand guidelines, and design system components in a central library accessible to designers and non-designers alike. They are critical for teams managing large brand asset libraries across multiple products or regions where consistency and quick access matter. Look for version control, usage analytics, and integrations with your design tools so assets stay in sync automatically." },
};

export const DESIGN_EDITORIAL = {
  title: "How to Choose the Right Design Tool in 2026",
  intro: `Design tools are the foundation of every digital product, brand identity, and marketing campaign. Whether you are a UI/UX designer building app interfaces, a graphic designer creating brand assets, or a motion designer producing animated content, the tool you choose shapes your workflow, collaboration capabilities, and output quality. The design tool landscape has consolidated significantly, with a few dominant platforms defining industry standards while specialized tools serve niche workflows.\n\nThe most important shift in design tooling has been the move to browser-based, real-time collaboration. Figma pioneered this approach and it has become the expectation -- designers, developers, and stakeholders working simultaneously in the same file. This eliminates version conflicts, reduces handoff friction, and keeps everyone aligned on the latest designs. Tools that require desktop-only workflows or manual file sharing are increasingly being replaced.\n\nBeyond UI design, the broader ecosystem includes graphic design tools for marketing and branding, prototyping platforms for creating interactive demos, motion design software for animations and video, and asset management systems for organizing design libraries at scale. Many teams use multiple tools across these categories, so integration between them matters as much as individual feature sets.`,
  buyerGuide: [
    "Prioritize real-time collaboration -- any tool that requires manual file syncing or version management creates friction that slows the entire team down.",
    "Evaluate the developer handoff experience -- the best design tools provide engineers with ready-to-use CSS, spacing values, and asset exports without requiring separate handoff tools.",
    "Check the component and design system capabilities -- reusable components with properties and variants are essential for maintaining consistency across large products.",
    "Consider the plugin and template ecosystem -- a vibrant community of plugins, UI kits, and templates accelerates common tasks and extends the tool's capabilities.",
    "Assess pricing at your team's scale -- per-editor pricing models can become expensive for large teams, so compare the cost of editors versus free viewer seats across platforms.",
  ],
  faq: [
    {
      question: "Is Figma the only design tool teams should consider?",
      answer: "Figma is the industry standard for UI/UX design and the default choice for most product teams. However, tools like Adobe Illustrator remain superior for complex vector illustration, After Effects dominates motion design, and Canva serves non-designers who need quick marketing materials. The best tool depends on your specific use case.",
    },
    {
      question: "Do I need separate tools for design and prototyping?",
      answer: "Most modern design tools like Figma include built-in prototyping for basic interactions and screen flows. Dedicated prototyping tools like ProtoPie or Principle are only necessary if you need advanced micro-interactions, sensor-based prototypes, or high-fidelity animations that go beyond click-through demos.",
    },
    {
      question: "How should a design team organize its asset library?",
      answer: "Start with a single source of truth for your design system, hosted in your primary design tool with well-named components, consistent naming conventions, and version history. Use a digital asset management platform only when your library grows beyond what your design tool can handle, or when non-design teams need access to brand assets.",
    },
  ],
};

export const DESIGN_TOOLS: DesignTool[] = [
  // ── UI/UX DESIGN ──────────────────────────────────────────────────────────
  {
    slug: "figma",
    name: "Figma",
    tagline: "The industry standard collaborative interface design tool",
    description: "Figma won the design tool market by being the first truly browser-based collaborative design tool. In 2016, it was a curiosity. By 2023, Adobe's $20 billion acquisition attempt was blocked by regulators because Figma had become the standard. The browser-based approach means designers and engineers work in the same file simultaneously — no version conflicts, no handoff exports required. Components with properties create reusable, consistent design systems. Auto Layout enables responsive frames that grow and shrink like CSS flexbox. Dev Mode gives engineers a read-only view with CSS code snippets for every layer. The Figma Community has thousands of free templates, icons, and UI kits. The free tier includes 3 projects and unlimited collaborators on free files. Paid plans start at $12/editor/month. Figma Slides, Figjam, and Config conference have expanded the ecosystem. Compare to Sketch (Mac only, not collaborative), Adobe XD (discontinued), Framer (more code-focused). Best for: product design teams building digital products — Figma is the industry default with no serious challenger.",
    category: "ui-design",
    tags: ["ui design", "collaboration", "design systems", "components", "developer handoff"],
    url: "https://www.figma.com",
    pricing: "freemium",
    featured: true,
    logo: "🎨",
    domain: "figma.com",
    pros: [
      "Real-time collaboration — multiple designers work simultaneously in one file",
      "Component library with properties creates reusable design systems",
      "Auto Layout makes responsive designs that mirror CSS behavior",
      "Dev Mode generates CSS/iOS/Android code for developers",
      "Massive community of free templates, icons, and UI kits",
    ],
    cons: [
      "Requires internet connection — offline support limited",
      "Can slow down on very large files with many frames",
      "Paid plans required for team projects ($12/editor/month)",
      "Adobe acquisition concerns created uncertainty (blocked by EU regulators)",
    ],
    useCases: [
      "A product team designs, prototypes, and hands off a mobile app entirely in Figma without any other tools",
      "A designer in the US and a developer in Europe work simultaneously on the same screen design",
      "An engineering team uses Dev Mode to extract exact CSS values, spacing, and assets without asking the designer",
      "A design system team builds a shared component library used by 10 product teams",
    ],
  },
  {
    slug: "sketch",
    name: "Sketch",
    tagline: "The Mac-native UI design tool that pioneered component-based design",
    description: "Sketch pioneered the modern UI design workflow before Figma displaced it. The Mac-native app is still faster than Figma for local files. Symbols (Sketch's components) and styles create consistent designs. Sketch for Teams added cloud collaboration. The plugin ecosystem remains extensive. Pricing: $9/month for individuals, $9/editor/month for teams. Sketch is now Mac-only with a web viewer for collaborators. Compare to Figma (better collaboration, cross-platform), Adobe XD (discontinued). Best for: solo Mac-based designers who learned Sketch before Figma's dominance and have invested in the Sketch workflow.",
    category: "ui-design",
    tags: ["mac design", "symbols", "ui design", "design systems"],
    url: "https://www.sketch.com",
    pricing: "paid",
    featured: false,
    logo: "💎",
    domain: "sketch.com",
    pros: [
      "Mac-native performance superior to browser-based Figma for local work",
      "Extensive plugin ecosystem with years of tooling",
      "Familiar workflow for designers who learned the industry on Sketch",
    ],
    cons: [
      "Mac-only — not available on Windows or Linux",
      "Collaboration less seamless than Figma",
      "Market share declining significantly since Figma's rise",
    ],
    useCases: [
      "A seasoned designer prefers Sketch's local file performance for complex design systems",
      "A small studio uses Sketch's plugin ecosystem for specialized design workflows",
    ],
  },
  {
    slug: "adobe-xd",
    name: "Adobe XD",
    tagline: "Adobe's UX design and prototyping tool with Creative Cloud integration",
    description: "Adobe XD was Adobe's response to Sketch and Figma. The tool had strong Creative Cloud integration — assets from Photoshop and Illustrator flowed naturally into XD designs. The prototyping features with animated transitions were best-in-class. However, Adobe's acquisition of Figma (blocked by regulators) signaled the end for XD — Adobe announced it would discontinue new XD development. Existing projects can still be opened, but the platform is no longer actively developed. For historical reference, XD's repeat grid feature for creating lists of items was genuinely innovative. Not recommended for new projects.",
    category: "ui-design",
    tags: ["adobe creative cloud", "ux design", "prototyping", "discontinued"],
    url: "https://www.adobe.com/products/xd.html",
    pricing: "freemium",
    featured: false,
    logo: "🔷",
    domain: "adobe.com",
    pros: [
      "Deep Adobe Creative Cloud integration",
      "Strong prototyping with animated transitions",
      "Repeat Grid for rapid list design",
    ],
    cons: [
      "Adobe discontinued active development — not suitable for new projects",
      "Moving to Figma is recommended for teams still on XD",
    ],
    useCases: [
      "Teams with existing XD projects migrating files to Figma",
    ],
  },
  {
    slug: "framer",
    name: "Framer",
    tagline: "Design and publish production websites with powerful interactions and CMS",
    description: "Framer has evolved from a prototyping tool into a full website builder for designers. The interface design experience is similar to Figma, but clicking publish deploys a production website — not just a prototype. The built-in CMS handles dynamic content. Interactions and animations in Framer are more powerful than Figma's static prototypes. The component library can include real React code components alongside visual design components. Framer's AI Site feature generates a website from a text prompt. Compare to Webflow (better CMS, less design flexibility), Figma (design-only, no publish). Best for: designers who want to build and publish real websites without engineers.",
    category: "ui-design",
    tags: ["website builder", "interactions", "design to code", "cms", "ai design"],
    url: "https://www.framer.com",
    pricing: "freemium",
    featured: false,
    logo: "🖼️",
    domain: "framer.com",
    pros: [
      "Design and publish a real website — no separate hosting tool",
      "Production-quality interactions and animations",
      "Real React components alongside visual design",
      "AI website generation from text prompts",
    ],
    cons: [
      "Less powerful CMS than Webflow for complex content structures",
      "Hosting costs add to total expense",
      "Learning curve for designers unfamiliar with web concepts",
    ],
    useCases: [
      "A designer builds a portfolio site in Framer and publishes it without a developer",
      "A startup creates an animated marketing site with Framer's advanced interactions",
    ],
  },
  {
    slug: "penpot",
    name: "Penpot",
    tagline: "Free open-source design tool built on web standards — self-hostable Figma alternative",
    description: "Penpot is an open-source design and prototyping tool that runs in the browser and stores designs as SVG — web standards, not proprietary formats. The self-hosted option gives organizations complete data control. The interface is familiar to Figma users. Components and shared libraries work similarly to Figma. Grid layouts follow CSS Grid standards. Free and open source with a hosted version at penpot.app. Compare to Figma (more polished, proprietary), Sketch (Mac only, paid). Best for: privacy-conscious organizations and teams that need a fully open-source, self-hostable design tool.",
    category: "ui-design",
    tags: ["open source design", "self-hosted", "figma alternative", "svg", "privacy"],
    url: "https://penpot.app",
    pricing: "free",
    featured: false,
    logo: "🐧",
    domain: "penpot.app",
    pros: [
      "100% open source — no vendor lock-in",
      "Self-hostable for complete data sovereignty",
      "SVG-based designs using web standards",
      "Real-time collaboration on self-hosted instance",
    ],
    cons: [
      "Less polished than Figma — some UX rough edges",
      "Plugin ecosystem far smaller than Figma",
      "Requires infrastructure management for self-hosted deployment",
    ],
    useCases: [
      "A European company self-hosts Penpot to meet GDPR requirements for design files",
      "An open source project designs UI without paying for Figma licenses",
    ],
  },
    {
    slug: "uizard",
    name: "Uizard by Miro",
    tagline: "AI-powered design tool that turns sketches and wireframes into UI mockups",
    description: "Uizard uses AI to accelerate UI design ideation. Autodesigner generates a complete UI from a text description. Screenshot Scanner converts any app screenshot into an editable Uizard design. Hand-drawn sketch import turns paper wireframes into digital mockups. The component library covers mobile, web, and desktop patterns. Pricing: free for 3 projects, paid from $12/month. Uizard was acquired by Miro in 2024 and now operates as Uizard by Miro within Miro's product suite. Best for: product managers, entrepreneurs, and non-designers who need to create UI mockups quickly for validation.",
    category: "ui-design",
    tags: ["ai design","wireframing","mockups","sketch to ui","rapid prototyping"],
    url: "https://uizard.io",
    pricing: "freemium",
    featured: false,
    logo: "🤖",
    domain: "uizard.io",
    pros: ["AI generates UI from text descriptions in seconds","Converts screenshots to editable designs","Accessible to non-designers and product managers","Fast mockup creation for validation"],
    cons: ["Output requires significant refinement for production use","Less powerful than Figma for detailed design work"],
    useCases: ["A founder creates app mockups for investor presentations without hiring a designer","A PM converts a competitor's screenshot into an editable wireframe for feature analysis"],
    status: "acquired",
    lastReviewed: "2026-06-15",
  },
  {
    slug: "miro",
    name: "Miro",
    tagline: "Online collaborative whiteboard for brainstorming, diagramming, and design workshops",
    description: "Miro is the world's most popular online whiteboard platform, used by 60 million users for brainstorming, design workshops, customer journey mapping, and sprint retrospectives. The infinite canvas hosts sticky notes, mind maps, diagrams, wireframes, and embedded files simultaneously. Templates for design sprints, user story mapping, and affinity diagrams get teams started quickly. The free plan allows 3 editable boards with unlimited collaborators. Paid plans start at $8/member/month. Compare to Figjam (design-focused whiteboard from Figma), Mural (similar positioning). Best for: distributed teams who need a flexible collaboration canvas for workshops and ideation.",
    category: "ui-design",
    tags: ["whiteboard", "brainstorming", "collaboration", "design sprint", "remote workshops"],
    url: "https://miro.com",
    pricing: "freemium",
    featured: false,
    logo: "🟡",
    domain: "miro.com",
    pros: [
      "60M users — the most established online whiteboard platform",
      "Template library for design sprints, retrospectives, and mapping",
      "Real-time collaboration with unlimited participants",
      "Embeds Figma, Confluence, Google Docs, and more",
    ],
    cons: [
      "$8/user/month adds up for large teams",
      "Can become cluttered — boards require discipline to maintain",
      "Not designed for pixel-perfect UI design",
    ],
    useCases: [
      "A distributed product team runs a 2-day design sprint across time zones in Miro",
      "A UX researcher synthesizes 50 user interview sticky notes into themes",
      "A team maps a customer journey from awareness to purchase in a shared Miro board",
    ],
  },
  {
    slug: "whimsical",
    name: "Whimsical",
    tagline: "Fast, beautiful wireframing and diagramming for product teams",
    description: "Whimsical creates beautiful wireframes, flowcharts, mind maps, and sticky notes with minimal friction. The opinionated style — clean lines, consistent spacing — makes outputs always look polished. The free tier includes 4 boards. Paid plans start at $10/user/month. Compare to Miro (more flexible, more complex), Figma (more detailed design). Best for: product teams who want quick, clean wireframes and diagrams without the overhead of a full design tool.",
    category: "ui-design",
    tags: ["wireframing", "flowcharts", "mind maps", "diagramming", "product design"],
    url: "https://whimsical.com",
    pricing: "freemium",
    featured: false,
    logo: "💭",
    domain: "whimsical.com",
    pros: [
      "Outputs are always polished — opinionated style prevents ugly diagrams",
      "Fast to create wireframes with snapping and alignment",
      "Combines wireframes, flowcharts, and mind maps in one tool",
      "Simpler than Miro for focused diagram/wireframe work",
    ],
    cons: [
      "Less flexible than Miro for freeform workshops",
      "Limited real-time collaboration features",
    ],
    useCases: [
      "A PM wireframes a new feature flow in 20 minutes to share with stakeholders",
      "An engineer diagrams a system architecture using Whimsical's flowchart tool",
    ],
  },
  // ── GRAPHIC DESIGN ────────────────────────────────────────────────────────
  {
    slug: "canva",
    name: "Canva",
    tagline: "The most popular graphic design platform — templates for everything, no skills required",
    description: "Canva has democratized graphic design with a template-first approach that lets anyone create professional-looking visuals. The free tier includes 1 million+ templates covering social media posts, presentations, flyers, logos, videos, and more. Canva Pro ($15/month) adds Brand Kit (colors, fonts, logos), Magic Resize for multiple formats, and the AI design suite. Magic Design AI generates complete designs from text prompts. Magic Write generates copy. Background Remover works on photos and videos. The Design School has courses for beginners. Canva's Business version targets teams with shared brand assets. With 150 million monthly active users, Canva is the largest design platform in the world by users. Compare to Adobe Illustrator (professional vector, far steeper learning curve), Adobe Express (similar simplicity, deeper Adobe integration), Photoshop (photo editing focus). Best for: marketers, small businesses, educators, and anyone who needs to create visuals without design training.",
    category: "graphic-design",
    tags: ["graphic design", "templates", "social media design", "presentations", "brand kit"],
    url: "https://www.canva.com",
    affiliateUrl: "https://www.canva.com",
    pricing: "freemium",
    featured: true,
    logo: "🎨",
    domain: "canva.com",
    pros: [
      "1M+ templates for every format — social, print, video, presentations",
      "Completely beginner-accessible — no design skills required",
      "Magic Design AI generates complete designs from prompts",
      "Brand Kit keeps colors, fonts, and logos consistent across all designs",
      "150M monthly users means huge template community and inspiration",
    ],
    cons: [
      "Limited fine-grained design control for professional designers",
      "AI-generated designs still require editing for quality output",
      "Pro subscription ($15/month) required for brand kit and premium templates",
      "Not suitable for print production work requiring CMYK/bleed precision",
    ],
    useCases: [
      "A small restaurant owner creates daily social media posts using Canva's food templates",
      "A nonprofit designs an event flyer, poster, and email header in the same Canva Brand Kit",
      "A teacher creates engaging classroom presentations without hiring a graphic designer",
      "A marketer uses Magic Resize to adapt one Facebook post to 8 social media formats in 2 clicks",
    ],
  },
    {
    slug: "adobe-illustrator",
    name: "Adobe Illustrator",
    tagline: "Industry standard vector graphics editor for logos, icons, and print design",
    description: "Adobe Illustrator is the definitive vector graphics editor — logos, icons, brand identity, and print design all live in Illustrator. Scalable Vector Graphics (SVG) are infinitely scalable without quality loss. The pen tool, pathfinder operations, and Live Trace (convert raster to vector) are unmatched. The Generative Fill AI tool creates vector illustrations from text prompts. Industry standard since 1987 — every professional graphic designer knows it. At $22.99/month for the single app (or bundled in the Creative Cloud all-apps plan), it's expensive for occasional use. Compare to Affinity (now free from Canva, similar capability), Inkscape (free, open source), Canva (far simpler, less power). Best for: professional graphic designers creating brand identity, logos, and print materials.",
    category: "graphic-design",
    tags: ["vector graphics","logo design","brand identity","print design","svg"],
    url: "https://www.adobe.com/products/illustrator.html",
    pricing: "paid",
    featured: false,
    logo: "✏️",
    domain: "adobe.com",
    pros: ["Industry standard — every professional designer knows it","Infinite scalability of vector graphics","Most powerful vector editing tools available","Generative Fill AI for vector illustration creation"],
    cons: ["$22.99/month single-app subscription adds up for occasional use","Steepest learning curve in graphic design software","Overkill for most non-professional design needs"],
    useCases: ["A brand designer creates a logo system that scales from business card to billboard","An icon designer produces a 200-icon set for a software product","A print designer creates packaging dielines and brand guidelines"],
    startingPrice: "$22.99/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-15",
  },
    {
    slug: "adobe-photoshop",
    name: "Adobe Photoshop",
    tagline: "The world's most powerful photo editing and digital art software",
    description: "Photoshop remains the definitive photo editing and digital art software after 35 years. Non-destructive editing with layers, masks, and adjustment layers is the foundation of all raster image editing. Generative AI (Adobe Firefly) adds Generative Fill, Generative Expand, and Remove tools. Content-Aware tools intelligently fill or remove areas. The Pen tool creates precise selections. Neural Filters offer one-click portrait retouching. At $22.99/month for the single app, or $9.99/month in the Photography plan with Lightroom. Compare to GIMP (free, less polished), Affinity Photo (now free from Canva, 90% of Photoshop's features). Best for: photographers, digital artists, and designers working with photographic images.",
    category: "graphic-design",
    tags: ["photo editing","digital art","image manipulation","generative ai","layers"],
    url: "https://www.adobe.com/products/photoshop.html",
    pricing: "paid",
    featured: false,
    logo: "🖼️",
    domain: "adobe.com",
    pros: ["Industry standard for photo editing and compositing","Generative Fill AI creates photorealistic additions from text","Non-destructive editing with layers and smart objects","35+ years of refinement — the most polished photo editor"],
    cons: ["Subscription-only — $22.99/month single-app (or $9.99 Photography plan)","Resource-intensive — requires capable hardware","Overkill for basic photo editing needs"],
    useCases: ["A photographer retouches portraits and creates composite images","A marketer removes a background and creates a product photo for e-commerce","A digital artist creates concept art and matte paintings for entertainment"],
    startingPrice: "$22.99/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-15",
  },
    {
    slug: "affinity-designer",
    name: "Affinity by Canva",
    tagline: "Professional design suite — now a single free app from Canva",
    description: "Affinity by Canva unifies the former Designer, Photo, and Publisher apps into one application that is now completely free. Originally sold by Serif as a one-time-purchase alternative to Adobe's subscriptions, Affinity was acquired by Canva in 2024, and in October 2025 the standalone $69.99 apps were discontinued in favor of a single free, unified Affinity app spanning vector, raster, and layout work. The vector tools remain comparable to Illustrator for most design work, and switching between vector and raster modes in one app is genuinely useful for logo work. Available on Mac, Windows, and iPad. Compare to Illustrator (subscription, more powerful for complex work), Canva (simpler, browser-based). Best for: designers who want professional Illustrator-level vector tools without any subscription or purchase cost.",
    category: "graphic-design",
    tags: ["vector graphics","one-time purchase","adobe alternative","logo design"],
    url: "https://affinity.serif.com/en-us/designer/",
    pricing: "free",
    featured: false,
    logo: "🔴",
    domain: "affinity.serif.com",
    pros: ["Completely free — no subscription or one-time purchase","Professional-grade vector tools comparable to Illustrator","Vector, raster, and layout modes unified in one app","Available on Mac, Windows, and iPad"],
    cons: ["Less powerful than Illustrator for complex path operations","Smaller plugin ecosystem","Industry standard is Illustrator — file compatibility considerations"],
    useCases: ["A freelance designer saves $600/year by switching from Illustrator to Affinity Designer","An iPad-based illustrator creates vector artwork using Affinity Designer's touch interface"],
    startingPrice: "Free",
    status: "rebranded",
    lastReviewed: "2026-06-15",
  },
  {
    slug: "procreate",
    name: "Procreate",
    tagline: "Best-in-class digital illustration for iPad with Apple Pencil support",
    description: "Procreate is the definitive digital illustration and painting application for iPad. The brush engine supports thousands of custom brushes with pressure, tilt, and velocity sensitivity. The full Photoshop-style layer system supports blend modes and layer effects. Time-lapse recording captures the entire creation process. QuickShape turns rough shapes into perfect geometry. At $12.99 one-time (no subscription), it's the most affordable professional creative tool. Compare to Photoshop for iPad (more tools, subscription), Adobe Fresco (vector brush support, subscription). Best for: illustrators, concept artists, and designers who create on iPad with Apple Pencil.",
    category: "graphic-design",
    tags: ["digital illustration", "ipad", "apple pencil", "painting", "concept art"],
    url: "https://procreate.com",
    pricing: "paid",
    featured: false,
    logo: "✍️",
    domain: "procreate.art",
    pros: [
      "Best brush engine for iPad digital painting",
      "$12.99 one-time — incredible value",
      "Time-lapse of entire creation process",
      "Professional layer system with blend modes",
    ],
    cons: [
      "iPad only — no desktop version",
      "Limited vector capabilities vs Affinity Designer",
    ],
    useCases: [
      "An illustrator creates book covers and editorial illustrations on iPad Pro",
      "A concept artist sketches character designs during commute on an iPad",
    ],
  },
  {
    slug: "gimp",
    name: "GIMP",
    tagline: "Free open-source image editor — the most powerful free Photoshop alternative",
    description: "GIMP (GNU Image Manipulation Program) is the most capable free image editing software. Layers, masks, filters, and color correction cover most Photoshop use cases. Script-Fu enables batch processing automation. The interface is challenging — GIMP's UI has historically been less intuitive than Photoshop. The development pace is slower than commercial tools. Free and open source under the GPL license. Compare to Photoshop (paid, more polished), Photopea (browser-based, more Photoshop-like UI). Best for: developers, Linux users, and anyone who needs professional image editing without paying for software.",
    category: "graphic-design",
    tags: ["free image editor", "open source", "photoshop alternative", "linux", "layers"],
    url: "https://www.gimp.org",
    pricing: "free",
    featured: false,
    logo: "🦬",
    domain: "gimp.org",
    pros: [
      "100% free and open source",
      "Powerful layer and selection tools",
      "Works on Windows, Mac, and Linux",
      "Script-Fu for batch processing automation",
    ],
    cons: [
      "Steep learning curve with non-standard UI",
      "Slower development cycle than commercial tools",
      "No AI-powered editing features",
    ],
    useCases: [
      "A Linux user edits photos without paying for Photoshop",
      "A developer creates icons and graphics with free software",
    ],
  },
  {
    slug: "pixlr",
    name: "Pixlr",
    tagline: "Browser-based photo editor with AI tools — edit photos from any device",
    description: "Pixlr is a browser-based photo editor that works without installation. Pixlr E offers Photoshop-like features in the browser. Pixlr X is a simpler Canva-style editor. AI tools include background removal, sky replacement, and face retouch. The free tier is usable with ads. Premium is $7.99/month. Best for: casual users who need quick photo edits from any device without installing software.",
    category: "graphic-design",
    tags: ["browser photo editor", "online editor", "ai photo editing", "background removal"],
    url: "https://pixlr.com",
    pricing: "freemium",
    featured: false,
    logo: "🖱️",
    domain: "pixlr.com",
    pros: [
      "Runs entirely in browser — no installation",
      "AI background removal and retouching",
      "Free tier available (with ads)",
      "Works on any device including tablets",
    ],
    cons: [
      "Free tier has ads and limited features",
      "Less powerful than Photoshop for complex edits",
    ],
    useCases: [
      "A traveler edits vacation photos on a hotel computer",
      "A marketer removes backgrounds from product photos without Photoshop",
    ],
  },
  {
    slug: "adobe-express",
    name: "Adobe Express",
    tagline: "Quick content creation with AI generation — Canva competitor from Adobe",
    description: "Adobe Express is Adobe's Canva competitor — a template-based design tool for social media, marketing materials, and quick content. Powered by Adobe Firefly generative AI, it includes text-to-image generation, generative fill, and background removal. Integration with Creative Cloud assets (Adobe Fonts, Adobe Stock) differentiates it from Canva. Free tier includes generous AI generation credits. Compare to Canva (more templates, larger community), Canva Pro vs Adobe Express for Teams ($10/month). Best for: Adobe Creative Cloud subscribers who want a simpler design tool alongside Photoshop and Illustrator.",
    category: "graphic-design",
    tags: ["quick design", "social media", "ai generation", "adobe creative cloud", "templates"],
    url: "https://www.adobe.com/express/",
    pricing: "freemium",
    featured: false,
    logo: "⚡",
    domain: "adobe.com",
    pros: [
      "Adobe Firefly AI for text-to-image and generative designs",
      "Access to Adobe Fonts and Adobe Stock",
      "Free tier with generous AI credits",
      "Integration with Creative Cloud files",
    ],
    cons: [
      "Smaller template library than Canva",
      "Less established community than Canva",
    ],
    useCases: [
      "An Adobe Creative Cloud subscriber creates social posts using AI generation",
      "A marketer creates branded content with Adobe Fonts access",
    ],
  },
  // ── PROTOTYPING ──────────────────────────────────────────────────────────
    {
    slug: "invision",
    name: "InVision",
    tagline: "The prototyping pioneer that shut down its design product at the end of 2024",
    description: "InVision pioneered clickable prototyping in the early 2010s and became the standard way to share interactive mockups with stakeholders. Designers uploaded screens from Sketch or Photoshop, added hotspots, and shared a live prototype link. The platform also included Freehand (collaborative whiteboard), Boards, and a Design System Manager. However, as Figma's native prototyping rendered standalone tools less necessary, InVision permanently shut down its design collaboration products on December 31, 2024. The service no longer operates and is not available for new or existing projects — teams have migrated to Figma. For historical reference, InVision defined the clickable-prototype workflow that became standard practice. Not recommended — the platform is discontinued.",
    category: "prototyping",
    tags: ["prototyping","clickable mockups","design handoff","interactive prototypes"],
    url: "https://www.invisionapp.com",
    pricing: "freemium",
    featured: false,
    logo: "💎",
    domain: "invisionapp.com",
    pros: ["Established prototyping workflow with large existing user base","Freehand collaborative whiteboard","Design System Manager for shared components"],
    cons: ["Figma's prototyping makes standalone tools less necessary","Company's future uncertain after significant layoffs","New projects better served starting with Figma"],
    useCases: ["A team with existing InVision prototypes maintains their workflow before migrating"],
    status: "shutdown",
    lastReviewed: "2026-06-15",
  },
  {
    slug: "marvel",
    name: "Marvel",
    tagline: "Simple prototyping with user testing and developer handoff built in",
    description: "Marvel is a beginner-friendly prototyping tool that gets teams from sketch to interactive prototype quickly. Upload any image or design and add hotspots for navigation. User testing is built in — record 5 users testing your prototype without additional tools. Handoff generates CSS and assets for developers. The free tier allows 1 project. Paid plans from $12/month. Compare to InVision (more powerful), Figma prototyping (better integration with design). Best for: designers who need quick prototype validation without Figma's learning curve.",
    category: "prototyping",
    tags: ["simple prototyping", "user testing", "developer handoff", "beginner friendly"],
    url: "https://marvelapp.com",
    pricing: "freemium",
    featured: false,
    logo: "🅜",
    domain: "marvelapp.com",
    pros: [
      "Beginner-friendly — create a prototype in minutes",
      "Built-in user testing without additional tools",
      "Developer handoff generates CSS and assets",
      "Free tier for individual projects",
    ],
    cons: [
      "Less powerful than Figma for complex interactions",
      "Limited animation capabilities",
    ],
    useCases: [
      "A product manager creates a quick prototype for stakeholder review",
      "A designer runs usability tests on a prototype before handoff to development",
    ],
  },
  {
    slug: "protopie",
    name: "ProtoPie",
    tagline: "High-fidelity prototyping for complex interactions and multi-device flows",
    description: "ProtoPie handles the interactive complexity that Figma's prototyping can't — conditional logic, variables, formulas, sensors, and IoT device interactions. A ProtoPie prototype can simulate a real app almost perfectly: form validation, scroll animations, gesture recognition, and multi-step conditional flows. The Studio is a native Mac/Windows app. Connect feature integrates with external APIs for data-driven prototypes. Pricing: $13-29/month. Compare to Figma prototyping (simpler, less powerful), Principle (motion-focused). Best for: senior UX designers and teams prototyping complex interaction states that require conditional logic.",
    category: "prototyping",
    tags: ["high fidelity prototyping", "interactions", "conditional logic", "variables", "micro-interactions"],
    url: "https://www.protopie.io",
    pricing: "freemium",
    featured: false,
    logo: "🥧",
    domain: "protopie.io",
    pros: [
      "Conditional logic and variables for realistic app simulation",
      "Gesture, sensor, and multi-device interaction support",
      "Connect feature for API-integrated data prototypes",
      "Best-in-class for complex micro-interaction prototyping",
    ],
    cons: [
      "$13-29/month is significant for a prototyping-only tool",
      "Steeper learning curve than Figma prototyping",
      "Not designed for simple click-through prototypes",
    ],
    useCases: [
      "A UX designer prototypes a form that validates input, shows errors conditionally, and progresses through steps",
      "A design team creates a data visualization prototype with real API data",
    ],
  },
  {
    slug: "axure",
    name: "Axure RP",
    tagline: "Enterprise wireframing and prototyping with conditional logic and data",
    description: "Axure RP is the tool of choice for UX designers at enterprise companies creating detailed wireframes with data, conditional logic, and dynamic content. Repeaters create data tables from dynamic datasets. Adaptive views handle responsive design documentation. The learning curve is steeper than any other design tool. Pricing: $25/month per user. Compare to Figma (more modern, less powerful for complex wireframes), ProtoPie (better for interactions, less for wireframes). Best for: UX researchers and enterprise design teams creating functional prototype documentation.",
    category: "prototyping",
    tags: ["wireframing", "enterprise ux", "dynamic content", "conditional logic", "documentation"],
    url: "https://www.axure.com",
    pricing: "paid",
    featured: false,
    logo: "🔧",
    domain: "axure.com",
    pros: [
      "Conditional logic, variables, and dynamic content",
      "Repeaters for data-driven table and list prototypes",
      "Enterprise-grade documentation capabilities",
      "Adaptive views for responsive design documentation",
    ],
    cons: [
      "Steepest learning curve in any design tool",
      "Interface feels dated compared to modern alternatives",
      "Overkill for most design teams",
    ],
    useCases: [
      "An enterprise UX team documents complex multi-conditional application flows",
      "A government contractor delivers functional prototypes as specification documents",
    ],
  },
  {
    slug: "balsamiq",
    name: "Balsamiq",
    tagline: "Low-fidelity wireframing that keeps focus on UX, not visual polish",
    description: "Balsamiq's deliberately sketchy visual style is its superpower — by making wireframes look hand-drawn, it signals to stakeholders that designs are not final and prevents premature feedback on colors and fonts. The drag-and-drop component library covers all standard UI patterns. The focus is on layout and user flow, not visual design. Pricing: $9/month for 2 projects, $49/month for unlimited. Compare to Figma (high fidelity, steeper learning), Whimsical (cleaner wireframes, similar simplicity). Best for: product managers and UX designers in early-stage discovery who need quick, low-fidelity layouts.",
    category: "prototyping",
    tags: ["wireframing", "lo-fi", "low fidelity", "ux sketching", "quick prototyping"],
    url: "https://balsamiq.com",
    pricing: "paid",
    featured: false,
    logo: "🖊️",
    domain: "balsamiq.com",
    pros: [
      "Sketchy style prevents premature polish feedback",
      "Fast wireframing with drag-and-drop UI library",
      "Forces focus on layout and flow, not aesthetics",
      "Simple enough for non-designers",
    ],
    cons: [
      "Output only useful for lo-fi wireframes — not final designs",
      "$9/month per project can add up",
    ],
    useCases: [
      "A PM wireframes a new feature flow to align with engineering before design sprint",
      "A startup sketches 3 homepage concepts for stakeholder feedback before investing in design",
    ],
  },
  // ── MOTION ────────────────────────────────────────────────────────────────
    {
    slug: "after-effects",
    name: "Adobe After Effects",
    tagline: "Industry standard motion graphics and visual effects software",
    description: "After Effects is the professional standard for motion graphics, visual effects, and compositing — used in every major film, TV show, and commercial. The keyframe-based animation system handles everything from logo animations to Hollywood VFX. Expressions (JavaScript-based) automate complex animations. The plugin ecosystem is vast. After Effects Puppet Warp animates flat 2D illustrations. Deep integration with Premiere Pro creates round-trip editing workflows. At $22.99/month for the single app. Compare to Motion (Apple, Mac only, simpler), Davinci Resolve Fusion (free, VFX-focused), Cavalry (motion graphics specific). Best for: professional motion designers and visual effects artists.",
    category: "motion",
    tags: ["motion graphics","visual effects","compositing","animation","video production"],
    url: "https://www.adobe.com/products/aftereffects.html",
    pricing: "paid",
    featured: false,
    logo: "🎭",
    domain: "adobe.com",
    pros: ["Industry standard for professional motion graphics","Vast plugin ecosystem (Video Copilot, Motion Bro, etc.)","Expressions automate complex animation tasks","Deep Premiere Pro integration for round-trip workflows"],
    cons: ["$22.99/month single-app subscription","Resource-intensive — requires powerful hardware","Steep learning curve for beginners"],
    useCases: ["A motion designer creates a logo reveal animation for a brand","A VFX artist composites CGI elements into live footage","A broadcaster creates animated lower thirds for news programs"],
    startingPrice: "$22.99/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-15",
  },
  {
    slug: "lottiefiles",
    name: "LottieFiles",
    tagline: "Lightweight JSON animations for apps and web — edit and share Lottie files",
    description: "Lottie is an animation format created by Airbnb that exports After Effects animations as JSON files that render natively on iOS, Android, and web with tiny file sizes. LottieFiles is the platform for creating, editing, sharing, and finding Lottie animations. The editor lets you change colors and adjust timing without After Effects. The marketplace has 300,000+ free animations. LottieFiles for Figma brings animations into design files. Compare to Rive (better for interactive animations), GIF (much larger file sizes). Best for: developers and designers who want lightweight, crisp animations for apps and websites.",
    category: "motion",
    tags: ["lottie", "animation", "json animation", "web animation", "app animation"],
    url: "https://lottiefiles.com",
    pricing: "freemium",
    featured: false,
    logo: "✨",
    domain: "lottiefiles.com",
    pros: [
      "Tiny file sizes vs GIF — Lottie is 300-600% smaller",
      "Renders at any size without quality loss",
      "300,000+ free animations in the marketplace",
      "Figma plugin brings animations into design files",
    ],
    cons: [
      "Requires After Effects to create complex custom animations",
      "Limited editing capabilities without After Effects",
    ],
    useCases: [
      "An app developer adds a smooth loading animation that's 600x smaller than a GIF",
      "A designer finds and customizes a checkmark animation for a success state",
    ],
  },
  {
    slug: "rive",
    name: "Rive",
    tagline: "Interactive animation tool for creating animations that respond to state",
    description: "Rive is a game-changing animation tool that creates interactive animations driven by state machines — animations that respond to user input, data values, or application state. A Rive animation can have an idle state, hover state, active state, and error state, transitioning between them based on triggers. This makes Rive uniquely suited for interactive UI components, game characters, and data-driven animations. The free tier is generous. Compare to Lottie (simpler, less interactive), After Effects (more powerful, not interactive). Best for: UI designers and game developers who need animations that respond to user interaction and application state.",
    category: "motion",
    tags: ["interactive animation", "state machine", "game animation", "ui animation", "real-time"],
    url: "https://rive.app",
    pricing: "freemium",
    featured: false,
    logo: "🎮",
    domain: "rive.app",
    pros: [
      "State machine animations respond to user and data inputs",
      "Dramatically smaller file sizes than video or GIF",
      "Exports to iOS, Android, Flutter, React, and more",
      "Interactive without any additional JavaScript",
    ],
    cons: [
      "Higher learning curve than simple Lottie animations",
      "Team collaboration requires paid plans",
    ],
    useCases: [
      "A mobile app uses a Rive character that reacts to user gestures in real time",
      "An e-commerce site has a product card that animates differently on hover vs active states",
    ],
  },
  {
    slug: "jitter",
    name: "Jitter",
    tagline: "Fast motion design for UI components and social media animations",
    description: "Jitter is a modern motion design tool focused on speed — creating animated UI components, social media animations, and lightweight motion graphics without the complexity of After Effects. The Figma plugin imports designs directly into Jitter for animation. Export to MP4, GIF, Lottie, or web. Pricing: free for 1 project, paid from $15/month. Best for: product designers and marketers who need animated UI components and social videos without learning After Effects.",
    category: "motion",
    tags: ["motion design", "ui animation", "social media animation", "figma plugin"],
    url: "https://jitter.video",
    pricing: "freemium",
    featured: false,
    logo: "⚡",
    domain: "jitter.video",
    pros: [
      "Fast motion design without After Effects complexity",
      "Figma plugin imports designs for animation",
      "Multiple export formats: MP4, GIF, Lottie",
      "Modern, clean interface",
    ],
    cons: [
      "Less powerful than After Effects for complex motion work",
      "Newer product with smaller community",
    ],
    useCases: [
      "A product designer creates an animated app store screenshot in 20 minutes",
      "A marketer produces a social media animation from a Figma social card design",
    ],
  },
  // ── ASSET MANAGEMENT ──────────────────────────────────────────────────────
  {
    slug: "zeplin",
    name: "Zeplin",
    tagline: "Design handoff tool generating CSS, assets, and specs for developers",
    description: "Zeplin bridges the designer-developer gap by generating CSS, iOS, and Android code from designs automatically. Developers get exact measurements, colors, fonts, and asset exports without asking designers. Connected Components link designs to their implemented code components. Style guides document the design system's tokens. Zeplin integrates with Figma, Sketch, and XD. Pricing: free for 1 project, paid from $17/month. Note: Figma's Dev Mode has reduced Zeplin's value proposition for Figma-centric teams. Best for: design-engineering teams using Sketch who need better handoff than native tools provide.",
    category: "asset-management",
    tags: ["design handoff", "developer specs", "css generation", "design tokens", "sketch"],
    url: "https://zeplin.io",
    pricing: "freemium",
    featured: false,
    logo: "🍋",
    domain: "zeplin.io",
    pros: [
      "Auto-generates CSS, iOS, and Android code from designs",
      "Connected Components link design to coded implementation",
      "Works with Figma, Sketch, and XD",
      "Style guide documentation for design tokens",
    ],
    cons: [
      "Figma Dev Mode reduces need for Zeplin in Figma-first teams",
      "$17/month per project for most teams",
    ],
    useCases: [
      "A Sketch-based design team gives developers exact specs without screenshot annotations",
      "An engineering team finds the exact hex values and spacing units for a design component",
    ],
  },
  {
    slug: "abstract",
    name: "Abstract",
    tagline: "Version control and branching for Sketch design files",
    description: "Abstract applies Git-like version control to Sketch design files — branch, commit, merge, and review changes to design files. The merge review shows exactly what changed visually between branches. This was revolutionary when Sketch didn't have collaboration built in. However, Abstract's relevance has declined sharply as Figma's cloud-native collaboration made file versioning less necessary. Teams on Figma don't need Abstract. Best for: teams still heavily using Sketch who need version control for design files.",
    category: "asset-management",
    tags: ["design version control", "sketch", "branching", "design review"],
    url: "https://www.abstract.com",
    pricing: "paid",
    featured: false,
    logo: "🔺",
    domain: "abstract.com",
    pros: [
      "Git-like branching and versioning for design files",
      "Visual merge review shows what changed",
      "Strong Sketch integration",
    ],
    cons: [
      "Primarily useful for Sketch users — irrelevant for Figma teams",
      "Declining relevance as teams move to Figma",
    ],
    useCases: [
      "A Sketch-based design team tracks design history and branches for feature work",
    ],
  },
  {
    slug: "frontify",
    name: "Frontify",
    tagline: "Brand management platform for guidelines, digital assets, and design systems",
    description: "Frontify is a brand management platform that brings brand guidelines, digital asset management, and design system documentation together. The Brand Guidelines builder creates interactive, living brand books. The DAM (Digital Asset Management) organizes logos, photography, and marketing materials. Design System documentation keeps UI components described alongside their visual examples. Pricing is enterprise — contact for pricing. Compare to Brandfolder (more DAM-focused), Zeroheight (design system focused). Best for: enterprise marketing and brand teams managing global brand consistency.",
    category: "asset-management",
    tags: ["brand management", "digital asset management", "brand guidelines", "design system"],
    url: "https://www.frontify.com",
    pricing: "paid",
    featured: false,
    logo: "🏛️",
    domain: "frontify.com",
    pros: [
      "Complete brand management: guidelines + assets + design system",
      "Interactive brand guidelines replace static PDF brand books",
      "Integrates with Figma, Sketch, and Adobe tools",
      "Enterprise permissions and access control",
    ],
    cons: [
      "Enterprise pricing — not suitable for small teams",
      "Complex setup and onboarding",
    ],
    useCases: [
      "A Fortune 500 company centralizes brand assets for 200 global agencies",
      "A growing company creates a living brand guide replacing a static PDF",
    ],
  },
  {
    slug: "brandfolder",
    name: "Brandfolder",
    tagline: "Digital asset management for organizing and distributing brand assets at scale",
    description: "Brandfolder is a digital asset management (DAM) platform focused on helping marketing and creative teams organize and distribute brand assets. AI-powered tagging automatically categorizes assets. CDN-powered asset sharing creates always-current links (update an asset, all links update). Analytics show which assets are used most. Smartkey embeds assets across tools. Enterprise pricing. Compare to Frontify (more brand-focused), Canto (similar DAM). Best for: marketing teams managing large volumes of brand assets distributed to agencies and partners.",
    category: "asset-management",
    tags: ["digital asset management", "dam", "brand assets", "asset distribution"],
    url: "https://brandfolder.com",
    pricing: "paid",
    featured: false,
    logo: "📁",
    domain: "brandfolder.com",
    pros: [
      "AI-powered automatic asset tagging",
      "Always-current asset links — update once, everywhere updates",
      "Analytics on asset usage",
      "Enterprise access control",
    ],
    cons: [
      "Enterprise pricing",
      "Requires onboarding and admin to set up properly",
    ],
    useCases: [
      "A CPG brand manages 50,000 product photography assets across regional marketing teams",
      "An agency always has access to current client logos via Brandfolder links",
    ],
  },
  {
    slug: "aura-by-deslove",
    name: "Aura by Deslove",
    tagline: "Free browser vector editor for SVG graphics, icons and logos",
    description: "Aura is a free vector editor that runs in the browser, with a Bézier pen tool, shapes, text and layers for drawing icons, logos and illustrations. It opens SVG, AI, EPS, PDF, CDR and Figma files and exports to SVG, PDF, PNG and JPEG. You can draw without an account, but opening files, saving and exporting need a free login. Aura is in its first beta, so expect some rough edges.",
    category: "graphic-design",
    tags: ["vector editor","svg","logo design","icons","browser-based","free tool"],
    url: "https://deslove.com/online-vector-editor",
    pricing: "free",
    featured: false,
    logo: "✒️",
    domain: "deslove.com",
    pros: [
          "Free to use in the browser",
          "Opens AI, EPS, CDR and Figma files as well as SVG",
          "Manual node and Bézier handle editing",
          "Windows desktop edition also available"
    ],
    cons: [
          "First beta, so errors are possible",
          "Import, save and export require an account",
          "Some file conversions are processed on Deslove's server"
    ],
    useCases: [
          "Designer making a quick icon without installing software",
          "Founder drafting a simple logo in SVG",
          "Freelancer opening a client's CDR or EPS file"
    ],
  },
  {
    slug: "appscreen",
    name: "AppScreen",
    tagline: "Panorama-style App Store screenshot builder that runs in the browser",
    description: "AppScreen is a browser editor for App Store screenshots built around one wide canvas, so a phone mockup or caption can flow across several panels. When you export, it slices the canvas into a separate image for each slide. The free tier needs no account, and Pro is a one-time $9 that lifts the project limit and adds iPad frames and an MCP interface for AI agents.",
    category: "graphic-design",
    tags: ["app store screenshots","mockups","ios","indie developers","aso","one-time purchase"],
    url: "https://appscreen.pro",
    pricing: "freemium",
    featured: false,
    logo: "📱",
    domain: "appscreen.pro",
    pros: [
          "Panorama canvas lets designs span several screenshots",
          "Free editor with no account needed",
          "Pro is a one-time $9 rather than a subscription",
          "MCP interface allows scripted edits by AI agents"
    ],
    cons: [
          "Focused on iPhone and iPad listings",
          "Free tier limits the number of projects",
          "iPad frames and agent access require Pro"
    ],
    useCases: [
          "Indie iOS developer preparing a first App Store listing",
          "App marketer testing a connected panorama layout",
          "Small studio refreshing screenshots for a new release"
    ],
  },
  {
    slug: "spriteframe",
    name: "SpriteFrame",
    tagline: "Turn character images, PNG frames and video into sprite sheets",
    description: "SpriteFrame is a browser tool that makes sprite sheets for 2D games. You can combine PNG frames or extract them from a short MP4 for free without an account, then export a sheet or separate PNGs with JSON timing data. AI features that animate a single character image or remove backgrounds run on credits.",
    category: "motion",
    tags: ["sprite sheet","2d animation","game development","ai animation","pixel art"],
    url: "https://spriteframe.com/",
    pricing: "freemium",
    featured: false,
    logo: "👾",
    domain: "spriteframe.com",
    pros: [
          "PNG and video tools are free with no account",
          "Exports JSON timing data with the frames",
          "Shows the credit cost before an AI task runs",
          "Sheets can be used in Godot and Unity workflows"
    ],
    cons: [
          "AI animation requires an account and credits",
          "Video clips are capped at 30 seconds",
          "Sheets are limited to 120 frames"
    ],
    useCases: [
          "Indie developer animating a character from one image",
          "Game artist packing PNG frames into a sheet",
          "Hobbyist converting a short clip into sprites"
    ],
  },
  {
    slug: "image-to-ascii",
    name: "Image to ASCII",
    tagline: "Turn images into ASCII art in your browser, free and without signup",
    description: "Image to ASCII is a free browser-based converter that turns JPG, PNG, WebP and GIF images into character art. You can adjust character width, style, brightness and color, then copy the text or export TXT, PNG, SVG, HTML or ANSI. Images are processed locally in the browser and no account is needed, though it is a single-purpose utility rather than a full design tool.",
    category: "graphic-design",
    tags: ["ascii art","image converter","browser tool","text art","free"],
    url: "https://imagetoascii.art/",
    pricing: "free",
    featured: false,
    logo: "🔤",
    domain: "imagetoascii.art",
    pros: [
          "Free with no account or signup",
          "Images are processed locally in the browser",
          "Exports TXT, PNG, SVG, HTML and ANSI",
          "Controls for width, character style, brightness and color"
    ],
    cons: [
          "Single-purpose utility",
          "No batch conversion of multiple images",
          "No video or animation output"
    ],
    useCases: [
          "Creating ASCII art for a README or terminal banner",
          "Making retro text-style graphics for social posts",
          "Exporting character art as SVG for design work"
    ],
  },
  {
    slug: "roblox-gui-maker",
    name: "Roblox GUI Maker",
    tagline: "Browser-based Roblox UI builder that exports editable Luau ScreenGui code",
    description: "Roblox GUI Maker is a browser tool for designing Roblox interfaces such as shops, HUDs, menus and inventory panels. You start from a template or a prompt, preview the layout online, then copy Luau ScreenGui code into Roblox Studio. It is an independent project not affiliated with Roblox Corporation, and it suits developers who want a faster starting point than building every frame by hand in Studio.",
    category: "ui-design",
    tags: ["roblox","game ui","gui builder","luau","screengui","templates"],
    url: "https://gameuimaker.com/",
    pricing: "free",
    featured: false,
    logo: "🎮",
    domain: "gameuimaker.com",
    pros: [
          "Exports editable Luau code for Roblox Studio",
          "Ready-made templates for shops, HUDs and inventories",
          "Live preview in the browser",
          "No install required"
    ],
    cons: [
          "Only useful for Roblox projects",
          "Not affiliated with or supported by Roblox",
          "Generated layouts still need tuning inside Studio"
    ],
    useCases: [
          "Prototyping a Roblox shop or HUD quickly",
          "Learning how ScreenGui hierarchies are structured",
          "Generating starter UI code for a new game"
    ],
  },
  {
    slug: "image-to-stl",
    name: "Image to STL",
    tagline: "Turn images into 3D-printable reliefs, lithophanes and AI-generated models",
    description: "Image to STL converts pictures into 3D files for printing and modeling. Free browser tools create heightmap reliefs and lithophanes and convert 3MF files to STL, while a separate AI generator builds a full 3D model from a photo. The AI generator runs on credits, with a small welcome allowance and paid plans from $19.90 a month after a discounted first month.",
    category: "graphic-design",
    tags: ["3d printing","stl","image to 3d","lithophane","heightmap"],
    url: "https://imagetostl.im",
    pricing: "freemium",
    featured: false,
    logo: "🧱",
    domain: "imagetostl.im",
    pros: [
          "Relief and lithophane tools are free",
          "Handles 3MF to STL conversion",
          "AI option builds a model from one photo",
          "No desktop software needed"
    ],
    cons: [
          "AI generation needs credits after one basic model",
          "AI models export as GLB or OBJ and need converting for most slicers",
          "Generated meshes may need cleanup before printing"
    ],
    useCases: [
          "Making a lithophane from a family photo",
          "Printing a logo as a raised relief",
          "Creating a rough 3D model to refine in CAD"
    ],
  },
  {
    slug: "split-image",
    name: "Split Image",
    tagline: "Slice images into grids, rows or columns in your browser",
    description: "Split Image cuts a picture into grids, tiles, rows or columns and exports the pieces as separate files. The splitter runs in the browser with no signup or watermark, and grid templates go up to 10 by 10. Extra AI features such as upscaling and background removal use credits, with one free run a day for signed-in users.",
    category: "graphic-design",
    tags: ["image splitter","grid maker","instagram grid","image slicing","browser-based"],
    url: "https://splitimage.im",
    pricing: "freemium",
    featured: false,
    logo: "🔪",
    domain: "splitimage.im",
    pros: [
          "Core splitter is free with no signup",
          "No watermark on exported tiles",
          "Grid templates up to 10 by 10",
          "Exports PNG, JPG and WebP"
    ],
    cons: [
          "AI extras require credits or a subscription",
          "Free version shows ads",
          "Single-purpose tool rather than a full editor"
    ],
    useCases: [
          "Creating an Instagram grid post",
          "Cutting a long screenshot into sections",
          "Splitting a poster into printable tiles"
    ],
  },
  {
    slug: "avifcrate",
    name: "AVIFCrate",
    tagline: "Convert AVIF images to JPG, PNG or WebP locally in your browser",
    description: "AVIFCrate converts AVIF images into more widely supported formats without uploading them. It handles batches, with controls for quality, size, rotation and background color, and packages results as a ZIP. The current release is free, with no subscriptions or credits.",
    category: "asset-management",
    tags: ["avif","image converter","jpg","batch conversion","browser-based","privacy"],
    url: "https://avifcrate.com/",
    pricing: "free",
    featured: false,
    logo: "🗃️",
    domain: "avifcrate.com",
    pros: [
          "Images stay on your device",
          "Batch conversion with ZIP download",
          "Quality, resize and background controls",
          "Free with no credits or subscription"
    ],
    cons: [
          "Focused on AVIF source files",
          "Large batches depend on your device's memory",
          "Not a full image editor"
    ],
    useCases: [
          "Opening AVIF downloads in older software",
          "Preparing web images for a client who needs JPG",
          "Converting a folder of images privately"
    ],
  },
  {
    slug: "cursive-generator",
    name: "Cursive Generator",
    tagline: "Free cursive text, signature images and printable handwriting worksheets",
    description: "Cursive Generator turns names and short phrases into copyable cursive-style text or transparent PNGs drawn with real script fonts. It also includes a signature preview, letter guides from A to Z and a printable practice worksheet maker. It is free without signup, and the text you enter stays in the browser.",
    category: "graphic-design",
    tags: ["cursive","script fonts","signature","handwriting worksheets","free tool"],
    url: "https://cursivegenerator.work/",
    pricing: "free",
    featured: false,
    logo: "✒️",
    domain: "cursivegenerator.work",
    pros: [
          "Free with no signup or watermark",
          "Around 200 real-font PNG exports",
          "Printable handwriting worksheets",
          "Entered text stays in the browser"
    ],
    cons: [
          "Copyable Unicode styles can be hard for screen readers",
          "Signature images are decorative, not verified e-signatures",
          "No vector export mentioned"
    ],
    useCases: [
          "Making a script-style name graphic",
          "Printing cursive practice sheets for a child",
          "Previewing signature styles"
    ],
  },
  {
    slug: "framethrower",
    name: "FrameThrower",
    tagline: "AI-searchable film still library for references, moodboards and lookbooks",
    description: "FrameThrower is a library of film and animation stills for filmmakers and advertising creatives. You can search by text, image, color or script and explore lighting, composition and shot size, then organize references into lookbooks and export PDF boards. There is a free plan, and an API and MCP server connect the library to other creative tools.",
    category: "asset-management",
    tags: ["film stills","cinematography","moodboards","lookbooks","visual search","mcp"],
    url: "https://framethrower.ai",
    pricing: "freemium",
    featured: false,
    logo: "🎞️",
    domain: "framethrower.ai",
    pros: [
          "Search by text, image, color or script",
          "Lookbooks and PDF boards for pitches",
          "Free plan with no card required",
          "API and MCP server for creative workflows"
    ],
    cons: [
          "Stills are references and are not licensed for reuse",
          "Full features require a paid plan",
          "Few independent reviews of search quality"
    ],
    useCases: [
          "Director building a lookbook for a pitch",
          "Cinematographer researching lighting references",
          "Agency creative gathering visual direction"
    ],
  },
  {
    slug: "ai-photo-editor",
    name: "AI Photo Editor",
    tagline: "Edit a photo in your browser by describing the change",
    description: "AI Photo Editor is a browser tool that changes a photo from a written prompt, such as a new background, a lifestyle scene or a cleanup. You can try one edit without signing up, and further use runs on one-time credit packs from $9.99 for 150 credits. It is an independent product and is not connected to Adobe or Fotor.",
    category: "graphic-design",
    tags: ["ai photo editor","prompt editing","background change","photo cleanup","browser-based"],
    url: "https://aiphotoreditor.com/",
    pricing: "freemium",
    featured: false,
    logo: "🖼️",
    domain: "aiphotoreditor.com",
    pros: [
          "Edit by describing the result",
          "Free try without signup",
          "One-time credit packs rather than a subscription",
          "Runs in the browser"
    ],
    cons: [
          "Very small free allowance",
          "Site gives mixed information about daily free credits",
          "Less precise than manual editing tools"
    ],
    useCases: [
          "Placing a product in a lifestyle scene",
          "Changing a photo background quickly",
          "Cleaning up a picture for a social post"
    ],
  },
  {
    slug: "svg-ai",
    name: "SVG AI",
    tagline: "Generate editable SVG icons, logos and illustrations from a prompt",
    description: "SVG AI creates vector graphics from a text prompt or a reference image and lets you refine them with follow-up instructions. The output is editable SVG, which suits icons, logos and web illustrations better than flat images. Signup credits let you try generating, but downloading SVG files requires paid access, with plans from $19 a month.",
    category: "graphic-design",
    tags: ["svg","vector graphics","ai icons","logo design","illustration"],
    url: "https://www.svgai.org/",
    pricing: "paid",
    featured: false,
    logo: "🔷",
    domain: "svgai.org",
    pros: [
          "Produces editable vector files",
          "Accepts reference images as well as text",
          "Follow-up prompts refine a design",
          "Free credits to preview results"
    ],
    cons: [
          "SVG export requires payment",
          "Credit limits apply to each plan",
          "Complex artwork may need cleanup in a vector editor"
    ],
    useCases: [
          "Developer generating a set of web icons",
          "Founder exploring logo ideas",
          "Marketer creating a simple illustration for a landing page"
    ],
  },
  {
    slug: "slicsta",
    name: "Slicsta",
    tagline: "Free image splitter for grids, rows and columns, with ZIP download",
    description: "Slicsta cuts one image into rows, columns or a grid of up to 12 by 12 and lets you preview each cut before downloading. Tiles export as PNG, JPG or WebP, singly or in a ZIP file. It is free with no account or watermark, and the site says images are processed in the browser rather than uploaded.",
    category: "graphic-design",
    tags: ["image splitter","grid maker","instagram grid","browser-based","free tool"],
    url: "https://slicsta.com/",
    pricing: "free",
    featured: false,
    logo: "🔲",
    domain: "slicsta.com",
    pros: [
          "Free with no account or watermark",
          "Grids up to 12 by 12",
          "Download all tiles as a ZIP",
          "Accepts files up to 30 MB"
    ],
    cons: [
          "Single-purpose tool",
          "No editing beyond slicing",
          "No operator is named on the page"
    ],
    useCases: [
          "Making an Instagram grid post",
          "Cutting a sprite sheet into tiles",
          "Splitting a large image for printing"
    ],
  },
  {
    slug: "latestqr",
    name: "LatestQR",
    tagline: "Free QR code generator for links, WiFi, PDFs, menus and UPI payments",
    description: "LatestQR creates QR codes for about a dozen uses, including links, WiFi logins, PDFs, menus, maps and UPI payments. You can change the colors and pattern, add a logo and download a PNG without signing up. Static codes do not expire, according to the site.",
    category: "graphic-design",
    tags: ["qr code","qr generator","upi","wifi qr","free tool"],
    url: "https://latestqr.com/",
    pricing: "free",
    featured: false,
    logo: "🔳",
    domain: "latestqr.com",
    pros: [
          "Free with no account",
          "Supports UPI payment codes",
          "Custom colors, patterns and logos",
          "Static codes do not expire"
    ],
    cons: [
          "PNG is the only download format mentioned",
          "No scan tracking is described",
          "Test each code before printing it"
    ],
    useCases: [
          "Shop displaying a UPI payment code",
          "Restaurant linking to a menu",
          "Host sharing a guest WiFi login"
    ],
  },
  {
    slug: "crochet-tapestry-pattern-maker",
    name: "Crochet Tapestry Pattern Maker",
    tagline: "Turn a photo into a tapestry crochet chart sized to your own gauge",
    description: "Crochet Tapestry Pattern Maker converts an image into a single-crochet color chart based on your finished width and your stitch and row gauge. You can use 2 to 10 colors, clean up stray stitches and follow written instructions row by row. Basic charts are free without an account, and larger tiled PDFs cost a one-time $4.99 per pattern.",
    category: "graphic-design",
    tags: ["crochet","tapestry crochet","pattern maker","craft charts","image to chart"],
    url: "https://crochetchartmaker.com/",
    pricing: "freemium",
    featured: false,
    logo: "🧶",
    domain: "crochetchartmaker.com",
    pros: [
          "Uses separate stitch and row gauge",
          "Free chart exports have no watermark",
          "Written row-by-row instructions",
          "Images stay in the browser"
    ],
    cons: [
          "Multi-page PDFs require payment",
          "Limited to 10 colors",
          "Detailed photos may still need simplifying"
    ],
    useCases: [
          "Making a pet portrait wall hanging",
          "Charting a logo for a crochet bag",
          "Seller preparing a printable pattern"
    ],
  },
  {
    slug: "geologo",
    name: "GeoLogo",
    tagline: "Free browser tool for creating abstract geometric logos",
    description: "GeoLogo generates abstract logos from repeated shapes, with controls for symmetry, scale, layout and blending. It was made by Krill Studio, a design studio in Buenos Aires, and runs entirely in the browser. You can export SVG or a transparent PNG and use the result commercially, but the designs are not checked against existing trademarks.",
    category: "graphic-design",
    tags: ["logo maker","geometric design","svg","abstract logos","free tool"],
    url: "https://estudiokrill.com.ar/geologo/",
    pricing: "free",
    featured: false,
    logo: "🔶",
    domain: "estudiokrill.com.ar",
    pros: [
          "Free for personal and commercial use",
          "Exports SVG and high-resolution PNG",
          "Designs stay in your browser",
          "Gives more control than a one-click logo maker"
    ],
    cons: [
          "Creates abstract shapes only",
          "Does not add text or build a full brand kit",
          "No trademark check"
    ],
    useCases: [
          "Exploring ideas for a simple logo mark",
          "Making a pattern or icon for a side project",
          "Designer looking for a starting shape"
    ],
  },
  {
    slug: "png-to-favicon",
    name: "PNG to Favicon Converter",
    tagline: "Turn an image into a complete favicon package with ready-to-use HTML",
    description: "PNG to Favicon Converter creates the icon files a modern website needs, including ICO, Apple Touch and Android sizes plus a web manifest. It accepts PNG, JPG, SVG, WebP and GIF images up to 5 MB, and the site says files are converted in your browser. It also offers a favicon checker, text and emoji icons, and guides for common website builders.",
    category: "asset-management",
    tags: ["favicon","icon generator","web design","web manifest","free tool"],
    url: "https://pngtofavicon.com/",
    pricing: "free",
    featured: false,
    logo: "🌟",
    domain: "pngtofavicon.com",
    pros: [
          "Free with no account",
          "Creates all common icon sizes at once",
          "Provides the HTML to paste into your site",
          "Includes a favicon checker"
    ],
    cons: [
          "Images are limited to 5 MB",
          "Detailed logos can be hard to read at small sizes",
          "Does not design a logo for you"
    ],
    useCases: [
          "Adding a favicon to a new website",
          "Checking why an icon is not showing",
          "Creating app icons for a web app"
    ],
  },
  {
    slug: "epapercraft-shiryu",
    name: "ePaperCraft SHIRYU",
    tagline: "Model, unfold and print papercraft from one Windows app",
    description: "ePaperCraft SHIRYU lets you build a simple 3D shape, color it, unfold it into printable parts and assemble it with scissors and glue. It includes more than 70 ready-made models and does not depend on files from another 3D program. It costs a one-time $5 on Steam or the Microsoft Store and is meant for hobby and classroom use, not precision work.",
    category: "graphic-design",
    tags: ["papercraft","3d modeling","windows app","printable crafts","one-time purchase"],
    url: "https://craft.inazuma7.co.jp/index_en.html",
    pricing: "paid",
    featured: false,
    logo: "🐉",
    domain: "craft.inazuma7.co.jp",
    pros: [
          "Modeling, unfolding and printing in one app",
          "More than 70 models included",
          "Low one-time price",
          "Available in English and Japanese"
    ],
    cons: [
          "Built for Windows",
          "Best for simple, blocky shapes",
          "Not suited to high-precision work"
    ],
    useCases: [
          "Hobbyist designing a paper model",
          "Teacher running a craft lesson",
          "Beginner learning how 3D shapes unfold"
    ],
  },
  {
    slug: "fudge",
    name: "Fudge",
    tagline: "Inspect real websites for fonts, colors and layout, and pass them to your AI agent",
    description: "Fudge studies live websites and returns their typography, colors, spacing and other design details. You can save references with a Chrome extension or connect AI coding tools through its MCP server, so they build from real examples. There is a free tier, but its limits and paid prices differ between the company's pages, so check them before subscribing.",
    category: "ui-design",
    tags: ["design references","web design","mcp","typography","color palettes"],
    url: "https://design.withfudge.com/",
    pricing: "freemium",
    featured: false,
    logo: "🍫",
    domain: "design.withfudge.com",
    pros: [
          "Pulls design details from live sites",
          "MCP server for AI coding tools",
          "Chrome extension for saving references",
          "Free tier to try"
    ],
    cons: [
          "Prices differ between the company's own pages",
          "Free access to AI features is limited or unclear",
          "Use it for reference, not for copying another site's design"
    ],
    useCases: [
          "Finding a font pairing used on a real site",
          "Giving a coding agent better design direction",
          "Collecting references before a redesign"
    ],
  },
  {
    slug: "geotaggingphotos",
    name: "GeotaggingPhotos",
    tagline: "Add or edit GPS location and EXIF data on photos in your browser",
    description: "GeotaggingPhotos writes location data to images after you enter coordinates or place a pin on a map. It can tag up to 50 photos at once and shows any GPS data already in a file. The site says files are processed in your browser. Remember that location data stays with a photo when you share it, so avoid tagging private places.",
    category: "asset-management",
    tags: ["geotagging","exif editor","gps","photo metadata","free tool"],
    url: "https://www.geotaggingphotos.com/",
    pricing: "free",
    featured: false,
    logo: "📍",
    domain: "geotaggingphotos.com",
    pros: [
          "Free to use",
          "Tags up to 50 photos together",
          "Shows existing location data",
          "Map pin or typed coordinates"
    ],
    cons: [
          "One location applies to the whole batch",
          "Pages disagree on HEIC support",
          "Shared photos can reveal where they were taken"
    ],
    useCases: [
          "Photographer organizing travel images",
          "Drone operator adding missing coordinates",
          "Checking whether a photo contains location data"
    ],
  },
  {
    slug: "woff2-font-preview",
    name: "WOFF2 Font Preview",
    tagline: "Preview web fonts, glyphs and variable axes in your browser",
    description: "WOFF2 Font Preview opens a web font file so you can test it with your own text, check for missing characters and adjust variable settings. You can compare two fonts side by side and copy the CSS needed to use one. The site says font files stay in your browser, and each can be up to 25 MB.",
    category: "asset-management",
    tags: ["woff2","web fonts","font viewer","variable fonts","free tool"],
    url: "https://woff2fontpreview.com/",
    pricing: "free",
    featured: false,
    logo: "🔠",
    domain: "woff2fontpreview.com",
    pros: [
          "Font files are not uploaded",
          "Compares two fonts with the same text",
          "Finds missing characters",
          "Creates the CSS for you"
    ],
    cons: [
          "Focused on WOFF2 files",
          "Does not convert fonts",
          "Check the font's license before using it"
    ],
    useCases: [
          "Developer testing a variable font",
          "Designer comparing two typefaces",
          "Checking accents before launching a translated site"
    ],
  },
  {
    slug: "animated-webp-viewer",
    name: "Animated WebP Viewer",
    tagline: "Pause, step through and export frames from animated WebP files",
    description: "Animated WebP Viewer opens an animated image in the browser so you can pause it, change its speed and move one frame at a time. You can save a single frame as a PNG or export up to 500 at once with timing data. It is free, files stay on your device, and an offline version is available.",
    category: "motion",
    tags: ["webp","animation","frame export","image viewer","free tool"],
    url: "https://animatedwebpviewer.com/",
    pricing: "free",
    featured: false,
    logo: "🎞️",
    domain: "animatedwebpviewer.com",
    pros: [
          "Free, with files kept on your device",
          "Frame-by-frame controls",
          "Exports PNG frames with timing data",
          "Offline version available"
    ],
    cons: [
          "Works with WebP only",
          "Does not edit or create animations",
          "Files are limited to 100 MB"
    ],
    useCases: [
          "Checking the timing of a web animation",
          "Saving one frame as a still image",
          "Developer finding out why an animation looks wrong"
    ],
  },
  {
    slug: "horizonx",
    name: "HorizonX",
    tagline: "React and Tailwind components, Figma kits and website sections by subscription",
    description: "HorizonX is a library of ready-made interface pieces for designers and developers, with React and Tailwind code, Figma templates, dashboards and page sections. It is aimed at people building with tools such as Cursor, Lovable and v0. Plans run from $24.99 to $99.99 a month with limits on premium downloads, and paid plans include a commercial license.",
    category: "ui-design",
    tags: ["ui kit","react components","tailwind","figma templates","shadcn"],
    url: "https://horizonx.so/",
    pricing: "freemium",
    featured: false,
    logo: "🌅",
    domain: "horizonx.so",
    pros: [
          "Code and Figma files in one library",
          "Commercial license on paid plans",
          "Annual billing costs about half as much",
          "Includes full page sections and dashboards"
    ],
    cons: [
          "Premium downloads are limited each month",
          "No one-time purchase option",
          "Free component libraries cover many basics"
    ],
    useCases: [
          "Founder building a landing page quickly",
          "Developer adding polished components to an app",
          "Freelancer starting client designs from a kit"
    ],
  },
  {
    slug: "oklch-color-palette-generator",
    name: "OKLCH Color Palette Generator",
    tagline: "Build OKLCH color scales, check contrast and export design tokens",
    description: "OKLCH Color Palette Generator, also called OKLCH Palette Lab, creates color scales of 3 to 15 steps, harmony palettes and palettes taken from an image. It checks WCAG contrast, previews APCA and exports CSS variables, Tailwind v4 themes and design-token JSON. It runs in the browser, but share links show your colors and settings to anyone who has the link.",
    category: "ui-design",
    tags: ["oklch","color palette","design tokens","contrast checker","tailwind","free tool"],
    url: "https://oklchcolorpalettegenerator.com/",
    pricing: "free",
    featured: false,
    logo: "🎨",
    domain: "oklchcolorpalettegenerator.com",
    pros: [
          "WCAG checks alongside the palette",
          "Exports CSS, Tailwind v4 and token JSON",
          "Supports sRGB and Display P3",
          "Can pull a palette from an image"
    ],
    cons: [
          "Shared image palettes can include samples from the original",
          "APCA is offered as a preview",
          "Source images are limited to 12 MB"
    ],
    useCases: [
          "Developer creating a Tailwind color scale",
          "Designer checking text contrast",
          "Team exporting tokens for a design system"
    ],
  },
  {
    slug: "mycollages",
    name: "MyCollages",
    tagline: "Free photo collage maker with no sign-up or watermark",
    description: "MyCollages is a browser editor for arranging photos in grids or creative shapes, with frames, text and a photo calendar. Smart fill suggests a layout, keeps faces in view and points out duplicates. You can export PNG, JPG, MP4 or a 300 DPI PDF, and the site says photos never leave your device. It is paid for by ads.",
    category: "graphic-design",
    tags: ["photo collage","collage maker","templates","print pdf","free tool"],
    url: "https://mycollages.io",
    pricing: "free",
    featured: false,
    logo: "🖼️",
    domain: "mycollages.io",
    pros: [
          "Free with no sign-up or watermark",
          "Accepts HEIC photos from iPhones",
          "Print-ready PDF export",
          "Photos stay on your device, according to the site"
    ],
    cons: [
          "Ads appear often",
          "Photos are limited to 20 MB each",
          "The homepage does not name the company behind it"
    ],
    useCases: [
          "Making a family photo collage to print",
          "Creating a quick collage for social media",
          "Designing a photo calendar"
    ],
  },
  {
    slug: "image-resizer-tool",
    name: "Image Resizer Tool",
    tagline: "Resize images by pixels in your browser without signing up",
    description: "Image Resizer Tool changes the width and height of pictures for websites, email or social posts and lets you download the results together. The site also links to tools for hitting a target file size, converting formats, cropping and flipping. It is free without an account, and the site says images are not uploaded to its server.",
    category: "graphic-design",
    tags: ["image resizer","crop","image converter","browser-based","free tool"],
    url: "https://imageresizer.tools/",
    pricing: "free",
    featured: false,
    logo: "📐",
    domain: "imageresizer.tools",
    pros: [
          "Free with no account",
          "Images are processed in the browser, according to the site",
          "Download all results at once",
          "Related tools for cropping and conversion"
    ],
    cons: [
          "File size and format limits are not stated on the homepage",
          "Basic next to a full image editor",
          "Many free sites offer the same function"
    ],
    useCases: [
          "Shrinking a photo for an email",
          "Matching an image to a social media size",
          "Preparing pictures for a website"
    ],
  },
  {
    slug: "discord-sticker-compressor",
    name: "Discord Sticker Compressor",
    tagline: "Turn images and GIFs into stickers that meet Discord's size limits",
    description: "Discord Sticker Compressor converts GIF, APNG, WebP, PNG or JPG files into 320 by 320 stickers under Discord's 512 KB limit. It handles up to ten files at a time and animations of up to five seconds. It is free without an account, files stay on your device, and it is not connected to Discord.",
    category: "motion",
    tags: ["discord","stickers","apng","image compression","free tool"],
    url: "https://discordstickercompressor.com/",
    pricing: "free",
    featured: false,
    logo: "🗜️",
    domain: "discordstickercompressor.com",
    pros: [
          "Free with no account",
          "Works with still and animated files",
          "Processes up to ten files together",
          "Files are not uploaded, according to the site"
    ],
    cons: [
          "Made for Discord stickers only",
          "Animations are limited to five seconds",
          "Heavy compression can reduce quality"
    ],
    useCases: [
          "Server owner adding custom stickers",
          "Artist preparing an animated sticker",
          "Fixing a file Discord rejected as too large"
    ],
  },
];
