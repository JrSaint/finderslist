export type Category =
  | "writing"
  | "coding"
  | "image"
  | "video-audio"
  | "productivity"
  | "research"
  | "marketing"
  | "design";

export interface Tool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: Category;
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

export const CATEGORIES: Record<Category, { label: string; emoji: string; description: string; gradient: string; guide?: string }> = {
  writing: { label: "Writing & Content", emoji: "✍️", description: "AI tools for copywriting, blogs, emails, and more.", gradient: "from-violet-600/30 to-purple-800/40", guide: "AI writing tools generate, edit, and refine text for blog posts, marketing copy, emails, social media captions, and long-form content. They are best for content marketers, copywriters, and anyone who produces written material at scale. Look for tools with strong brand voice customization, plagiarism checking, and the ability to maintain context across longer documents." },
  coding: { label: "Coding & Dev", emoji: "💻", description: "AI-powered coding assistants and developer tools.", gradient: "from-cyan-600/30 to-blue-800/40", guide: "AI coding assistants help developers write, debug, refactor, and document code faster through inline suggestions, chat-based code generation, and automated test creation. They are ideal for software engineers and development teams looking to accelerate their workflow without sacrificing code quality. Evaluate tools based on language support, IDE integration, codebase context awareness, and whether they offer enterprise-grade security and privacy controls." },
  image: { label: "Image Generation", emoji: "🎨", description: "Generate, edit, and enhance images with AI.", gradient: "from-pink-600/30 to-rose-800/40", guide: "AI image generation tools create original images, illustrations, and graphics from text prompts, and can also edit, upscale, and enhance existing images. They are perfect for marketers, designers, and content creators who need visual assets quickly without hiring a photographer or illustrator. Compare tools based on output quality, style consistency, commercial usage rights, and whether they offer fine-tuning controls for brand-specific visual styles." },
  "video-audio": { label: "Video & Audio", emoji: "🎬", description: "AI tools for video creation, editing, and audio production.", gradient: "from-amber-600/30 to-orange-800/40", guide: "AI video and audio tools automate video editing, generate voiceovers, create animations, transcribe audio, and produce podcast-ready content with minimal manual effort. They are best for content creators, marketers, and educators who need to produce multimedia content efficiently. Look for tools with natural-sounding voice synthesis, accurate transcription, and the ability to repurpose long-form video into short clips for social media." },
  productivity: { label: "Productivity", emoji: "⚡", description: "Automate workflows and supercharge your output.", gradient: "from-emerald-600/30 to-teal-800/40", guide: "AI productivity tools automate repetitive tasks, summarize documents, manage emails, organize notes, and connect your apps through intelligent workflows. They are ideal for professionals and teams drowning in busywork who want to reclaim hours each week for higher-value activities. Prioritize tools that integrate with your existing stack, offer customizable automation triggers, and provide clear time-savings metrics." },
  research: { label: "Research & Data", emoji: "🔬", description: "AI tools for data analysis, research, and knowledge management.", gradient: "from-blue-600/30 to-indigo-800/40", guide: "AI research and data tools help you analyze datasets, extract insights from documents, synthesize information across sources, and build searchable knowledge bases. They are best for researchers, analysts, and knowledge workers who need to process large volumes of information quickly and accurately. Evaluate tools based on source citation quality, data privacy policies, and the ability to handle domain-specific terminology and document formats." },
  marketing: { label: "Marketing & SEO", emoji: "📈", description: "Grow your audience with AI-powered marketing tools.", gradient: "from-orange-600/30 to-red-800/40", guide: "AI marketing and SEO tools help you research keywords, optimize content for search engines, generate ad copy, personalize email campaigns, and analyze competitor strategies. They are ideal for marketing teams and growth professionals who need data-driven insights to improve their organic and paid performance. Look for tools with accurate keyword difficulty scoring, content optimization suggestions, and integration with Google Search Console and analytics platforms." },
  design: { label: "Design & UI", emoji: "🖌️", description: "AI-assisted design tools for websites, apps, and graphics.", gradient: "from-fuchsia-600/30 to-purple-800/40", guide: "AI design tools assist with creating website layouts, app interfaces, graphics, and brand assets by generating design suggestions, automating repetitive tasks, and converting sketches or prompts into polished mockups. They are perfect for designers seeking to speed up their workflow and non-designers who need professional-looking results. Compare tools based on template quality, export format options, and the level of design customization available beyond AI-generated starting points." },
};

export const AI_TOOLS_EDITORIAL = {
  title: "How to Choose the Right AI Tools in 2026",
  intro: `Artificial intelligence tools have become essential across nearly every professional domain, from writing and coding to image generation, video production, and data analysis. The AI landscape is evolving at breakneck speed, with new models and tools launching weekly. Choosing the right AI tools depends on your specific use case, technical comfort level, and whether you need a general-purpose assistant or a specialized solution.\n\nThe current generation of AI tools falls into several major categories: writing assistants for content creation and editing, coding copilots for software development, image generators for visual content, video and audio tools for multimedia production, and specialized design tools for UI and creative work. Large language models like GPT-4, Claude, and Gemini power many of these tools, but the user experience, integrations, and fine-tuning for specific tasks vary dramatically between products built on similar underlying technology.\n\nWhen evaluating AI tools, look beyond the marketing hype and test them with your actual workflows. The best AI tool is the one that integrates smoothly into your existing process and consistently produces output that requires minimal human editing. Free tiers and trials are widely available, so test at least two or three options before committing to a paid subscription. Also consider data privacy: understand whether your inputs are used for model training and whether the tool complies with your organization's data handling requirements.`,
  buyerGuide: [
    "Output quality for your use case -- AI tools vary significantly in quality across different tasks. Test each tool with real examples from your work rather than relying on cherry-picked demos. A model that excels at creative writing may struggle with technical documentation and vice versa.",
    "Integration with your workflow -- The most useful AI tools integrate directly into the apps you already use, whether that is your IDE, email client, design software, or CMS. Standalone tools that require copy-pasting between windows add friction that reduces adoption.",
    "Data privacy and security -- Understand whether your inputs are used for model training, where data is stored, and whether the tool is compliant with SOC 2, GDPR, or your industry's specific regulations. Enterprise plans typically offer stronger privacy guarantees than consumer tiers.",
    "Pricing and usage limits -- AI tool pricing ranges from free tiers with rate limits to $20-50/month consumer plans to enterprise contracts. Pay attention to token limits, generation caps, and whether pricing is per-user or per-organization.",
    "Accuracy and hallucination risk -- All generative AI tools can produce plausible-sounding but incorrect information. Evaluate how often each tool hallucinates in your domain and whether it provides source citations or confidence indicators to help you verify output.",
  ],
  faq: [
    {
      question: "Which AI writing tool produces the most natural-sounding content?",
      answer: "Claude and GPT-4 are generally considered the strongest general-purpose writing models in 2026, but output quality depends heavily on the prompt and use case. For marketing copy, Jasper and Copy.ai add helpful templates and brand voice features on top of these base models.",
    },
    {
      question: "Are AI-generated images safe to use commercially?",
      answer: "Most major AI image generators (Midjourney, DALL-E, Adobe Firefly) grant commercial usage rights on paid plans. However, copyright law around AI-generated content is still evolving. Adobe Firefly is trained exclusively on licensed content, making it the safest choice for risk-averse commercial use.",
    },
    {
      question: "Will AI coding tools replace software developers?",
      answer: "No, but they are dramatically changing how developers work. AI coding assistants like GitHub Copilot and Cursor accelerate development by handling boilerplate code, suggesting implementations, and debugging, but they still require experienced developers to architect systems, review output, and handle complex logic.",
    },
  ],
};

export const TOOLS: Tool[] = [
  // ── WRITING ──────────────────────────────────────────────────────────────
    {
    slug: "chatgpt",
    name: "ChatGPT",
    tagline: "The world's most popular AI assistant",
    description: "ChatGPT by OpenAI is a conversational AI that can write, code, analyze, summarize, translate, and much more — the go-to starting point for most AI workflows. GPT-5 handles text, images, and voice in one interface, while the free tier gives millions of users access to powerful AI with no credit card required.",
    category: "writing",
    tags: ["chatbot","writing","coding","analysis"],
    url: "https://chat.openai.com",
    affiliateUrl: "https://chat.openai.com",
    pricing: "freemium",
    featured: true,
    logo: "🤖",
    domain: "openai.com",
    pros: ["Versatile — handles writing, coding, math, and analysis","Free tier is generous and requires no credit card","Multimodal: accepts images, audio, and files","Massive plugin and GPT ecosystem"],
    cons: ["Can hallucinate facts — always verify important information","Context window resets with each new conversation"],
    useCases: ["Draft a blog post, email, or social caption from a short brief","Debug code or explain error messages step by step","Summarize a long document or PDF into key takeaways"],
    lastReviewed: "2026-06-10",
  },
    {
    slug: "claude",
    name: "Claude",
    tagline: "Thoughtful AI for complex reasoning and long documents",
    description: "Claude by Anthropic excels at nuanced reasoning, long-context document analysis, and coding. Known for its careful, balanced responses and a 1M token context window — among the largest available — making it ideal for analyzing entire codebases, legal documents, or research papers in a single session.",
    category: "writing",
    tags: ["chatbot","writing","analysis","long-context"],
    url: "https://claude.ai",
    affiliateUrl: "https://claude.ai",
    pricing: "freemium",
    featured: true,
    logo: "🧠",
    domain: "claude.ai",
    pros: ["1M token context window — among the largest available","Exceptional at nuanced writing and tone","Refuses harmful requests more reliably than most","Strong at coding, math, and document analysis"],
    cons: ["No web browsing on the free tier","Rate limits can be restrictive on heavy usage"],
    useCases: ["Upload an entire PDF report and ask detailed questions about it","Review and rewrite a lengthy legal or technical document","Generate a thoughtful, well-structured long-form article"],
    lastReviewed: "2026-06-10",
  },
  {
    slug: "grammarly",
    name: "Grammarly",
    tagline: "AI writing assistant for clarity and correctness",
    description: "Grammarly checks grammar, spelling, tone, and style across everything you write — emails, documents, social posts — with browser and desktop integrations. The premium tier adds advanced clarity suggestions, plagiarism detection, and a generative AI writing assistant powered by Grammarly's own models.",
    category: "writing",
    tags: ["grammar", "writing", "editing", "browser extension"],
    url: "https://grammarly.com",
    affiliateUrl: "https://grammarly.pxf.io/KBB41a",
    pricing: "freemium",
    featured: false,
    logo: "✅",
    domain: "grammarly.com",
    pros: [
      "Works everywhere — browser, Google Docs, Word, desktop apps",
      "Real-time suggestions as you type",
      "Tone detection helps match your intended voice",
    ],
    cons: [
      "Premium pricing ($12–30/month) adds up over time",
      "Can over-correct natural, conversational writing",
    ],
    useCases: [
      "Proofread a professional email before sending",
      "Improve the clarity and readability of a blog draft",
      "Check tone when writing sensitive or formal messages",
    ],
  },
  {
    slug: "writesonic",
    name: "Writesonic",
    tagline: "AI writer for blogs, ads, and SEO content",
    description: "A hybrid content platform combining an AI writing engine for blogs, landing pages, and marketing copy with an AI search visibility suite. Supports GPT-4o, Claude, and other models. Chatsonic adds real-time web search, while Botsonic enables custom AI chatbots for websites.",
    category: "writing",
    tags: ["blog writing", "SEO content", "marketing copy", "AI writing"],
    url: "https://writesonic.com",
    affiliateUrl: "https://writesonic.com",
    pricing: "freemium",
    featured: false,
    logo: "✍️",
    domain: "writesonic.com",
    pros: [
      "Supports multiple AI models including GPT-4o and Claude",
      "Built-in SEO tools and keyword optimization",
      "Real-time web search via Chatsonic",
    ],
    cons: [
      "Output can feel formulaic without heavy prompting",
      "Free tier is limited to a small number of words per month",
    ],
    useCases: [
      "Generate a full SEO blog post from a target keyword",
      "Create 10 ad headline variations for an A/B test",
      "Write product descriptions for an e-commerce catalog",
    ],
  },
  {
    slug: "sudowrite",
    name: "Sudowrite",
    tagline: "The AI writing partner built exclusively for fiction authors",
    description: "Powered by a proprietary model fine-tuned on published novels, Sudowrite understands scene blocking, dialogue rhythm, and genre conventions. Tools include Story Engine (plot outlining), Write (continue your prose), Describe (add sensory detail), and Brainstorm (generate ideas). Built by authors, for authors.",
    category: "writing",
    tags: ["fiction writing", "novel writing", "creative writing", "storytelling"],
    url: "https://sudowrite.com",
    pricing: "paid",
    featured: false,
    logo: "📖",
    domain: "sudowrite.com",
    pros: [
      "Trained specifically on fiction — understands narrative craft",
      "Tools for every stage: outline, draft, revise, expand",
      "Maintains your prose style and character voice",
    ],
    cons: [
      "Paid-only — no free tier",
      "Not useful for non-fiction, marketing, or business writing",
    ],
    useCases: [
      "Overcome writer's block by generating the next scene",
      "Add vivid sensory description to a flat paragraph",
      "Build out a story outline into a full chapter structure",
    ],
  },
  {
    slug: "gamma",
    name: "Gamma",
    tagline: "Turn a prompt into a polished presentation in seconds",
    description: "Gamma generates modern, scrollable decks and documents from a single prompt or imported file, with AI-assisted design, layout, and formatting built in. Unlike PowerPoint-style tools, Gamma outputs web-native, shareable presentations with real-time collaboration. Free tier available; Plus plan from $8/month.",
    category: "writing",
    tags: ["presentations", "AI slides", "document creation", "pitch decks"],
    url: "https://gamma.app",
    affiliateUrl: "https://gamma.app",
    pricing: "freemium",
    featured: true,
    logo: "🎞️",
    domain: "gamma.app",
    pros: [
      "Generates a full deck from a one-sentence prompt",
      "Web-native — share a link, no file downloads needed",
      "Beautiful default design with zero effort",
    ],
    cons: [
      "Less granular design control than PowerPoint or Keynote",
      "Best for simple presentations; complex layouts require manual work",
    ],
    useCases: [
      "Create a startup pitch deck from a paragraph description",
      "Turn a blog post or report into a visual presentation",
      "Build a client-facing proposal in under 10 minutes",
    ],
  },
  {
    slug: "wordtune",
    name: "Wordtune",
    tagline: "Rewrite and improve any sentence with AI suggestions",
    description: "Wordtune offers real-time rewriting suggestions to improve tone, clarity, and conciseness across any writing surface — email, docs, or social posts. Integrates with Google Docs and Chrome. Its AI Summaries feature can condense long articles and YouTube videos into quick bullet points.",
    category: "writing",
    tags: ["rewriting", "tone improvement", "clarity", "writing assistant"],
    url: "https://wordtune.com",
    affiliateUrl: "https://wordtune.com",
    pricing: "freemium",
    featured: false,
    logo: "🖊️",
    domain: "wordtune.com",
    pros: [
      "Inline suggestions — no copy-pasting into a separate tool",
      "Multiple rewrite variants let you choose the best phrasing",
      "Works directly in Google Docs",
    ],
    cons: [
      "Free tier is limited to 10 rewrites per day",
      "Less effective for long-form content",
    ],
    useCases: [
      "Rephrase an awkward email sentence into something professional",
      "Adjust the tone of a message from formal to casual",
      "Summarize a lengthy article into a few bullet points",
    ],
  },
  {
    slug: "quillbot",
    name: "QuillBot",
    tagline: "AI paraphrasing and summarization tool used by 50M+ writers",
    description: "QuillBot is one of the most widely used AI writing tools, offering paraphrasing, grammar checking, summarization, citation generation, and a plagiarism checker in one dashboard. Its paraphraser has 8 modes including Standard, Fluency, Academic, and Creative, letting you match tone to your audience.",
    category: "writing",
    tags: ["paraphrasing", "summarization", "grammar", "academic writing"],
    url: "https://quillbot.com",
    pricing: "freemium",
    featured: false,
    logo: "🖊️",
    domain: "quillbot.com",
    pros: [
      "8 paraphrasing modes for different tones and audiences",
      "Free tier is genuinely useful — no steep paywall",
      "Academic mode ideal for essays and research papers",
    ],
    cons: [
      "Output sometimes loses the original nuance",
      "Not a replacement for original thinking in academic work",
    ],
    useCases: [
      "Paraphrase a passage to avoid plagiarism in academic writing",
      "Simplify a technical paragraph for a general audience",
      "Summarize research articles into key takeaways",
    ],
  },
  {
    slug: "hemingway-editor",
    name: "Hemingway Editor",
    tagline: "Make your writing bold and clear",
    description: "Hemingway Editor highlights complex sentences, excessive adverbs, passive voice, and hard-to-read phrases in color-coded overlays. The goal is Hemingway-style clarity: short sentences, active voice, no weasel words. The web version is free; the desktop app adds offline access and direct publishing.",
    category: "writing",
    tags: ["readability", "editing", "clarity", "simplify"],
    url: "https://hemingwayapp.com",
    pricing: "freemium",
    featured: false,
    logo: "✏️",
    domain: "hemingwayapp.com",
    pros: [
      "Free web version with no signup required",
      "Color-coded highlights make editing fast and visual",
      "Readability grade score helps target your audience",
    ],
    cons: [
      "Applies rigid rules — not all 'complex' sentences are bad",
      "No AI generation, only editing assistance",
    ],
    useCases: [
      "Simplify a dense technical document for a general audience",
      "Improve the readability grade of a landing page",
      "Edit marketing copy to be punchy and scannable",
    ],
  },
  {
    slug: "rytr",
    name: "Rytr",
    tagline: "Affordable AI writing assistant with 40+ use-case templates",
    description: "Rytr offers 40+ writing templates covering blog posts, email subject lines, product descriptions, social media content, SEO meta descriptions, and more. At $9/month for unlimited words, it's one of the most affordable full-featured AI writers available, with a Chrome extension and API access.",
    category: "writing",
    tags: ["blog writing", "copywriting", "templates", "affordable"],
    url: "https://rytr.me",
    affiliateUrl: "https://rytr.me",
    pricing: "freemium",
    featured: false,
    logo: "✍️",
    domain: "rytr.me",
    pros: [
      "Very affordable — unlimited plan starts at $9/month",
      "40+ templates cover most common writing tasks",
      "Simple interface, no learning curve",
    ],
    cons: [
      "Output quality lags behind GPT-4-based tools",
      "Limited customization for complex or nuanced content",
    ],
    useCases: [
      "Write 20 product descriptions for an e-commerce store",
      "Generate email subject line variations for A/B testing",
      "Draft social media posts for a month in one session",
    ],
  },

  // ── CODING ───────────────────────────────────────────────────────────────
  {
    slug: "github-copilot",
    name: "GitHub Copilot",
    tagline: "AI pair programmer built into your editor",
    description: "GitHub Copilot suggests code and entire functions in real time directly inside VS Code, JetBrains, Neovim, and more. Trained on billions of lines of public code, it understands context across files. Copilot Chat lets you explain, fix, and refactor code in natural language without leaving the editor.",
    category: "coding",
    tags: ["coding", "autocomplete", "vscode", "jetbrains"],
    url: "https://github.com/features/copilot",
    affiliateUrl: "https://github.com/features/copilot",
    pricing: "paid",
    featured: true,
    logo: "🐙",
    domain: "github.com",
    pros: [
      "Deep IDE integration — works in VS Code, JetBrains, Neovim",
      "Multi-file context awareness",
      "Free for verified students and open-source maintainers",
    ],
    cons: [
      "Requires a paid subscription ($10/month) for most users",
      "Suggestions sometimes include outdated or insecure patterns",
    ],
    useCases: [
      "Autocomplete boilerplate functions and repetitive code patterns",
      "Explain an unfamiliar codebase in plain English",
      "Write unit tests for an existing function automatically",
    ],
  },
    {
    slug: "cursor",
    name: "Cursor",
    tagline: "The AI-first code editor",
    description: "Cursor is a fork of VS Code built around AI. Chat with your codebase, generate multi-file edits, and ask questions about any code — all natively in the editor. Cursor's Composer feature plans and executes changes across multiple files, while its Tab autocomplete surpasses Copilot in prediction accuracy.",
    category: "coding",
    tags: ["coding","editor","vscode","chat"],
    url: "https://cursor.sh",
    affiliateUrl: "https://cursor.sh",
    pricing: "freemium",
    featured: true,
    logo: "⚡",
    domain: "cursor.com",
    pros: ["Full VS Code compatibility — use your existing extensions","Multi-file Composer plans and executes complex changes","Codebase-aware chat understands your entire project"],
    cons: ["Pro plan ($20/month) uses a usage-credit model that can add costs on heavy usage","AI features can be slow on large codebases"],
    useCases: ["Refactor an entire module across multiple files at once","Ask 'how does authentication work in this app?' and get a code-specific answer","Generate a new feature from a plain English description"],
    startingPrice: "$20/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-10",
  },
  {
    slug: "bolt-new",
    name: "Bolt.new",
    tagline: "Build and deploy full-stack web apps from a text prompt",
    description: "Bolt.new by StackBlitz lets you describe a web app and watch it get built, run, and deployed in the browser — no local setup required. It can install packages, run servers, and write full-stack code (React, Node, databases) in one session. Ideal for prototyping and launching MVPs fast.",
    category: "coding",
    tags: ["full-stack", "web app builder", "browser IDE", "no setup"],
    url: "https://bolt.new",
    pricing: "freemium",
    featured: true,
    logo: "⚡",
    domain: "bolt.new",
    pros: [
      "Full-stack app from a prompt, running in seconds",
      "No local setup — everything runs in the browser",
      "Deploys directly to Netlify or StackBlitz",
    ],
    cons: [
      "Token limits on free tier cap project complexity",
      "Complex custom architectures still need manual coding",
    ],
    useCases: [
      "Prototype a SaaS landing page with working auth in one session",
      "Build a personal portfolio site from a description",
      "Create a working CRUD app to demo to stakeholders",
    ],
  },
  {
    slug: "lovable",
    name: "Lovable",
    tagline: "GPT Engineer — describe your app, get production-ready code",
    description: "Lovable (formerly GPT Engineer) turns natural language descriptions into production-ready web applications with React, TypeScript, and Tailwind. It connects to Supabase for databases, integrates with GitHub for version control, and deploys to a live URL — making it a full software development workflow in one tool.",
    category: "coding",
    tags: ["app builder", "React", "Supabase", "no-code to code"],
    url: "https://lovable.dev",
    pricing: "freemium",
    featured: false,
    logo: "💜",
    domain: "lovable.dev",
    pros: [
      "Generates production-quality React + TypeScript code",
      "Native Supabase integration for real databases",
      "GitHub sync keeps code versioned and exportable",
    ],
    cons: [
      "Works best for standard web app patterns",
      "Complex custom logic often requires manual editing",
    ],
    useCases: [
      "Build a fully functional SaaS MVP in a weekend",
      "Create a customer portal with auth and database",
      "Prototype a dashboard app to validate a business idea",
    ],
  },
  {
    slug: "replit-ai",
    name: "Replit AI",
    tagline: "AI coding assistant in the browser IDE",
    description: "Replit's AI features include code completion, debugging, and natural language code generation — all inside a browser-based IDE that requires zero setup. Replit Agent can plan, scaffold, and build full applications from a description, while the collaborative environment lets teams work on the same code in real time.",
    category: "coding",
    tags: ["coding", "browser", "ide", "beginner-friendly"],
    url: "https://replit.com",
    affiliateUrl: "https://replit.com",
    pricing: "freemium",
    featured: false,
    logo: "🔄",
    domain: "replit.com",
    pros: [
      "Zero setup — code in any language instantly in the browser",
      "Great for beginners and students",
      "Real-time multiplayer collaboration",
    ],
    cons: [
      "Slower than local IDEs for large projects",
      "AI Agent features require a paid Core subscription",
    ],
    useCases: [
      "Learn to code without installing anything",
      "Build and host a Discord bot in minutes",
      "Collaborate on code with a remote teammate in real time",
    ],
  },
    {
    slug: "windsurf",
    name: "Windsurf",
    tagline: "The agentic AI IDE that autonomously plans and edits code",
    description: "Formerly Codeium, Windsurf is a full VS Code-based AI IDE built around Cascade — an agentic system that understands your entire codebase, proposes multi-file edits, and runs terminal commands autonomously. Cognition, the maker of the Devin coding agent, acquired Windsurf in late 2025, and the product now ships Cognition's SWE models alongside Cascade's step-by-step agentic flows.",
    category: "coding",
    tags: ["AI IDE","agentic coding","multi-file editing","code completion"],
    url: "https://windsurf.com",
    pricing: "freemium",
    featured: true,
    logo: "🌊",
    domain: "windsurf.com",
    pros: ["Cascade agent plans and executes multi-step coding tasks","Full VS Code compatibility with all extensions","Free tier includes capable AI models"],
    cons: ["Agentic features can make unexpected file changes","Newer than Cursor — smaller community and fewer tutorials"],
    useCases: ["Tell it to add a feature and watch it write, test, and run the code","Migrate a codebase to a new framework autonomously","Debug a complex issue by letting the agent trace it end-to-end"],
    status: "acquired",
    lastReviewed: "2026-06-10",
  },
  {
    slug: "claude-code",
    name: "Claude Code",
    tagline: "Agentic coding in your terminal",
    description: "Claude Code is an agentic coding tool that runs in your terminal, reads your entire codebase, and can autonomously write, edit, and debug code across multiple files. It executes shell commands, runs tests, and fixes failures in a loop — acting as a true software agent rather than just an autocomplete tool.",
    category: "coding",
    tags: ["coding", "terminal", "agentic", "codebase"],
    url: "https://claude.ai/code",
    pricing: "freemium",
    featured: false,
    logo: "🖥️",
    domain: "claude.ai",
    pros: [
      "Reads and reasons over your entire codebase",
      "Runs terminal commands and fixes test failures autonomously",
      "Works with any language or framework",
    ],
    cons: [
      "Requires Anthropic API key — costs vary by usage",
      "Terminal-only; no GUI for less technical users",
    ],
    useCases: [
      "Implement a GitHub issue end-to-end from the terminal",
      "Run tests and automatically fix all failures",
      "Refactor a large module with full codebase context",
    ],
  },
  {
    slug: "tabnine",
    name: "Tabnine",
    tagline: "Privacy-first AI code assistant for enterprise teams",
    description: "Tabnine provides AI code completion and a Code Review Agent inside VS Code and JetBrains, with a zero-data-retention architecture for enterprise security teams. Supports Llama 3, Claude, and Gemini — and can be deployed fully on-premises for maximum data privacy in regulated industries.",
    category: "coding",
    tags: ["enterprise coding", "code review", "privacy-first", "JetBrains"],
    url: "https://tabnine.com",
    pricing: "paid",
    featured: false,
    logo: "🛡️",
    domain: "tabnine.com",
    pros: [
      "On-premises deployment option for strict data compliance",
      "Zero-data-retention guarantees for enterprise customers",
      "Supports all major IDEs",
    ],
    cons: [
      "Higher cost than general-purpose AI coding tools",
      "Less impressive output than Copilot on creative tasks",
    ],
    useCases: [
      "Add AI coding assistance to a team with strict data policies",
      "Deploy a private AI coding agent on your own servers",
      "Automate code review for security and quality standards",
    ],
  },
  {
    slug: "aider",
    name: "Aider",
    tagline: "Open-source terminal AI agent for repository-level edits",
    description: "Aider is a terminal-based AI coding agent that works directly with your Git repo, handling multi-file refactors, debugging loops, and scoped task execution. Fully open source and free — you only pay for the AI API (supports GPT-4, Claude, and local models via Ollama). Ranked #1 on the SWE-Bench coding benchmark.",
    category: "coding",
    tags: ["open source", "terminal AI", "multi-file refactor", "Git integration"],
    url: "https://aider.chat",
    pricing: "free",
    featured: false,
    logo: "🖥️",
    domain: "aider.chat",
    pros: [
      "Completely open source — free to use and modify",
      "Automatic Git commits after each change",
      "Works with GPT-4, Claude, or local Ollama models",
    ],
    cons: [
      "Requires terminal comfort — not beginner-friendly",
      "You pay separately for the underlying API",
    ],
    useCases: [
      "Refactor an old codebase with AI-authored Git commits",
      "Run a multi-step coding task from a task description file",
      "Use local models for private, offline AI coding",
    ],
  },
  {
    slug: "qodo",
    name: "Qodo",
    tagline: "AI that generates meaningful tests and code reviews",
    description: "Qodo analyzes your code and automatically generates unit tests, integration tests, and pull request reviews that go beyond surface-level coverage. Integrates into VS Code and JetBrains. The PR-Agent feature posts automated review comments, identifies bugs, and suggests improvements directly in your GitHub or GitLab workflow.",
    category: "coding",
    tags: ["test generation", "code review", "unit testing", "CI/CD"],
    url: "https://qodo.ai",
    pricing: "freemium",
    featured: false,
    logo: "✅",
    domain: "qodo.ai",
    pros: [
      "Generates meaningful tests that catch real edge cases",
      "PR-Agent posts automated code review comments on GitHub",
      "Understands code intent, not just syntax",
    ],
    cons: [
      "Team and enterprise features require a paid plan",
      "Test quality varies by code complexity",
    ],
    useCases: [
      "Generate a full test suite for an untested legacy module",
      "Get automated PR reviews before a code merge",
      "Find edge cases you missed in your own test coverage",
    ],
  },

  // ── IMAGE ────────────────────────────────────────────────────────────────
    {
    slug: "midjourney",
    name: "Midjourney",
    tagline: "Stunning AI image generation via Discord",
    description: "Midjourney produces some of the most visually impressive AI-generated images available. It operates through Discord with a simple /imagine command and a web interface for browsing and remixing. Its latest models (the V8 line, released in 2026) bring sharper photorealism, improved text rendering, a fast Draft Mode, and AI video generation.",
    category: "image",
    tags: ["image generation","art","discord","photorealism"],
    url: "https://midjourney.com",
    affiliateUrl: "https://midjourney.com",
    pricing: "paid",
    featured: true,
    logo: "🎨",
    domain: "midjourney.com",
    pros: ["Industry-leading image quality and artistic range","Massive style vocabulary from fine art to photorealism","Active community with millions of example prompts"],
    cons: ["No free tier — paid subscription required from $10/month","Discord-based workflow feels unintuitive to newcomers"],
    useCases: ["Create concept art for a game, film, or book","Generate hero images for a website or marketing campaign","Produce a series of consistent brand illustrations"],
    startingPrice: "$10/mo",
    priceCurrency: "USD",
    lastReviewed: "2026-06-10",
  },
  {
    slug: "dalle3",
    name: "DALL·E 3",
    tagline: "OpenAI's flagship image generation model",
    description: "DALL·E 3 is integrated directly into ChatGPT, making it the easiest AI image generator to access. It excels at following complex, detailed prompts accurately — better than most competitors — and supports inpainting, editing, and variation generation. Available in ChatGPT Plus, Pro, and the OpenAI API.",
    category: "image",
    tags: ["image generation", "openai", "chatgpt", "inpainting"],
    url: "https://openai.com/dall-e-3",
    affiliateUrl: "https://openai.com/dall-e-3",
    pricing: "freemium",
    featured: false,
    logo: "🖼️",
    domain: "openai.com",
    pros: [
      "Exceptional prompt adherence — generates exactly what you describe",
      "Accessible via ChatGPT with no extra tools",
      "Good at text within images",
    ],
    cons: [
      "More conservative content filters than Midjourney or SD",
      "Limited resolution and aspect ratio options vs. dedicated tools",
    ],
    useCases: [
      "Generate a specific scene described in a detailed prompt",
      "Create illustrations for a blog post or presentation",
      "Produce product mockup images from written descriptions",
    ],
  },
  {
    slug: "stable-diffusion",
    name: "Stable Diffusion",
    tagline: "Open-source image generation you can run locally",
    description: "Stable Diffusion is a free, open-source model you can run on your own hardware with complete privacy. Highly customizable with thousands of community fine-tunes, LoRAs, and extensions via ComfyUI and Automatic1111. No usage limits, no subscriptions, no content filters — full creative freedom.",
    category: "image",
    tags: ["image generation", "open-source", "local", "free"],
    url: "https://stability.ai",
    pricing: "free",
    featured: false,
    logo: "🌌",
    domain: "stability.ai",
    pros: [
      "Completely free — run unlimited generations locally",
      "Full creative freedom — no content restrictions",
      "Thousands of community-trained models for every style",
    ],
    cons: [
      "Requires a capable GPU and technical setup",
      "Steep learning curve for ComfyUI or Automatic1111",
    ],
    useCases: [
      "Generate private images without uploading data to a cloud service",
      "Fine-tune a model on your own art style for consistent output",
      "Run batch generations at scale for a creative project",
    ],
  },
  {
    slug: "adobe-firefly",
    name: "Adobe Firefly",
    tagline: "Commercially safe AI image generation from Adobe",
    description: "Adobe Firefly generates images, vectors, and textures that are commercially safe to use — trained only on licensed Adobe Stock content and public domain works. Deeply integrated into Photoshop (Generative Fill), Illustrator, and Express. Ideal for professionals who need legally clean AI-generated assets.",
    category: "image",
    tags: ["image generation", "adobe", "commercial safe", "photoshop"],
    url: "https://firefly.adobe.com",
    affiliateUrl: "https://firefly.adobe.com",
    pricing: "freemium",
    featured: false,
    logo: "🦋",
    domain: "adobe.com",
    pros: [
      "Commercially safe — indemnified for business use",
      "Generative Fill in Photoshop is incredibly powerful",
      "Integrates with the full Adobe Creative Cloud suite",
    ],
    cons: [
      "Requires an Adobe subscription for the best features",
      "Less stylistically diverse than Midjourney",
    ],
    useCases: [
      "Remove and replace backgrounds in product photos with Generative Fill",
      "Generate stock-quality images safe for client work",
      "Create vector illustrations inside Illustrator",
    ],
  },
  {
    slug: "ideogram",
    name: "Ideogram",
    tagline: "The AI image generator that actually gets text right",
    description: "Ideogram leads the market in typography accuracy, delivering readable, stylistically consistent text within generated images. Ideal for posters, branding mockups, thumbnails, and marketing creatives where legible text inside the image is essential. Also excels at logo concepts and graphic design mockups.",
    category: "image",
    tags: ["text-in-image", "typography", "image generation", "branding"],
    url: "https://ideogram.ai",
    affiliateUrl: "https://ideogram.ai",
    pricing: "freemium",
    featured: true,
    logo: "🔤",
    domain: "ideogram.ai",
    pros: [
      "Best-in-class text rendering within generated images",
      "Great for posters, thumbnails, and branded content",
      "Free tier is very generous",
    ],
    cons: [
      "Photorealism lags behind Midjourney for complex scenes",
      "Limited fine-grained style controls vs. Stable Diffusion",
    ],
    useCases: [
      "Design a YouTube thumbnail with legible title text baked in",
      "Generate a logo concept with your brand name included",
      "Create event posters with styled text and matching visuals",
    ],
  },
  {
    slug: "leonardo-ai",
    name: "Leonardo.ai",
    tagline: "Full AI creative suite with model fine-tuning and real-time canvas",
    description: "Leonardo.ai functions as a complete image creation platform offering real-time generation on a sketch canvas, image-to-image guidance, model fine-tuning, and community-trained models across art styles. Its Motion feature adds video animation to still images, and the Phoenix model delivers industry-leading photorealism.",
    category: "image",
    tags: ["image generation", "model fine-tuning", "real-time canvas", "art styles"],
    url: "https://leonardo.ai",
    pricing: "freemium",
    featured: false,
    logo: "🎨",
    domain: "leonardo.ai",
    pros: [
      "Custom model training lets you lock in a consistent style",
      "Real-time canvas shows live generations as you sketch",
      "Generous free tier with 150 daily tokens",
    ],
    cons: [
      "Interface is complex for beginners",
      "Fine-tuning requires technical understanding of prompting",
    ],
    useCases: [
      "Fine-tune a model on your character for consistent game asset art",
      "Use the canvas to sketch a composition and generate from it",
      "Animate a still image with the Motion video feature",
    ],
  },
  {
    slug: "krea-ai",
    name: "Krea AI",
    tagline: "Real-time AI image generation that updates live as you prompt",
    description: "Krea differentiates itself with interactive, real-time generation — images form and update as you type or sketch, giving a live design experience rather than batch generation. Also supports video generation, AI upscaling, and an enhance feature that adds detail to low-quality images.",
    category: "image",
    tags: ["real-time generation", "interactive AI", "image upscaling", "AI sketching"],
    url: "https://krea.ai",
    pricing: "freemium",
    featured: false,
    logo: "⚡",
    domain: "krea.ai",
    pros: [
      "Real-time generation — see results as you type",
      "Sketch-to-image canvas is intuitive and fast",
      "Excellent upscaling for enhancing existing images",
    ],
    cons: [
      "Paid plan needed for high-resolution and video features",
      "Real-time mode can be GPU-intensive",
    ],
    useCases: [
      "Brainstorm visual directions by exploring prompts live",
      "Upscale and enhance old or low-resolution images",
      "Sketch a rough layout and refine it with AI generation",
    ],
  },
  {
    slug: "recraft",
    name: "Recraft V3",
    tagline: "Professional-grade vector and raster AI image generation",
    description: "Recraft V3 is purpose-built for professional designers, offering high-quality vector output, brand style consistency, and fine-grained control over colors, typography, and composition. Its Style feature lets you define a visual brand identity that persists across all generated images, making it ideal for teams.",
    category: "image",
    tags: ["vector art", "brand design", "illustration", "icon generation"],
    url: "https://recraft.ai",
    pricing: "freemium",
    featured: false,
    logo: "🖋️",
    domain: "recraft.ai",
    pros: [
      "True vector output — scalable to any size without quality loss",
      "Brand style lock-in maintains visual consistency across images",
      "Strong for icons, UI illustrations, and brand assets",
    ],
    cons: [
      "Less suited for photorealism or fine art styles",
      "Premium features require a paid plan",
    ],
    useCases: [
      "Generate a suite of icons in a consistent brand style",
      "Create scalable vector illustrations for a product website",
      "Produce brand-consistent social media graphics at scale",
    ],
  },
  {
    slug: "flux",
    name: "FLUX.1",
    tagline: "State-of-the-art open image model by Black Forest Labs",
    description: "FLUX.1 by Black Forest Labs (founded by Stable Diffusion's original creators) delivers photorealistic quality that competes with Midjourney v6. Available in three variants: FLUX.1 [pro] for best quality, [dev] for research, and [schnell] for fast local generation. Available on Replicate, Fal.ai, and via API.",
    category: "image",
    tags: ["photorealism", "open model", "image generation", "API"],
    url: "https://blackforestlabs.ai",
    pricing: "freemium",
    featured: false,
    logo: "⚡",
    domain: "blackforestlabs.ai",
    pros: [
      "Top-tier photorealism rivaling Midjourney v6",
      "Developer-friendly API access via Replicate and Fal",
      "[schnell] model runs fast locally on consumer hardware",
    ],
    cons: [
      "No polished consumer app — best for developers",
      "Pro model costs per-generation via API",
    ],
    useCases: [
      "Integrate photorealistic image generation into your own app",
      "Generate product mockup photos at scale via API",
      "Run [schnell] locally for fast, free image generation",
    ],
  },

  // ── VIDEO-AUDIO ──────────────────────────────────────────────────────────
  {
    slug: "runway",
    name: "Runway",
    tagline: "AI video generation and editing for creators",
    description: "Runway offers text-to-video, video-to-video, image-to-video, background removal, motion tracking, and more. Gen-3 Alpha delivers cinematic video clips with realistic motion. Used by professional filmmakers on projects including Everything Everywhere All at Once. The free tier offers 125 credits to get started.",
    category: "video-audio",
    tags: ["video", "text-to-video", "editing", "filmmaking"],
    url: "https://runwayml.com",
    affiliateUrl: "https://runwayml.com",
    pricing: "freemium",
    featured: true,
    logo: "🎬",
    domain: "runwayml.com",
    pros: [
      "Gen-3 produces cinematic, smooth video clips",
      "Comprehensive editing tools beyond just generation",
      "Used by professional filmmakers in production",
    ],
    cons: [
      "Free tier is limited to short clips and low resolution",
      "Advanced video requires a paid plan ($12–$76/month)",
    ],
    useCases: [
      "Generate a cinematic B-roll clip from a text description",
      "Remove backgrounds from video footage without a green screen",
      "Animate a still image into a subtle motion video",
    ],
  },
  {
    slug: "elevenlabs",
    name: "ElevenLabs",
    tagline: "Hyper-realistic AI voice cloning and text-to-speech",
    description: "ElevenLabs generates natural-sounding speech from text and can clone any voice in minutes from a short audio sample. Supports 29 languages with near-native fluency. Used widely for podcasts, audiobooks, video narration, and accessibility tools. The API enables developers to add voice to any application.",
    category: "video-audio",
    tags: ["text-to-speech", "voice cloning", "audio", "podcast"],
    url: "https://elevenlabs.io",
    affiliateUrl: "https://try.elevenlabs.io/wc05uwt3758d",
    pricing: "freemium",
    featured: true,
    logo: "🎙️",
    domain: "elevenlabs.io",
    pros: [
      "Most realistic AI voices available — near-indistinguishable from human",
      "Voice cloning from just a few seconds of audio",
      "29 language support with natural accents",
    ],
    cons: [
      "Free tier limited to 10,000 characters/month",
      "Voice cloning raises ethical considerations for misuse",
    ],
    useCases: [
      "Add professional narration to a YouTube video without recording",
      "Convert a blog post into a podcast episode automatically",
      "Create a consistent brand voice for your app or assistant",
    ],
  },
  {
    slug: "suno",
    name: "Suno",
    tagline: "Generate full songs with AI in seconds",
    description: "Suno generates complete, radio-quality songs from text prompts — vocals, lyrics, melody, and production all included. Version 4 delivers studio-quality audio across virtually any genre from hip-hop and country to classical and metal. The free tier includes 50 daily credits for personal non-commercial use.",
    category: "video-audio",
    tags: ["music", "audio", "AI music generation", "songs"],
    url: "https://suno.com",
    pricing: "freemium",
    featured: false,
    logo: "🎵",
    domain: "suno.com",
    pros: [
      "Full songs with vocals and production from a text prompt",
      "Impressive quality across dozens of musical genres",
      "No music knowledge required",
    ],
    cons: [
      "Commercial use requires a paid plan",
      "Limited control over specific musical elements",
    ],
    useCases: [
      "Generate background music for a video or podcast",
      "Create a jingle or theme song for a brand",
      "Produce demo tracks to test song ideas quickly",
    ],
  },
  {
    slug: "heygen",
    name: "HeyGen",
    tagline: "Create AI avatar videos with voiceovers in 175+ languages",
    description: "HeyGen lets you produce professional talking-head videos using AI avatars, cloned voices, and automated translations without cameras or studios. Used for corporate training, marketing, and multilingual content. The Video Translation feature dubs existing videos into any language with accurate lip-sync, preserving the speaker's voice.",
    category: "video-audio",
    tags: ["AI avatars", "video translation", "voice cloning", "corporate video"],
    url: "https://heygen.com",
    affiliateUrl: "https://heygen.com",
    pricing: "freemium",
    featured: true,
    logo: "🎭",
    domain: "heygen.com",
    pros: [
      "Lip-synced video translation into 175+ languages",
      "Clone your own voice and appearance for avatar videos",
      "No camera or studio required for professional videos",
    ],
    cons: [
      "Free tier limited to 1 video/month",
      "Avatar quality can feel uncanny at times",
    ],
    useCases: [
      "Translate a training video into 10 languages with one click",
      "Create a spokesperson video without hiring on-camera talent",
      "Produce personalized video messages at scale",
    ],
  },
  {
    slug: "synthesia",
    name: "Synthesia",
    tagline: "Enterprise AI video platform rated #1 for business avatar videos",
    description: "Synthesia generates professional videos from text scripts using realistic AI avatars in 140+ languages, with no filming required. Used by 55,000+ companies including Google, Nike, and Reuters. Supports custom AI avatars of real employees, a library of 230+ pre-built avatars, and a built-in slide editor.",
    category: "video-audio",
    tags: ["AI avatars", "enterprise video", "training videos", "multilingual"],
    url: "https://synthesia.io",
    pricing: "freemium",
    featured: false,
    logo: "🤖",
    domain: "synthesia.io",
    pros: [
      "230+ diverse AI avatars included out of the box",
      "Enterprise-grade security and compliance certifications",
      "Slide editor makes it easy to build structured videos",
    ],
    cons: [
      "Higher price than HeyGen for equivalent features",
      "Custom avatar creation requires an enterprise contract",
    ],
    useCases: [
      "Create employee onboarding videos that update instantly",
      "Produce compliance training in multiple languages at once",
      "Build a product demo video from a script in 30 minutes",
    ],
  },
  {
    slug: "descript",
    name: "Descript",
    tagline: "Edit audio and video by editing text",
    description: "Descript lets you record, transcribe, and edit audio and video the same way you edit a document — delete words in the transcript and the corresponding audio/video is removed. AI features include Overdub (voice cloning), Studio Sound (noise removal), and Eye Contact (corrects gaze to camera).",
    category: "video-audio",
    tags: ["podcast editing", "video editing", "transcription", "voice cloning"],
    url: "https://descript.com",
    affiliateUrl: "https://descript.com",
    pricing: "freemium",
    featured: false,
    logo: "🎙️",
    domain: "descript.com",
    pros: [
      "Text-based editing makes video/audio editing intuitive",
      "Studio Sound removes background noise automatically",
      "Overdub fills in spoken corrections without re-recording",
    ],
    cons: [
      "Transcription is not always 100% accurate",
      "Video export is slower than dedicated video editors",
    ],
    useCases: [
      "Edit a podcast by deleting filler words in the transcript",
      "Record a screen walkthrough and clean it up without re-recording",
      "Remove background noise from a noisy interview recording",
    ],
  },
    {
    slug: "sora",
    name: "Sora",
    tagline: "OpenAI's text-to-video model for cinematic AI clips",
    description: "Sora was OpenAI's text-to-video model that generated cinematically coherent clips from text prompts, with a strong grasp of scene continuity and physics. OpenAI discontinued the Sora web and app experiences on April 26, 2026, citing compute costs and a shift toward core products, with the API slated to shut down on September 24, 2026.",
    category: "video-audio",
    tags: ["text-to-video","cinematic AI","OpenAI","video generation"],
    url: "https://sora.com",
    pricing: "paid",
    featured: false,
    logo: "🌅",
    domain: "sora.com",
    pros: ["Cinematic coherence and realistic physics in generated video","Accessible via ChatGPT Plus — no extra subscription","Remix and blend existing video clips with AI"],
    cons: ["Requires ChatGPT Plus ($20/month) or Pro ($200/month)","Generation times can be several minutes per clip"],
    useCases: ["Create a short film concept clip from a visual description","Generate B-roll footage for a documentary or ad","Animate a product idea before building a physical prototype"],
    status: "shutdown",
    lastReviewed: "2026-06-10",
  },
  {
    slug: "kling-ai",
    name: "Kling AI",
    tagline: "High-quality AI video generator with up to 2-minute clips",
    description: "Kling AI generates high-resolution video clips up to 2 minutes long from text or image prompts, with simultaneous audio-visual generation. Known for strong motion quality, physics simulation, and face-preserving image-to-video. Developed by Kuaishou, it's one of the strongest competitors to Sora and Runway.",
    category: "video-audio",
    tags: ["text-to-video", "video generation", "AI motion", "image-to-video"],
    url: "https://klingai.com",
    pricing: "freemium",
    featured: false,
    logo: "🎥",
    domain: "klingai.com",
    pros: [
      "Up to 2-minute video clips — longer than most competitors",
      "Strong physics simulation for realistic motion",
      "Free tier available with daily generation credits",
    ],
    cons: [
      "Interface is less polished than Runway or Sora",
      "Higher-quality modes consume credits quickly",
    ],
    useCases: [
      "Generate longer narrative video clips with consistent motion",
      "Animate a product photo into a professional demo video",
      "Create nature or scene footage for a documentary",
    ],
  },
  {
    slug: "opus-clip",
    name: "Opus Clip",
    tagline: "Turn long videos into viral short clips with AI",
    description: "Opus Clip analyzes long-form video content and automatically identifies the most engaging moments, then reformats them into short-form clips optimized for TikTok, Reels, and Shorts. Features include AI captions, speaker tracking, virality scoring, and automatic B-roll insertion.",
    category: "video-audio",
    tags: ["short-form video", "content repurposing", "TikTok", "Reels"],
    url: "https://opus.pro",
    affiliateUrl: "https://opus.pro",
    pricing: "freemium",
    featured: false,
    logo: "✂️",
    domain: "opus.pro",
    pros: [
      "Automatically finds the most engaging moments in a long video",
      "Virality score helps prioritize which clips to post",
      "One-click reformat for 9:16 vertical video",
    ],
    cons: [
      "Free tier is limited to a few clips per month",
      "AI clip selection isn't always accurate for complex content",
    ],
    useCases: [
      "Turn a 1-hour podcast into 10 shareable short clips",
      "Repurpose a webinar into social media content automatically",
      "Create a week of TikTok content from one YouTube video",
    ],
  },

  // ── PRODUCTIVITY ─────────────────────────────────────────────────────────
  {
    slug: "notion-ai",
    name: "Notion AI",
    tagline: "AI writing and summarization inside Notion",
    description: "Notion AI brings writing assistance, summarization, translation, and action-item extraction directly into your Notion workspace. Ask AI to summarize a page, draft from a template, translate into another language, or fill a database from natural language. Available as an add-on for $8/member/month.",
    category: "productivity",
    tags: ["notes", "writing", "workspace", "summarization"],
    url: "https://notion.so/product/ai",
    affiliateUrl: "https://notion.so/product/ai",
    pricing: "paid",
    featured: false,
    logo: "📝",
    domain: "notion.so",
    pros: [
      "Seamlessly integrated — AI lives inside your existing workspace",
      "Summarize and extract action items from meeting notes",
      "No context-switching to a separate AI tool",
    ],
    cons: [
      "Paid add-on on top of an already-paid Notion subscription",
      "Limited to Notion users — no standalone app",
    ],
    useCases: [
      "Summarize a long meeting note into a 5-bullet action list",
      "Draft a PRD or project brief from a rough outline",
      "Auto-fill a project database from unstructured notes",
    ],
  },
  {
    slug: "zapier",
    name: "Zapier AI",
    tagline: "Automate workflows with natural language",
    description: "Zapier's AI features let you build automated workflows (Zaps) between 7,000+ apps using plain English descriptions. The AI Zap builder converts your description into a complete automation, and Zapier Central lets you create AI agents that trigger actions across apps based on conditions you define.",
    category: "productivity",
    tags: ["automation", "workflow", "no-code", "integrations"],
    url: "https://zapier.com",
    affiliateUrl: "https://zapier.com",
    pricing: "freemium",
    featured: false,
    logo: "⚙️",
    domain: "zapier.com",
    pros: [
      "Connects 7,000+ apps — the largest integration library",
      "Natural language Zap builder lowers the barrier to automation",
      "Reliable and battle-tested by millions of businesses",
    ],
    cons: [
      "Complex multi-step automations require a paid plan",
      "More expensive than Make for high-volume workflows",
    ],
    useCases: [
      "Automatically add new form submissions to a CRM",
      "Post Slack messages when a new row is added to a spreadsheet",
      "Route inbound emails into tasks in your project management tool",
    ],
  },
  {
    slug: "otter-ai",
    name: "Otter.ai",
    tagline: "AI meeting notes and transcription",
    description: "Otter.ai automatically joins Zoom, Google Meet, and Teams calls to transcribe in real time, identify speakers, generate AI summaries, and extract action items. OtterPilot can answer questions in-meeting based on the transcript so far, and the shared notes feature makes it easy to collaborate on meeting follow-ups.",
    category: "productivity",
    tags: ["transcription", "meetings", "notes", "zoom"],
    url: "https://otter.ai",
    affiliateUrl: "https://otter.ai",
    pricing: "freemium",
    featured: false,
    logo: "🦦",
    domain: "otter.ai",
    pros: [
      "Real-time transcription with speaker identification",
      "Auto-joins meetings — no manual recording needed",
      "Free tier includes 300 monthly transcription minutes",
    ],
    cons: [
      "Transcription accuracy drops with heavy accents or crosstalk",
      "Some meeting platforms block auto-join bots by policy",
    ],
    useCases: [
      "Never take manual notes in a meeting again",
      "Share a searchable meeting transcript with absent teammates",
      "Extract action items and decisions from an hour-long call",
    ],
  },
  {
    slug: "fireflies-ai",
    name: "Fireflies.ai",
    tagline: "AI meeting notetaker that records and summarizes every call",
    description: "Fireflies.ai joins Zoom, Meet, and Teams calls to automatically record, transcribe, and produce AI summaries, action items, and searchable meeting archives. Used by 20M+ users. Its search feature lets you find any moment across all past meetings, and the AskFred chatbot answers questions about any recorded call.",
    category: "productivity",
    tags: ["meeting notes", "transcription", "AI summaries", "action items"],
    url: "https://fireflies.ai",
    affiliateUrl: "https://fireflies.ai",
    pricing: "freemium",
    featured: false,
    logo: "🔥",
    domain: "fireflies.ai",
    pros: [
      "Searchable archive of all past meetings",
      "AskFred chatbot answers questions about any recorded call",
      "Integrates with Salesforce, HubSpot, Slack, and more",
    ],
    cons: [
      "Free tier limits storage and transcript access",
      "Some attendees find auto-join bots intrusive",
    ],
    useCases: [
      "Search across 6 months of sales calls for a specific objection",
      "Automatically log meeting notes to your CRM after each call",
      "Onboard a new team member by letting them review past meetings",
    ],
  },
  {
    slug: "make",
    name: "Make",
    tagline: "Visual automation platform connecting 2,000+ apps with AI",
    description: "Make (formerly Integromat) provides a drag-and-drop canvas for building complex, multi-step automations across thousands of apps, now with AI orchestration features. More powerful than Zapier for complex branching logic, with support for data transformation, error handling, and custom API calls.",
    category: "productivity",
    tags: ["workflow automation", "no-code", "app integration", "AI orchestration"],
    url: "https://make.com",
    affiliateUrl: "https://make.com",
    pricing: "freemium",
    featured: false,
    logo: "⚙️",
    domain: "make.com",
    pros: [
      "More affordable than Zapier for high-volume automations",
      "Visual canvas makes complex logic easy to map",
      "Supports custom API requests and data transformation",
    ],
    cons: [
      "Steeper learning curve than Zapier for beginners",
      "Smaller app library than Zapier (2,000 vs 7,000+)",
    ],
    useCases: [
      "Build a lead enrichment pipeline with multiple API calls",
      "Automate a complex multi-step content publishing workflow",
      "Connect your internal tools via custom API integrations",
    ],
  },
  {
    slug: "notebooklm",
    name: "NotebookLM",
    tagline: "Google's AI research assistant that reasons across your documents",
    description: "NotebookLM lets you upload PDFs, Google Docs, YouTube videos, and web pages, then chat with an AI that cites specifically from your sources. Its Audio Overview feature generates a two-host podcast-style discussion of your documents — a unique and powerful way to absorb complex material.",
    category: "productivity",
    tags: ["document analysis", "AI notes", "source-grounded AI", "research assistant"],
    url: "https://notebooklm.google.com",
    pricing: "freemium",
    featured: true,
    logo: "📓",
    domain: "google.com",
    pros: [
      "All answers cite exact sources from your uploaded documents",
      "Audio Overview turns documents into a podcast to listen to",
      "Completely free for personal use",
    ],
    cons: [
      "Limited to uploaded sources — cannot browse the web",
      "Best for research synthesis, not general-purpose chat",
    ],
    useCases: [
      "Upload a 100-page report and ask granular questions about it",
      "Turn a textbook chapter into a podcast for commute listening",
      "Synthesize 10 research papers into a unified summary",
    ],
  },
    {
    slug: "reclaim-ai",
    name: "Reclaim AI",
    tagline: "AI calendar that protects focus time and schedules tasks",
    description: "Acquired by Dropbox, Reclaim AI combines smart scheduling, meeting links, and task syncing from Asana, Jira, Linear, and Todoist into an AI calendar layer. It automatically carves out focus time, reschedules conflicts, and optimizes your week. Users report saving an average of 7.6 hours per week.",
    category: "productivity",
    tags: ["AI calendar","time blocking","task scheduling","focus time"],
    url: "https://reclaim.ai",
    affiliateUrl: "https://reclaim.ai",
    pricing: "freemium",
    featured: false,
    logo: "📅",
    domain: "reclaim.ai",
    pros: ["Automatically blocks focus time before meetings fill your calendar","Syncs tasks from Asana, Jira, Linear, and Todoist","Smart meeting links find times that protect your flow"],
    cons: ["Requires handing significant calendar control to the AI","Team features require a paid plan"],
    useCases: ["Automatically schedule deep work blocks around your meetings","Sync your task list into your calendar as auto-scheduled events","Protect Friday afternoons for heads-down focus time"],
    status: "acquired",
    lastReviewed: "2026-06-10",
  },
  {
    slug: "taskade",
    name: "Taskade",
    tagline: "AI-powered project management and team collaboration",
    description: "Taskade combines task management, outlines, mind maps, and real-time collaboration with a built-in AI agent that can plan projects, generate tasks, summarize discussions, and execute research workflows. Each project workspace has its own AI that learns from your team's context.",
    category: "productivity",
    tags: ["project management", "AI agents", "team collaboration", "mind maps"],
    url: "https://taskade.com",
    affiliateUrl: "https://taskade.com",
    pricing: "freemium",
    featured: false,
    logo: "✅",
    domain: "taskade.com",
    pros: [
      "AI agent built directly into projects — no separate tool",
      "Multiple views: list, board, calendar, mind map, outline",
      "Real-time collaboration with AI and teammates in one place",
    ],
    cons: [
      "Less mature than established PM tools like Asana or Linear",
      "AI features can feel gimmicky for simple task tracking",
    ],
    useCases: [
      "Have AI generate a full project plan from a goal statement",
      "Use an AI agent to research and summarize a topic for the team",
      "Manage a content calendar with AI-suggested deadlines",
    ],
  },

  // ── RESEARCH ─────────────────────────────────────────────────────────────
  {
    slug: "perplexity",
    name: "Perplexity AI",
    tagline: "AI-powered search with cited sources",
    description: "Perplexity is an AI answer engine that searches the web in real time and provides cited, up-to-date answers. The Pro tier adds Deep Research — a multi-step research agent that reads dozens of sources and produces a comprehensive research report. Ideal for replacing both Google search and long reading sessions.",
    category: "research",
    tags: ["search", "research", "citations", "web"],
    url: "https://perplexity.ai",
    affiliateUrl: "https://perplexity.ai",
    pricing: "freemium",
    featured: true,
    logo: "🔍",
    domain: "perplexity.ai",
    pros: [
      "Real-time web search with inline source citations",
      "Deep Research produces comprehensive multi-source reports",
      "Faster and more direct than Google for factual questions",
    ],
    cons: [
      "Deep Research requires a Pro subscription ($20/month)",
      "Can still hallucinate when sources are ambiguous",
    ],
    useCases: [
      "Research a company or competitor in 2 minutes",
      "Get a cited overview of a technical topic you're unfamiliar with",
      "Use Deep Research to generate a comprehensive market analysis",
    ],
  },
  {
    slug: "elicit",
    name: "Elicit",
    tagline: "AI research assistant for academic papers",
    description: "Elicit searches and summarizes academic papers, extracts data points from studies into a structured table, and helps researchers synthesize literature quickly. Its automated review feature can process hundreds of papers and build a structured literature table from them — a task that previously took weeks.",
    category: "research",
    tags: ["research", "academic", "papers", "summarization"],
    url: "https://elicit.com",
    pricing: "freemium",
    featured: false,
    logo: "📚",
    domain: "elicit.com",
    pros: [
      "Extracts key data from papers into structured comparison tables",
      "Automated lit review processes hundreds of papers at once",
      "Designed specifically for academic and scientific research",
    ],
    cons: [
      "Free tier limits the number of papers you can analyze",
      "Primarily useful for scientific and academic use cases",
    ],
    useCases: [
      "Build a structured literature review table for a meta-analysis",
      "Find all papers on a specific topic with key findings extracted",
      "Verify claims in a paper by finding supporting or contradicting studies",
    ],
  },
  {
    slug: "consensus",
    name: "Consensus",
    tagline: "AI search engine that synthesizes evidence from scientific papers",
    description: "Consensus searches 200M+ scientific papers and uses AI to synthesize evidence, identify consensus opinions, and surface supporting or contradicting findings with citations. The Consensus Meter shows at a glance whether the scientific literature agrees or disagrees on a question.",
    category: "research",
    tags: ["scientific search", "evidence synthesis", "academic research", "citations"],
    url: "https://consensus.app",
    pricing: "freemium",
    featured: false,
    logo: "🔍",
    domain: "consensus.app",
    pros: [
      "Consensus Meter shows the scientific consensus at a glance",
      "Searches 200M+ papers across all scientific disciplines",
      "Answers questions in evidence-based, cited summaries",
    ],
    cons: [
      "Limited to published academic research — not useful for industry topics",
      "Premium plan required for full synthesis features",
    ],
    useCases: [
      "Quickly assess whether a health claim has scientific backing",
      "Find the current consensus on a contested scientific topic",
      "Research evidence for a claim in a grant proposal or thesis",
    ],
  },
  {
    slug: "semantic-scholar",
    name: "Semantic Scholar",
    tagline: "Free AI-powered academic search with citation graphs",
    description: "Built by the Allen Institute for AI, Semantic Scholar indexes 200M+ papers and uses NLP to generate AI-powered TLDRs, identify influential citations, and surface related research. Completely free. The citation graph visualization shows how ideas have flowed and evolved across decades of literature.",
    category: "research",
    tags: ["academic search", "paper discovery", "citation graphs", "open access"],
    url: "https://semanticscholar.org",
    pricing: "free",
    featured: false,
    logo: "🎓",
    domain: "semanticscholar.org",
    pros: [
      "Completely free — no paywall for any feature",
      "AI-generated TLDRs for quick paper triage",
      "Citation graph shows the intellectual history of a topic",
    ],
    cons: [
      "Less user-friendly interface than Elicit or Consensus",
      "Coverage varies by discipline — stronger in CS and medicine",
    ],
    useCases: [
      "Find the most-cited foundational papers on a research topic",
      "Quickly scan dozens of papers with AI TLDRs before reading",
      "Trace how a key idea has been cited and built on over time",
    ],
  },
  {
    slug: "research-rabbit",
    name: "Research Rabbit",
    tagline: "Visual paper discovery tool mapping research connections",
    description: "Research Rabbit creates visual citation networks and author maps so researchers can discover related papers, trace ideas through time, and find key researchers in a field. It's often called 'Spotify for research' — the more papers you save, the better it gets at recommending new ones. Completely free.",
    category: "research",
    tags: ["literature mapping", "paper discovery", "citation network", "visual research"],
    url: "https://researchrabbit.ai",
    pricing: "freemium",
    featured: false,
    logo: "🐇",
    domain: "researchrabbit.ai",
    pros: [
      "Visual citation maps make connections between papers intuitive",
      "Free to use — no subscription required",
      "Personalized recommendations improve as you save papers",
    ],
    cons: [
      "Best used alongside another tool for deeper paper analysis",
      "Limited to paper discovery — no summarization features",
    ],
    useCases: [
      "Map the citation landscape of a new research topic",
      "Find the key researchers and labs working in your field",
      "Discover highly-cited papers you missed in a lit search",
    ],
  },
  {
    slug: "scite",
    name: "Scite",
    tagline: "See how a paper's claims have been supported or challenged",
    description: "Scite's Smart Citations classify how 1.6B+ references relate — whether a later paper supports, contrasts, or simply mentions a prior claim. This lets researchers evaluate evidence quality, spot contested findings, and assess the actual scientific reputation of a paper beyond raw citation count.",
    category: "research",
    tags: ["citation analysis", "smart citations", "literature review", "evidence quality"],
    url: "https://scite.ai",
    pricing: "freemium",
    featured: false,
    logo: "📚",
    domain: "scite.ai",
    pros: [
      "Shows whether a paper's claims are supported or disputed",
      "Goes beyond citation count to assess evidence quality",
      "1.6B+ classified references across all disciplines",
    ],
    cons: [
      "Full access requires a paid subscription ($20/month)",
      "Most useful for active researchers, less so for casual research",
    ],
    useCases: [
      "Check whether a highly-cited study has been contradicted",
      "Evaluate the reliability of evidence before citing it",
      "Find the papers that most strongly support your hypothesis",
    ],
  },
  {
    slug: "scispace",
    name: "SciSpace",
    tagline: "Chat with any research paper using AI",
    description: "SciSpace lets you upload or search any research paper and have a conversation with it — ask about methodology, limitations, key findings, or how it relates to another paper. The Copilot browser extension adds AI explanations to any paper you're reading online, with definitions for math, tables, and figures.",
    category: "research",
    tags: ["paper chat", "academic AI", "literature review", "research assistant"],
    url: "https://typeset.io",
    pricing: "freemium",
    featured: false,
    logo: "🔬",
    domain: "typeset.io",
    pros: [
      "Explains complex figures, tables, and equations in plain language",
      "Browser extension works on any paper on any platform",
      "Huge database of papers — no need to upload most",
    ],
    cons: [
      "Free tier has daily usage limits",
      "Can oversimplify nuanced scientific content",
    ],
    useCases: [
      "Ask an unfamiliar paper to explain its methodology in plain English",
      "Compare two papers on the same topic side by side",
      "Quickly understand the key findings of a dense technical paper",
    ],
  },

  // ── MARKETING ────────────────────────────────────────────────────────────
  {
    slug: "copy-ai",
    name: "Copy.ai",
    tagline: "AI copywriter for marketing teams",
    description: "Copy.ai generates marketing copy, ad headlines, product descriptions, social posts, and email sequences. Its Go-To-Market platform now includes automated workflows that run entire content pipelines — from research and brief creation to first draft and approval — removing manual steps from marketing operations.",
    category: "marketing",
    tags: ["copywriting", "marketing", "ads", "email"],
    url: "https://copy.ai",
    affiliateUrl: "https://copy.ai",
    pricing: "freemium",
    featured: false,
    logo: "✨",
    domain: "copy.ai",
    pros: [
      "90+ templates for every marketing copywriting use case",
      "GTM workflows automate multi-step content operations",
      "Free tier includes 2,000 words/month",
    ],
    cons: [
      "Output can feel generic without brand voice customization",
      "Workflow features require a paid team plan",
    ],
    useCases: [
      "Generate 10 Facebook ad variations for A/B testing",
      "Write a full email nurture sequence from a product brief",
      "Create product page copy in multiple languages simultaneously",
    ],
  },
  {
    slug: "surfer-seo",
    name: "Surfer SEO",
    tagline: "AI-driven SEO content optimization",
    description: "Surfer SEO analyzes top-ranking pages for any keyword and generates a data-driven content brief specifying the ideal word count, headings, entities, and semantic terms to include. Its AI Writer produces SEO-optimized articles directly from these briefs. Trusted by 150,000+ marketers and agencies.",
    category: "marketing",
    tags: ["seo", "content", "writing", "optimization"],
    url: "https://surferseo.com",
    affiliateUrl: "https://surferseo.com",
    pricing: "paid",
    featured: false,
    logo: "🏄",
    domain: "surferseo.com",
    pros: [
      "Data-driven content briefs backed by SERP analysis",
      "Real-time content score while you write",
      "Integrates with Google Docs and WordPress",
    ],
    cons: [
      "Expensive — plans start at $89/month",
      "Focuses on SEO optimization, not overall content strategy",
    ],
    useCases: [
      "Write a blog post optimized to rank on page 1 for a target keyword",
      "Audit existing content and get a prioritized improvement plan",
      "Brief a freelance writer with AI-generated SEO requirements",
    ],
  },
  {
    slug: "jasper",
    name: "Jasper",
    tagline: "Enterprise AI content platform for marketing teams",
    description: "Jasper is an AI writing platform designed for marketing teams. It learns your brand voice, tone, and guidelines and applies them consistently across every piece of content — from blog posts and social captions to ad copy and email campaigns. Used by brands including Anthropic, Monday.com, and Databricks.",
    category: "marketing",
    tags: ["copywriting", "brand voice", "marketing", "enterprise"],
    url: "https://jasper.ai",
    affiliateUrl: "https://jasper.ai",
    pricing: "paid",
    featured: false,
    logo: "🚀",
    domain: "jasper.ai",
    pros: [
      "Brand voice feature ensures on-brand output every time",
      "Marketing-specific templates and campaign workflows",
      "Integrates with Surfer SEO for SEO-optimized content",
    ],
    cons: [
      "Expensive — starts at $49/month",
      "Overkill for individuals or small teams",
    ],
    useCases: [
      "Scale content production without losing brand consistency",
      "Generate a month of social media content in one session",
      "Brief your team with AI-generated campaign outlines",
    ],
  },
  {
    slug: "semrush",
    name: "Semrush",
    tagline: "All-in-one SEO and AI marketing platform",
    description: "Semrush covers SEO, paid search, content marketing, social media, and competitor research under one roof. Its AI Overviews Tracker monitors your brand's visibility in AI-generated search results — a critical new metric as Google and ChatGPT reshape how people find content. Used by 10M+ professionals.",
    category: "marketing",
    tags: ["SEO", "competitor analysis", "content marketing", "keyword research"],
    url: "https://semrush.com",
    affiliateUrl: "https://semrush.com",
    pricing: "paid",
    featured: true,
    logo: "📊",
    domain: "semrush.com",
    pros: [
      "Most comprehensive SEO + competitor intelligence platform available",
      "AI Overviews Tracker monitors visibility in AI search results",
      "All-in-one: keyword research, backlinks, audits, social, ads",
    ],
    cons: [
      "Expensive — plans start at $139/month",
      "Overwhelming feature set for beginners",
    ],
    useCases: [
      "Spy on a competitor's top-traffic keywords and content",
      "Find content gaps where you can outrank competitors",
      "Track your brand's visibility in AI-generated search results",
    ],
  },
  {
    slug: "canva",
    name: "Canva",
    tagline: "Design platform with AI tools used by 220M+ users",
    description: "Canva's AI features let anyone create social posts, presentations, videos, logos, and branded content without design skills. Magic Media generates images from text, Magic Design creates full layouts from a prompt, and Dream Lab (powered by FLUX) adds state-of-the-art image generation. The free tier is genuinely powerful.",
    category: "marketing",
    tags: ["graphic design", "social media", "AI image", "brand templates"],
    url: "https://canva.com",
    affiliateUrl: "https://canva.com",
    pricing: "freemium",
    featured: true,
    logo: "🎨",
    domain: "canva.com",
    pros: [
      "Anyone can design professionally without training",
      "Huge template library for every marketing format",
      "Free tier is very capable for most personal and small-team use",
    ],
    cons: [
      "Less fine-grained design control than Figma or Adobe tools",
      "Brand Kit and advanced AI features require Pro ($15/month)",
    ],
    useCases: [
      "Design a month of Instagram posts in one session",
      "Create a professional pitch deck without a designer",
      "Generate product mockup images for a landing page",
    ],
  },
  {
    slug: "beehiiv",
    name: "Beehiiv",
    tagline: "Newsletter platform with built-in AI and monetization tools",
    description: "Beehiiv is the newsletter platform for media companies and creators, offering AI-assisted writing, automated content recommendations, audience segmentation, and a built-in ad network. Its 3D Analytics provides detailed subscriber-level insights, and the referral program tools help newsletters grow virally.",
    category: "marketing",
    tags: ["newsletter", "email marketing", "audience growth", "creator monetization"],
    url: "https://beehiiv.com",
    affiliateUrl: "https://www.beehiiv.com?via=Welbr-DosSantos",
    pricing: "freemium",
    featured: false,
    logo: "🐝",
    domain: "beehiiv.com",
    pros: [
      "Free up to 2,500 subscribers — the best newsletter free tier",
      "Built-in ad network lets you monetize immediately",
      "Referral program grows your list on autopilot",
    ],
    cons: [
      "Fewer advanced automation features than ConvertKit",
      "Interface is still maturing compared to mature ESPs",
    ],
    useCases: [
      "Launch a paid newsletter with subscription revenue built in",
      "Grow your subscriber list with a built-in referral program",
      "Monetize via the beehiiv ad network from day one",
    ],
  },
  {
    slug: "adcreative-ai",
    name: "AdCreative.ai",
    tagline: "Generate high-converting ad creatives using AI",
    description: "AdCreative.ai uses AI trained on performance data from millions of ads to generate banner images, ad copy, and social media creatives optimized for conversions. It connects to your Google and Meta ad accounts to score creatives before launch, predicting which variants are most likely to perform well.",
    category: "marketing",
    tags: ["ad creative", "banner generation", "paid ads", "conversion optimization"],
    url: "https://adcreative.ai",
    affiliateUrl: "https://adcreative.ai",
    pricing: "paid",
    featured: false,
    logo: "📣",
    domain: "adcreative.ai",
    pros: [
      "Ad creatives scored by predicted conversion rate before launch",
      "Connects to Google and Meta for real performance data",
      "Generate hundreds of ad variations in minutes",
    ],
    cons: [
      "Paid-only — no meaningful free tier",
      "Output quality depends on the quality of your brand assets",
    ],
    useCases: [
      "Generate 50 ad creative variants for an e-commerce campaign",
      "A/B test ad images without hiring a designer",
      "Refresh ad creative at scale when performance drops",
    ],
  },
  {
    slug: "predis-ai",
    name: "Predis.ai",
    tagline: "AI social media content generator with competitor insights",
    description: "Predis.ai generates ready-to-post social media content — images, carousels, Reels scripts, captions, and hashtags — from a product or topic description. Its competitor analysis feature analyzes what's working for rival brands and generates similar content for your own profiles.",
    category: "marketing",
    tags: ["social media", "content generation", "competitor analysis", "Instagram"],
    url: "https://predis.ai",
    pricing: "freemium",
    featured: false,
    logo: "📱",
    domain: "predis.ai",
    pros: [
      "Generates complete social posts with image + caption + hashtags",
      "Competitor analysis shows what content performs in your niche",
      "Supports all major platforms: Instagram, LinkedIn, TikTok",
    ],
    cons: [
      "Free tier limited to a few posts per month",
      "Image quality not as strong as dedicated image generators",
    ],
    useCases: [
      "Create a week of Instagram content from a single product brief",
      "Analyze a competitor's top posts and generate similar content",
      "Generate Reels scripts with captions and hashtags in one click",
    ],
  },

  // ── DESIGN ───────────────────────────────────────────────────────────────
  {
    slug: "framer-ai",
    name: "Framer AI",
    tagline: "Build websites from a text prompt",
    description: "Framer's AI feature generates fully designed, responsive websites from a single text description. You can then customize every element using Framer's powerful visual editor, add animations, connect a CMS, and publish — all without writing code. Framer sites perform excellently for SEO and load instantly.",
    category: "design",
    tags: ["website builder", "design", "no-code", "landing pages"],
    url: "https://framer.com",
    affiliateUrl: "https://framer.com",
    pricing: "freemium",
    featured: true,
    logo: "🖥️",
    domain: "framer.com",
    pros: [
      "Generates a full multi-page website from a single description",
      "Powerful visual editor for pixel-perfect customization",
      "Excellent SEO performance and blazing-fast load times",
    ],
    cons: [
      "Learning curve for advanced animations and interactions",
      "Custom domain requires a paid plan ($5+/month)",
    ],
    useCases: [
      "Launch a startup landing page in an afternoon",
      "Build a portfolio site without touching code",
      "Create a marketing site with CMS-powered blog",
    ],
  },
  {
    slug: "figma-ai",
    name: "Figma AI",
    tagline: "AI features built into the design tool designers love",
    description: "Figma's AI suite includes Make Designs (generate UI from a description), Rename Layers (AI-powered auto-naming), First Draft (prototype generation), and an AI-powered search across your team's component library. Figma remains the industry standard for collaborative UI/UX design.",
    category: "design",
    tags: ["design", "ui", "figma", "collaboration", "prototyping"],
    url: "https://figma.com",
    affiliateUrl: "https://figma.com",
    pricing: "freemium",
    featured: false,
    logo: "🎯",
    domain: "figma.com",
    pros: [
      "Industry-standard tool — the whole team is already using it",
      "AI speeds up repetitive tasks like renaming and organizing",
      "Best-in-class collaboration for design teams",
    ],
    cons: [
      "AI features are less powerful than standalone AI design tools",
      "Professional team features require a paid plan",
    ],
    useCases: [
      "Generate a first-draft UI layout from a product description",
      "Auto-rename hundreds of layers and components instantly",
      "Prototype an app flow from a text description",
    ],
  },
  {
    slug: "v0",
    name: "v0 by Vercel",
    tagline: "Generate UI components from a text prompt",
    description: "v0 by Vercel generates production-ready React/Tailwind UI components and full pages from text descriptions or screenshots. Output is clean, accessible, and immediately copy-pasteable into any React project. Ideal for developers who want polished UI without writing CSS from scratch.",
    category: "design",
    tags: ["ui", "react", "tailwind", "prototyping", "components"],
    url: "https://v0.dev",
    pricing: "freemium",
    featured: true,
    logo: "▲",
    domain: "v0.dev",
    pros: [
      "Generates production-quality React + Tailwind code instantly",
      "Output is clean, accessible, and directly usable",
      "Screenshot-to-code feature recreates any UI you describe",
    ],
    cons: [
      "Limited free generations per day",
      "Best for standard UI components — complex custom logic still needs coding",
    ],
    useCases: [
      "Generate a complete dashboard layout from a description",
      "Create form components with validation in seconds",
      "Recreate a UI element you screenshot from another site",
    ],
  },
  {
    slug: "uizard",
    name: "Uizard",
    tagline: "Turn text prompts into UI wireframes and app mockups instantly",
    description: "Uizard converts rough sketches, screenshots, or text descriptions into editable wireframes and interactive app prototypes in minutes. Autodesigner generates multi-screen app mockups from a paragraph description, making it the fastest tool to go from idea to visual prototype without design skills.",
    category: "design",
    tags: ["wireframing", "UI design", "prototyping", "mockups"],
    url: "https://uizard.io",
    affiliateUrl: "https://uizard.io",
    pricing: "freemium",
    featured: false,
    logo: "📱",
    domain: "uizard.io",
    pros: [
      "Autodesigner creates multi-screen app mockups from one prompt",
      "Screenshot scanner converts any app screenshot to editable design",
      "No design skills required — ideal for product managers",
    ],
    cons: [
      "Design quality lower than Figma-based outputs",
      "Free tier is limited to 3 projects",
    ],
    useCases: [
      "Mock up a mobile app to validate a product idea before development",
      "Turn a whiteboard sketch into a digital wireframe in minutes",
      "Create a clickable prototype to show to stakeholders quickly",
    ],
  },
  {
    slug: "looka",
    name: "Looka",
    tagline: "AI-powered logo and brand identity generator",
    description: "Looka generates complete brand kits — logos, color palettes, fonts, business cards, social media assets, and email signatures — from a short brand questionnaire. Its AI learns your preferences as you rate designs, narrowing in on a style you love. Widely used by founders and freelancers launching new brands.",
    category: "design",
    tags: ["logo design", "brand identity", "startup branding", "brand kit"],
    url: "https://looka.com",
    affiliateUrl: "https://looka.com",
    pricing: "paid",
    featured: false,
    logo: "🏷️",
    domain: "looka.com",
    pros: [
      "Complete brand kit in one purchase — logo + all brand assets",
      "Hundreds of high-quality logo variants generated instantly",
      "Brand platform includes business cards, social assets, and more",
    ],
    cons: [
      "One-time fee required to download high-res files",
      "Less originality than a human designer for unique brands",
    ],
    useCases: [
      "Create a professional brand identity for a new business in an hour",
      "Generate logo options for a client to choose from quickly",
      "Get a full brand kit ready for launch without hiring a designer",
    ],
  },
  {
    slug: "pika-labs",
    name: "Pika",
    tagline: "AI video generation and editing for visual creators",
    description: "Pika generates and edits video clips from text or image prompts, with unique 'Pikaffects' for surreal transformations (melt, inflate, explode) and a Modify Region tool for targeted video edits. Popular among visual creators for social media content, short films, and motion graphics.",
    category: "design",
    tags: ["video generation", "motion graphics", "AI video editing", "visual effects"],
    url: "https://pika.art",
    pricing: "freemium",
    featured: false,
    logo: "✨",
    domain: "pika.art",
    pros: [
      "Unique Pikaffects create surreal visual transformations",
      "Modify Region lets you edit specific areas of a video",
      "Intuitive interface designed for creative, non-technical users",
    ],
    cons: [
      "Video quality less consistent than Runway or Kling for cinematic use",
      "Free tier limits generation length and resolution",
    ],
    useCases: [
      "Add a surreal visual effect to a static product photo",
      "Create a short promotional clip from a still image",
      "Generate eye-catching video content for social media feeds",
    ],
  },
  {
    slug: "spline-ai",
    name: "Spline AI",
    tagline: "Generate and animate 3D objects in the browser with AI",
    description: "Spline is a browser-based 3D design tool where AI can generate objects, scenes, and animations from text prompts. Export to React, WebGL, or video. Increasingly popular for creating interactive 3D elements on modern websites without requiring Blender or specialized 3D modeling skills.",
    category: "design",
    tags: ["3D design", "web 3D", "animation", "interactive"],
    url: "https://spline.design",
    pricing: "freemium",
    featured: false,
    logo: "🌐",
    domain: "spline.design",
    pros: [
      "Create and animate 3D objects in the browser — no install",
      "AI generates 3D objects from text descriptions",
      "Export directly to React components for web use",
    ],
    cons: [
      "Complex 3D modeling still limited vs. Blender",
      "Collaboration features require a paid plan",
    ],
    useCases: [
      "Add an interactive 3D element to a product landing page",
      "Generate a 3D hero illustration for a website from a prompt",
      "Prototype a 3D UI component for an immersive app",
    ],
  },
  {
    slug: "khroma",
    name: "Khroma",
    tagline: "AI color palette generator that learns your taste",
    description: "Khroma trains a personalized AI color model based on 50 colors you choose, then generates unlimited palettes, gradients, type pairings, and imagery combinations tailored to your aesthetic. It shows color combos in realistic UI, typography, and gradient contexts — not just swatches. Completely free.",
    category: "design",
    tags: ["color palettes", "brand colors", "color theory", "AI personalization"],
    url: "https://khroma.co",
    pricing: "free",
    featured: false,
    logo: "🎨",
    domain: "khroma.co",
    pros: [
      "Completely free — no subscription or limits",
      "Personalized to your taste after a quick setup survey",
      "Shows colors in context: gradients, UI, type pairs",
    ],
    cons: [
      "Initial setup requires choosing 50 colors before results are useful",
      "Limited to color discovery — no design creation tools",
    ],
    useCases: [
      "Find a unique color palette for a new brand identity",
      "Explore color combinations you'd never have picked manually",
      "Generate gradients that match your personal aesthetic",
    ],
  },
  {
    slug: "relume",
    name: "Relume",
    tagline: "AI website sitemap and wireframe generator for agencies",
    description: "Relume generates complete website sitemaps, page-by-page wireframes, and copy for any type of website from a brief description. It integrates directly with Figma and Webflow, turning a text prompt into a production-ready wireframe your team can refine. Built for web designers and agencies.",
    category: "design",
    tags: ["wireframing", "sitemap", "web design", "Webflow", "agency"],
    url: "https://relume.io",
    affiliateUrl: "https://relume.io",
    pricing: "freemium",
    featured: false,
    logo: "🗺️",
    domain: "relume.io",
    pros: [
      "Generates a full sitemap + wireframes + copy in minutes",
      "Exports directly to Figma or Webflow",
      "Massive component library for Webflow and Figma",
    ],
    cons: [
      "Most powerful features require a paid plan",
      "Primarily useful for web designers — less useful for other roles",
    ],
    useCases: [
      "Generate a complete website structure for a client brief",
      "Get wireframes ready for stakeholder review in under an hour",
      "Export a Webflow-ready page layout from a text description",
    ],
  },
  {
    slug: "jinglelark",
    name: "JingleLark",
    tagline: "AI radio imaging: station IDs, sweepers and DJ drops mixed and ready to air",
    description: "JingleLark turns a line of script into a finished radio jingle, reading it in one of dozens of AI on-air voices and mixing it with an intro, bed and outro. Mixes are ducked and loudness-matched automatically, and only the voiceover costs credits, so you can rebuild the mix as often as you like.",
    category: "video-audio",
    tags: ["radio","jingles","text-to-speech","voiceover","audio-production"],
    url: "https://jinglelark.com/",
    pricing: "paid",
    featured: false,
    logo: "📻",
    domain: "jinglelark.com",
    pros: [
          "One-time credit packs that never expire, no subscription",
          "Unlimited free remixes and watermark-free downloads",
          "Automatic ducking and loudness normalization",
          "Voice cloning and roughly 30 script languages"
    ],
    cons: [
          "Speaks scripts only and cannot sing",
          "Voice segments capped at about 70 seconds",
          "Most voices are English"
    ],
    useCases: [
          "Internet and community radio station IDs",
          "Show tags and sweepers for podcasters and DJs",
          "Seasonal promos for small broadcasters"
    ],
  },
  {
    slug: "articulated",
    name: "Articulated",
    tagline: "AI speech coaching for articulation training and public speaking",
    description: "Articulated is an AI speech coach for iOS and Android. Users practice interview answers, meeting updates, presentations and everyday conversations out loud, then get feedback on clarity, fluency, structure, vocabulary, confidence and engagement. A Phrase Lab targets unclear phrasing and progress tracking encourages regular practice, with personalized coaching behind a paid subscription.",
    category: "productivity",
    tags: ["speech coaching","public speaking","communication","interview practice","ai coach","mobile app"],
    url: "https://articulated.app",
    pricing: "paid",
    featured: false,
    logo: "🗣️",
    domain: "articulated.app",
    pros: [
          "Feedback across clarity, fluency, structure and confidence",
          "Practice scenarios for interviews, meetings and presentations",
          "Phrase Lab focuses on fixing unclear phrasing",
          "Available on both iOS and Android"
    ],
    cons: [
          "Personalized coaching requires a paid subscription",
          "Mobile only, with no web or desktop version",
          "AI feedback is no substitute for a human speech coach on complex issues"
    ],
    useCases: [
          "Job seeker rehearsing interview answers out loud",
          "Manager tightening a presentation before a leadership meeting",
          "Non-native speaker building clearer everyday articulation"
    ],
  },
  {
    slug: "bespoke-grants",
    name: "Bespoke Grants",
    tagline: "AI funder research, LOI drafts and grant tracking for small nonprofits",
    description: "Bespoke Grants helps small U.S. nonprofits find funders that match their mission, geography and budget using public IRS foundation giving history. It drafts letters of inquiry and tracks grant opportunities in the same workflow, so a small team can go from research to outreach in one place. New accounts get one free personalized search, and the full workflow is a flat monthly subscription.",
    category: "research",
    tags: ["grants","nonprofit","funder research","letter of inquiry","fundraising","ai research"],
    url: "https://bespokegrants.ai",
    pricing: "paid",
    featured: false,
    logo: "🎯",
    domain: "bespokegrants.ai",
    pros: [
          "Funder matches grounded in public IRS giving history",
          "Flat $19/month pricing with no annual contract",
          "LOI drafting and grant tracking in one workflow",
          "One free sourced search to judge fit before paying"
    ],
    cons: [
          "Focused on U.S. nonprofits and U.S. funders only",
          "Free preview is limited to a single search per account",
          "Application rules still need to be confirmed with each funder"
    ],
    useCases: [
          "Small nonprofit building a shortlist of aligned foundations",
          "Development director drafting a first letter of inquiry",
          "Volunteer-run organization tracking grant deadlines in one place"
    ],
  },
  {
    slug: "jobsaicopilot",
    name: "JobsAICopilot",
    tagline: "AI job application bot that tailors and submits applications for you",
    description: "JobsAICopilot is an AI job application bot that scans company career pages daily and tailors and submits applications on a job seeker's behalf. Users upload a resume once and set filters for titles, locations and salary. A Review Mode lets you approve each application before it is sent, and the product also includes a job tracker and resume and cover-letter tools.",
    category: "productivity",
    tags: ["job search","auto apply","resume","cover letter","career","ai agent"],
    url: "https://jobsaicopilot.com/",
    pricing: "paid",
    featured: false,
    logo: "💼",
    domain: "jobsaicopilot.com",
    pros: [
          "Applies directly on company career pages rather than only job boards",
          "Review Mode lets you approve each application first",
          "Filters for title, location and salary",
          "Includes a job tracker plus resume and cover-letter tools"
    ],
    cons: [
          "No free trial, and pricing is above many job-search tools",
          "Scale and user-count claims are not independently verifiable",
          "Automated applications can be less targeted than hand-written ones"
    ],
    useCases: [
          "Active job seeker applying at volume without filling in forms by hand",
          "Career changer tailoring a resume for each role automatically",
          "Busy professional running a passive search in the background"
    ],
  },
  {
    slug: "ai-compare-ninja",
    name: "AI Compare Ninja",
    tagline: "Compare AI tools by task and price, and estimate LLM API costs",
    description: "AI Compare Ninja is a free research site for choosing AI software. It catalogues more than a thousand AI tools with prices, plans and usage limits linked to vendor sources, and lets you put two tools side by side. Calculators estimate subscription totals and token-based API costs, which helps small teams and developers budget before committing.",
    category: "research",
    tags: ["ai comparison","llm pricing","api cost calculator","software research","ai directory"],
    url: "https://www.aicompare.ninja/en/",
    pricing: "free",
    featured: false,
    logo: "🥷",
    domain: "aicompare.ninja",
    pros: [
          "Free to use",
          "Prices and limits link back to official vendor sources",
          "Calculators for both subscriptions and API usage",
          "Available in several languages"
    ],
    cons: [
          "Supported by ads and affiliate links",
          "API cost estimates can differ from a vendor's final bill",
          "Comparisons are limited to two tools at a time"
    ],
    useCases: [
          "Developer estimating monthly API spend before picking a model",
          "Small team comparing plan limits across two AI writing tools",
          "Buyer checking whether a subscription or API access is cheaper"
    ],
  },
  {
    slug: "c2pa-lab",
    name: "C2PA Lab",
    tagline: "Inspect C2PA Content Credentials in your browser without uploading files",
    description: "C2PA Lab is a free, independent inspector for Content Credentials, the provenance records attached to some photos, videos, audio files and PDFs. It shows verification status, signer details, recorded actions and ingredients, with processing handled on your own device. The site is clear that a valid signature confirms a manifest is intact, not that every claim in it is true.",
    category: "research",
    tags: ["c2pa","content credentials","provenance","media verification","ai detection","privacy"],
    url: "https://c2palab.com/",
    pricing: "free",
    featured: false,
    logo: "🔎",
    domain: "c2palab.com",
    pros: [
          "Free with no signup",
          "Files are inspected locally rather than uploaded",
          "Handles images, video, audio and PDFs up to 200 MB",
          "Explains the limits of provenance checks plainly"
    ],
    cons: [
          "Only useful for files that carry C2PA data",
          "Cannot tell you whether an unsigned file is AI-generated",
          "Independent project, not affiliated with the C2PA coalition"
    ],
    useCases: [
          "Journalist checking the recorded history of a submitted photo",
          "Creator confirming Content Credentials survived an export",
          "Developer inspecting the manifest structure of a signed file"
    ],
  },
  {
    slug: "toolfk",
    name: "ToolFK",
    tagline: "Browser toolbox combining AI image and video tools with everyday utilities",
    description: "ToolFK gathers a large set of free browser utilities in one place, from code formatting and encryption to PDF processing and image editing. It also includes AI tools for text-to-image, text-to-video and image-to-video. It works best as a bookmark for quick one-off jobs rather than as a main creative workspace.",
    category: "productivity",
    tags: ["online tools","ai image","ai video","developer utilities","pdf tools","free tool"],
    url: "https://www.toolfk.com",
    pricing: "free",
    featured: false,
    logo: "🧰",
    domain: "toolfk.com",
    pros: [
          "Wide range of utilities in a single site",
          "Runs in the browser with nothing to install",
          "Mixes developer tools with AI creation tools",
          "Free to use for quick jobs"
    ],
    cons: [
          "AI image and writing tools are starter-level",
          "Breadth comes at the expense of depth",
          "Not designed for team or project work"
    ],
    useCases: [
          "Developer formatting or encoding a snippet quickly",
          "Creator testing an image-to-video idea",
          "Office worker handling a one-off PDF task"
    ],
  },
  {
    slug: "aitraining-jobs",
    name: "AITraining.jobs",
    tagline: "Job board for AI training work, with the hourly pay each role advertises",
    description: "AITraining.jobs is a free job board for people who want paid work training AI models. It gathers openings for AI trainers, evaluators, data annotators and subject experts from many platforms, and an AI search lets you describe the job you want in plain words. Listings show the hourly pay each role advertises, and no signup is needed to browse.",
    category: "productivity",
    tags: ["job board","ai training jobs","data annotation","rlhf","remote work","ai search"],
    url: "https://aitraining.jobs",
    pricing: "free",
    featured: false,
    logo: "🧑‍🏫",
    domain: "aitraining.jobs",
    pros: [
          "Free to browse with no signup",
          "Brings many AI training platforms into one search",
          "Shows advertised hourly pay",
          "Plain-language AI search"
    ],
    cons: [
          "Applications and pay are handled by each third-party platform",
          "Advertised rates may not match actual earnings",
          "Covers only AI training and evaluation roles"
    ],
    useCases: [
          "Freelancer comparing annotation rates across platforms",
          "Subject expert looking for paid model evaluation work",
          "Job seeker exploring remote AI training roles"
    ],
  },
  {
    slug: "headshotsly",
    name: "Headshotsly",
    tagline: "AI headshots from your selfies, sold as a one-time pack",
    description: "Headshotsly turns up to five selfies into AI-generated headshots in a couple of minutes. Styles cover LinkedIn, dating, medical, legal and real estate profiles. You can try a free photo first, then buy a one-time pack of five 4K images with no subscription.",
    category: "image",
    tags: ["ai headshots","linkedin photo","profile picture","portrait","one-time purchase"],
    url: "https://headshotsly.com",
    pricing: "freemium",
    featured: false,
    logo: "📸",
    domain: "headshotsly.com",
    pros: [
          "One-time pack instead of a subscription",
          "Free photo to try before paying",
          "Styles for specific professions",
          "Results in about two minutes"
    ],
    cons: [
          "Prices differ between pages, so check before buying",
          "Likeness depends on the quality of your selfies",
          "Some employers and ID uses require a real photograph"
    ],
    useCases: [
          "Job seeker refreshing a LinkedIn photo",
          "Clinic building a consistent staff directory",
          "Freelancer needing a quick profile picture"
    ],
  },
  {
    slug: "agenvas",
    name: "Agenvas",
    tagline: "Open-source, self-hosted AI canvas for text, images, video, audio and agents",
    description: "Agenvas is an MIT-licensed, self-hosted canvas where text, image, video and audio generation sit side by side as connected cards. You bring your own OpenAI-compatible endpoints, media providers or ComfyUI, and agents can read bound context and propose media jobs for your approval. The software is free; you pay only for hosting and the model providers you connect.",
    category: "design",
    tags: ["open source","self-hosted","ai canvas","comfyui","multimodal","agents"],
    url: "https://agenvas.com/",
    pricing: "free",
    featured: false,
    logo: "🎨",
    domain: "agenvas.com",
    pros: [
          "Free and MIT licensed",
          "Bring your own models and providers",
          "Text, image, video and audio on one canvas",
          "Agents propose jobs for approval rather than acting alone"
    ],
    cons: [
          "Requires Docker self-hosting",
          "Current build designed for a single administrator",
          "Early-stage project with a small community"
    ],
    useCases: [
          "Creators who want a self-hosted alternative to paid AI canvases",
          "Prototyping multimodal content workflows with your own models",
          "Teams keeping prompts and assets on their own infrastructure"
    ],
  },
  {
    slug: "vizcept",
    name: "Vizcept",
    tagline: "AI scientific figure generator for theses, papers and linguistics",
    description: "Vizcept turns a plain-language description or a pasted methods section into publication-ready figures such as conceptual frameworks, CONSORT flow diagrams and syntax trees. For structured figures, a language model reads your text and code lays out the diagram, so counts and arrows stay accurate. You revise in plain language, keep every version and export editable SVG or PNG.",
    category: "research",
    tags: ["scientific figures","consort","syntax trees","academic","svg export"],
    url: "https://vizcept.com",
    pricing: "freemium",
    featured: false,
    logo: "📊",
    domain: "vizcept.com",
    pros: [
          "Builds in figure conventions like CONSORT 2025",
          "Editable SVG export with real text",
          "Plain-language revisions with version history",
          "Includes a journal AI-figure disclosure guide"
    ],
    cons: [
          "Free exports are watermarked",
          "4K output needs a plan or credit pack",
          "Limited to academic figure types"
    ],
    useCases: [
          "Graduate students drafting thesis conceptual frameworks",
          "Researchers producing CONSORT flow diagrams for trials",
          "Linguistics students drawing syntax trees"
    ],
  },
  {
    slug: "arcmira",
    name: "Arcmira",
    tagline: "Search YouTube transcripts for quotes, speakers, mentions and sponsors",
    description: "Arcmira indexes spoken content from YouTube so you can find who said what, with timestamps, across videos and livestreams. It separates organic recommendations from sponsored ad reads and offers speaker-attributed transcripts. Access it on the web or through a REST API, a remote MCP server and Python and TypeScript SDKs.",
    category: "research",
    tags: ["youtube","transcripts","mcp","api","sponsor tracking","media monitoring"],
    url: "https://arcmira.com",
    pricing: "freemium",
    featured: false,
    logo: "🔎",
    domain: "arcmira.com",
    pros: [
          "Timestamped quote and speaker search",
          "Distinguishes sponsored reads from organic mentions",
          "API, MCP and SDK access for AI workflows",
          "Free plan available"
    ],
    cons: [
          "Coverage limited to indexed YouTube content",
          "Paid reads consume credits",
          "Search window depends on your plan"
    ],
    useCases: [
          "Marketers tracking brand mentions and sponsor reads",
          "Journalists finding exact quotes in video interviews",
          "Giving AI agents searchable access to spoken content"
    ],
  },
  {
    slug: "best-dating-photos",
    name: "Best Dating Photos",
    tagline: "AI feedback on dating profile photos, plus optional AI-generated shots",
    description: "Best Dating Photos uses AI to review your dating profile pictures, recommending a lead photo, an ideal order and the photo types your profile is missing. The first review of up to three photos is free. If you want more variety, optional AI-generated dating photos are sold in one-time credit bundles rather than a subscription.",
    category: "image",
    tags: ["dating","profile photos","ai photo review","ai headshots"],
    url: "https://bestdatingphotos.com",
    pricing: "freemium",
    featured: false,
    logo: "💘",
    domain: "bestdatingphotos.com",
    pros: [
          "Free first review of up to three photos",
          "Actionable advice on lead photo and ordering",
          "No subscription, credits are one-time",
          "Identifies gaps in your photo lineup"
    ],
    cons: [
          "Generated photos may not match reality, which some apps discourage",
          "Few independent reviews",
          "Narrow single-purpose tool"
    ],
    useCases: [
          "Choosing the best lead photo for a dating app",
          "Reordering a profile for better first impressions",
          "Filling gaps with additional profile shots"
    ],
  },
  {
    slug: "recolorlife",
    name: "RecolorLife",
    tagline: "AI restoration and colorization for old family photographs",
    description: "RecolorLife restores and colorizes old photos in the browser, repairing fading, scratches, blur and noise in scans or phone snaps of prints. You can preview results before paying, and high-resolution downloads use one-time credits instead of a subscription. It's a simple option for families digitizing albums without learning photo-editing software.",
    category: "image",
    tags: ["photo restoration","colorization","old photos","family history"],
    url: "https://recolorlife.com",
    pricing: "paid",
    featured: false,
    logo: "🖼️",
    domain: "recolorlife.com",
    pros: [
          "Preview results before buying",
          "One-time credits with no subscription",
          "Handles fading, scratches and blur",
          "Works from a phone photo of a print"
    ],
    cons: [
          "Full-quality downloads require payment",
          "Heavily damaged photos may still need manual retouching",
          "Processes one photo at a time"
    ],
    useCases: [
          "Colorizing black-and-white family photos",
          "Repairing faded or scratched prints",
          "Preparing restored photos for gifts or genealogy projects"
    ],
  },
  {
    slug: "earndraft",
    name: "EarnDraft",
    tagline: "AI ebook creator for guides, workbooks and lead magnets",
    description: "EarnDraft is an AI ebook creator that turns an idea into an outline, chapters and a designed cover, with in-browser editing. You can create and preview a first book for free, while paid credits unlock PDF, EPUB and DOCX exports and hosted book and lead pages. Generated drafts need human fact-checking and editing, and authors upload finished books to stores themselves.",
    category: "writing",
    tags: ["ebook","ai writing","lead magnets","self-publishing","book cover"],
    url: "https://www.earndraft.com/",
    pricing: "freemium",
    featured: false,
    logo: "📘",
    domain: "earndraft.com",
    pros: [
          "Free to create and preview a first book without a card",
          "Generates outline, chapters and cover together",
          "Exports to PDF, EPUB and DOCX on paid plans",
          "One-time credit pack available alongside the subscription"
    ],
    cons: [
          "Exports are locked behind paid credits",
          "AI drafts need fact-checking and heavy editing",
          "Does not publish or sell books for you"
    ],
    useCases: [
          "Drafting a lead magnet ebook for an email list",
          "Producing a workbook to accompany an online course",
          "Getting a first draft of a short guide to edit and self-publish"
    ],
  },
  {
    slug: "frameow",
    name: "Frameow",
    tagline: "AI cat portraits from your photos in curated art styles",
    description: "Frameow is an AI portrait maker for cat owners: upload a photo of your cat, pick a curated art style and download a digital portrait. A free tier includes monthly credits, with a paid plan and one-time credit packs for heavier use. It delivers digital files only, so printing and framing are up to you, and the product is new enough that it has few customer reviews yet.",
    category: "image",
    tags: ["ai portraits","pets","image generation","cat art","gifts"],
    url: "https://frameow.com/",
    pricing: "freemium",
    featured: false,
    logo: "🐱",
    domain: "frameow.com",
    pros: [
          "Free monthly credits to try it",
          "Curated styles need no prompt writing",
          "One-time credit pack available without a subscription",
          "Simple upload, pick and download flow"
    ],
    cons: [
          "Cats only, with no other pets or people",
          "Digital download only, no prints or framing",
          "Free credits expire each cycle"
    ],
    useCases: [
          "Making a stylised portrait of your cat as a gift",
          "Creating pet artwork to print and frame yourself",
          "Generating fun pet images for social media"
    ],
  },
  {
    slug: "aidrobe",
    name: "Aidrobe",
    tagline: "AI wardrobe organizer and virtual try-on app for iPhone",
    description: "Aidrobe is an iPhone app that combines a digital wardrobe with AI virtual try-on, letting you see clothes rendered on your own photo and explore outfit ideas. It also surfaces clothing to discover, including promoted brand offers. Some try-ons are free, with further use sold through in-app plans and credits whose prices are only shown inside the app.",
    category: "image",
    tags: ["virtual try-on","fashion","wardrobe","ios app","outfit planning"],
    url: "https://aidrobe.app/",
    pricing: "freemium",
    featured: false,
    logo: "👗",
    domain: "aidrobe.app",
    pros: [
          "Try-on renders use your own photo",
          "Wardrobe organizer and try-on in one app",
          "Some free try-ons available without paying",
          "Helps preview outfits before buying"
    ],
    cons: [
          "iPhone only; no Android or web version",
          "Pricing is not published outside the app",
          "Includes promoted brand offers"
    ],
    useCases: [
          "Previewing how a garment looks before ordering online",
          "Cataloguing an existing wardrobe",
          "Generating outfit ideas from clothes you own"
    ],
  },
  {
    slug: "morphlogo",
    name: "MorphLogo",
    tagline: "Upload a static logo and get an AI-generated animation in about a minute",
    description: "MorphLogo is a single-purpose AI tool that animates an existing logo: upload a PNG, JPG, WebP or SVG, pick a motion style, and export a short clip as MP4, WebM or GIF. It removes the need for After Effects or keyframing for simple intros and stingers. Signup credits only produce a watermarked preview, so real use requires a credit pack or subscription.",
    category: "video-audio",
    tags: ["logo animation","motion graphics","branding","video intro","ai video"],
    url: "https://morphlogo.com",
    pricing: "freemium",
    featured: false,
    logo: "✨",
    domain: "morphlogo.com",
    pros: [
          "Animates your actual logo file rather than redrawing it",
          "No motion design skills needed",
          "Fast turnaround per render",
          "One-time credit packs as well as a subscription"
    ],
    cons: [
          "Free credits yield watermarked previews only",
          "Limited control compared with manual animation",
          "New product with little independent review coverage"
    ],
    useCases: [
          "Creating a YouTube or podcast intro sting",
          "Adding motion to a brand logo for social posts",
          "Quick animated logo for a pitch deck or website"
    ],
  },
  {
    slug: "floordrafter",
    name: "FloorDrafter",
    tagline: "Turn a text description or rough sketch into a 2D or 3D floor plan",
    description: "FloorDrafter generates floor plans from a written description, a rough sketch or an uploaded plan, producing editable 2D or 3D layouts without CAD skills. It is aimed at homeowners, agents and designers who need a presentable plan quickly rather than construction-grade drawings. The first plan is free with a watermark, and paid plans run on monthly credits.",
    category: "design",
    tags: ["floor plans","interior design","real estate","text to design","3d"],
    url: "https://floordrafter.com",
    pricing: "freemium",
    featured: false,
    logo: "📐",
    domain: "floordrafter.com",
    pros: [
          "Works from plain text or a hand sketch",
          "Both 2D and 3D output",
          "No CAD experience required",
          "First plan can be tried without an account"
    ],
    cons: [
          "Free downloads are watermarked",
          "Credit-based pricing limits plans per month",
          "New product with little independent review coverage"
    ],
    useCases: [
          "Real estate agents mocking up listing floor plans",
          "Homeowners sketching a renovation idea",
          "Interior designers producing quick concept layouts"
    ],
  },
  {
    slug: "describe-image",
    name: "Describe Image",
    tagline: "AI image descriptions, alt text, OCR and visual prompts from uploaded images",
    description: "Describe Image turns uploaded images into editable text: plain descriptions, accessibility alt text, extracted OCR text, captions and prompts for image generators. It is aimed at content teams and accessibility writers who need a first draft quickly. A small free credit allowance lets you try it, with credit-based annual plans beyond that, and output should be reviewed before publishing.",
    category: "image",
    tags: ["alt text","image description","ocr","accessibility","image to prompt"],
    url: "https://describeimage.io/",
    pricing: "freemium",
    featured: false,
    logo: "🖼️",
    domain: "describeimage.io",
    pros: [
          "Several output types from a single upload",
          "Useful first drafts for alt text at scale",
          "Free credits to test before paying",
          "Reverse-engineers prompts from reference images"
    ],
    cons: [
          "Free allowance covers only a handful of images",
          "Paid plans are sold as annual credit bundles",
          "AI descriptions need human review for accuracy"
    ],
    useCases: [
          "Writing alt text for a website image library",
          "Extracting text from screenshots and scans",
          "Turning a reference image into a generation prompt"
    ],
  },
  {
    slug: "visual-prompt-compiler",
    name: "Visual Prompt Compiler",
    tagline: "Free browser-local tool that turns visual briefs into structured image-model prompts",
    description: "Visual Prompt Compiler takes a character or product brief and compiles it into model-ready prompts, JSON and reference instructions for specific image models, highlighting where the models differ. It runs entirely in the browser and does not generate images or call any model API itself. That makes it a narrow but handy helper for people who want consistent prompts across models.",
    category: "image",
    tags: ["prompt engineering","image generation","prompt builder","free tool","browser-based"],
    url: "https://visualpromptcompiler.com/",
    pricing: "free",
    featured: false,
    logo: "🧾",
    domain: "visualpromptcompiler.com",
    pros: [
          "Free with no account required",
          "Runs locally in the browser",
          "Outputs structured prompts and JSON",
          "Explains differences between supported models"
    ],
    cons: [
          "Does not generate images itself",
          "Supports only a small set of image models",
          "Single-purpose utility with limited depth"
    ],
    useCases: [
          "Keeping a character consistent across image generations",
          "Preparing product-shot prompts from a written brief",
          "Comparing how one brief should be phrased for different models"
    ],
  },
  {
    slug: "mangatranslate",
    name: "MangaTranslate",
    tagline: "AI translation for manga, manhwa and comic images with an online editor and API",
    description: "MangaTranslate processes batches of comic images and PDFs with OCR, machine translation, automatic text replacement and typesetting. An online editor lets translators and studios fix dialogue, fonts and text placement after the automatic pass, and an API is available for teams that want to build it into their own pipeline. Daily free credits cover light use, with paid plans for volume work.",
    category: "image",
    tags: ["manga translation","manhwa","ocr","image translation","typesetting","api"],
    url: "https://www.mangatranslate.com/manhwa-translator/",
    pricing: "freemium",
    featured: false,
    logo: "📖",
    domain: "mangatranslate.com",
    pros: [
          "Batch processing for images and PDFs",
          "Automatic text removal and typesetting",
          "Online editor for manual corrections",
          "API for studio and developer workflows"
    ],
    cons: [
          "Machine translation still needs human review for nuance",
          "Few independent user reviews so far",
          "Higher-volume jobs require a paid plan"
    ],
    useCases: [
          "Reading raw manga or manhwa in another language",
          "Speeding up first-pass localization for scanlation or studio teams",
          "Integrating comic translation into an app through the API"
    ],
  },
  {
    slug: "fomrix",
    name: "Fomrix",
    tagline: "AI image- and text-to-3D generation with free browser 3D viewers and converters",
    description: "Fomrix generates GLB 3D assets from a text prompt or a single reference image, aimed at props, character concepts, product visualization and starting meshes for printing. Alongside the paid generator it offers free browser utilities for viewing STL, GLB and OBJ files, converting GLB to STL and cleaning up meshes. Generation runs on credits after a short newcomer trial, and output usually needs inspection and cleanup before production use.",
    category: "design",
    tags: ["3d generation","image to 3d","text to 3d","glb","stl","3d printing"],
    url: "https://fomrix.com/",
    pricing: "paid",
    featured: false,
    logo: "🧊",
    domain: "fomrix.com",
    pros: [
          "Generates 3D assets from text or one image",
          "Free in-browser viewers and format converters",
          "Low-poly mode and optional PBR materials",
          "Exports GLB, STL and OBJ"
    ],
    cons: [
          "Generation requires an account and credits",
          "Welcome credits expire after seven days",
          "Meshes often need cleanup before printing or production"
    ],
    useCases: [
          "Prototyping props and character concepts quickly",
          "Creating web-ready GLB assets for product visualization",
          "Converting and inspecting 3D files in the browser"
    ],
  },
  {
    slug: "ilook-ai-face-analysis",
    name: "iLook AI Face Analysis",
    tagline: "Free AI face analysis for face shape, symmetry, and proportions",
    description: "iLook analyzes a photo you provide and returns a plain-language report on visible facial geometry: face shape, symmetry signals, proportions, and Golden Ratio context. It is positioned as a non-medical presentation tool and says it does not identify people or build biometric profiles. Developers can also reach the same analysis through REST, OpenAPI, MCP, and A2A endpoints.",
    category: "image",
    tags: ["face analysis","face shape","symmetry","golden ratio","mcp"],
    url: "https://www.ilook.fit/",
    pricing: "free",
    featured: false,
    logo: "🪞",
    domain: "ilook.fit",
    pros: [
          "Free face-shape assessment in the browser",
          "Clear, structured report rather than a bare score",
          "States it does not identify people or create biometric profiles",
          "REST, OpenAPI, MCP, and A2A access for developers"
    ],
    cons: [
          "Requires uploading a face photo",
          "Scores and Golden Ratio comparisons are subjective, not scientific",
          "Results depend heavily on photo angle and lighting"
    ],
    useCases: [
          "Finding your face shape for hairstyle or eyewear choices",
          "Exploring facial symmetry and proportions out of curiosity",
          "Adding face-geometry analysis to an app through the API"
    ],
  },
  {
    slug: "kdpbook-io",
    name: "kdpbook.io",
    tagline: "AI book studio that builds print-ready Amazon KDP files from a chat",
    description: "kdpbook.io plans, writes, illustrates, and typesets a book from a chat prompt or an imported manuscript, then produces the exact files Amazon KDP asks for: interior PDF, full-wrap cover sized to the page count, Kindle EPUB, and a listing sheet. A page editor with live preview, AI rewrites, image redraws, and a continuous KDP preflight lets you fix issues before export. It is independent of Amazon, and its free spine, cover-size, and royalty calculators work without an account.",
    category: "writing",
    tags: ["amazon kdp","self-publishing","book generator","children's books","ebook"],
    url: "https://kdpbook.io/",
    pricing: "freemium",
    featured: false,
    logo: "📚",
    domain: "kdpbook.io",
    pros: [
          "Outputs KDP-ready interior, cover, and EPUB files in one workflow",
          "Consistent illustrated characters across pages",
          "Built-in KDP preflight and 3D book preview",
          "Free KDP calculators with no account needed"
    ],
    cons: [
          "Clean, commercially licensed exports require a paid plan from $25/mo",
          "Credit-based usage limits longer or heavily illustrated books",
          "AI-generated books must be disclosed to Amazon and still need human editing"
    ],
    useCases: [
          "Producing illustrated children's picture books for KDP",
          "Creating coloring, activity, and low-content books",
          "Formatting an existing manuscript into print and Kindle files"
    ],
  },
  {
    slug: "deeplead",
    name: "Deeplead",
    tagline: "AI lead generation and cold email software for personalized outreach",
    description: "Deeplead reads your website to work out who you sell to, then researches matching prospects, finds verified work emails, and drafts an individual cold email for each one. Campaigns send from pre-warmed inboxes and follow up automatically until a prospect replies. It is aimed at founders and small sales teams who want outbound running without assembling a separate data, writing, and sending stack.",
    category: "marketing",
    tags: ["cold email","lead generation","sales outreach","ai sdr","prospecting"],
    url: "https://deeplead.io",
    pricing: "paid",
    featured: false,
    logo: "🎯",
    domain: "deeplead.io",
    pros: [
          "Combines prospect research, email finding, writing, and sending in one tool",
          "Emails are written per prospect rather than from a merge-tag template",
          "Pre-warmed inboxes included",
          "Follow-ups stop automatically when a prospect replies"
    ],
    cons: [
          "No free plan — only a short trial before the $37/mo plan",
          "Monthly credits cap volume at roughly 1,000 emails",
          "Young product with few independent reviews"
    ],
    useCases: [
          "Solo founders launching their first outbound campaign",
          "Small agencies prospecting for new clients",
          "Testing new market segments with personalized cold email"
    ],
  },
  {
    slug: "neverapply",
    name: "NeverApply",
    tagline: "AI job-search agent that tailors your resume and applies for you",
    description: "NeverApply is an AI agent for job seekers that matches you to open roles, rewrites your resume for each posting, and submits applications across ATS portals and company career sites on your behalf. Searching is free, and paid plans unlock automated applying at volume. It is aimed at people running a high-volume search who want the repetitive form-filling handled for them.",
    category: "productivity",
    tags: ["job search","auto apply","resume tailoring","ai agent","career"],
    url: "https://neverapply.co",
    pricing: "freemium",
    featured: false,
    logo: "💼",
    domain: "neverapply.co",
    pros: [
          "Applies across ATS portals and custom career sites automatically",
          "Tailors the resume to each individual posting",
          "Job matching and search are free to use",
          "Weekly and monthly plans suit short job searches"
    ],
    cons: [
          "Auto-applied applications get less personal review than hand-written ones",
          "Automated applying at volume requires a paid plan",
          "Some employers discourage or filter mass-applied submissions"
    ],
    useCases: [
          "Running a high-volume job search alongside a full-time job",
          "Generating a tailored resume for each role",
          "Covering many company career sites without filling in each form"
    ],
  },
  {
    slug: "pregnancy-ai",
    name: "Pregnancy AI",
    tagline: "AI maternity portraits, edits, videos, and future baby previews",
    description: "Pregnancy AI is a browser-based tool for expecting families and maternity creators. It generates maternity portraits in more than 40 styles from uploaded photos, offers AI photo editing and short AI videos, and produces a for-fun preview of a future baby's face. Visitors can try it free without a card before buying additional generation credits.",
    category: "image",
    tags: ["maternity photos","ai portraits","image generator","ai video","baby preview"],
    url: "https://pregnancyai.ai",
    pricing: "freemium",
    featured: false,
    logo: "🤰",
    domain: "pregnancyai.ai",
    pros: [
          "More than 40 maternity portrait styles",
          "Portraits, edits and short videos in one workflow",
          "Free to try with no card required",
          "Runs in the browser with no install"
    ],
    cons: [
          "Baby-face previews are entertainment, not a real prediction",
          "Requires uploading personal photos to a cloud service",
          "Additional generations require paid credits"
    ],
    useCases: [
          "Creating maternity portraits without booking a photo shoot",
          "Making a pregnancy announcement image or short video for social media",
          "Maternity content creator producing themed visuals quickly"
    ],
  },
  {
    slug: "pawcinema",
    name: "PawCinema",
    tagline: "Turn a cat or dog photo into personalized digital pet portrait artwork",
    description: "PawCinema is an AI pet-portrait service for cat and dog owners. You upload a photo of your pet, pick from a range of art styles such as watercolor and oil painting, and download a digital still portrait. A limited free trial is available, and further portraits use prepaid credits that do not expire rather than a subscription; no physical prints are shipped.",
    category: "image",
    tags: ["pet portraits","ai art","image generator","dogs","cats","credits"],
    url: "https://pawcinema.com/",
    pricing: "freemium",
    featured: false,
    logo: "🐾",
    domain: "pawcinema.com",
    pros: [
          "Dozens of art styles to choose from",
          "Prepaid credits with no subscription",
          "Limited free trial to test results first",
          "Simple upload-and-pick workflow"
    ],
    cons: [
          "Digital downloads only — no printed products",
          "Limited to cats and dogs",
          "Results depend on the quality of the source photo"
    ],
    useCases: [
          "Creating a stylized portrait of a pet as a gift",
          "Making artwork to print locally or use as a phone wallpaper",
          "Memorializing a pet from a favorite photo"
    ],
  },
  {
    slug: "cuekite",
    name: "CueKite",
    tagline: "Find what's worth building next",
    description: "CueKite helps founders, builders and small teams decide what to build next. You describe yourself or your team in a Profile, set up a Watcher for the kinds of opportunities you want, and CueKite matches Ideas to that context and turns a chosen one into a practical Plan. The emphasis is on current evidence, fit, constraints and cost; a free plan covers one watcher and one idea a week, with paid plans from $9 a month.",
    category: "research",
    tags: ["startup ideas","market research","idea validation","founders","opportunity discovery"],
    url: "https://cuekite.com/",
    pricing: "freemium",
    featured: false,
    logo: "🪁",
    domain: "cuekite.com",
    pros: [
          "Ideas are matched to your own skills, constraints and budget",
          "Watchers keep surfacing opportunities without manual searching",
          "Turns a chosen idea into a concrete plan",
          "Free tier to try it, with low-cost paid plans"
    ],
    cons: [
          "Free plan is limited to one watcher and one idea per week",
          "Idea quality depends on how well the profile and watcher are described",
          "Does not replace talking to customers to validate demand"
    ],
    useCases: [
          "Solo founder looking for a side project that fits their skills",
          "Small team scanning a niche for product opportunities each week",
          "Builder comparing several directions on fit and cost before committing"
    ],
  },
  {
    slug: "ai-tattoo-generator",
    name: "AI Tattoo Generator",
    tagline: "Free AI tattoo concepts to refine with an artist",
    description: "AI Tattoo Generator turns a written tattoo idea into a visual concept. You describe the design, choose a style, body placement and ink preference, and download the result to take to a tattoo artist. Free accounts can generate up to three designs a day, subject to shared capacity; it is a design-exploration tool, not a tattoo studio.",
    category: "image",
    tags: ["tattoo design","ai image generator","text to image","concept art","free"],
    url: "https://aitattoogenerator.com/",
    pricing: "free",
    featured: false,
    logo: "🖋️",
    domain: "aitattoogenerator.com",
    pros: [
          "Free to use with up to three designs per day",
          "Style, placement and ink options tailored to tattoos",
          "Downloadable concepts to share with an artist",
          "Simple prompt-based workflow with no design skills needed"
    ],
    cons: [
          "Requires a free account to generate",
          "Daily limit and shared capacity can restrict heavy use",
          "Output is a concept, not a stencil-ready design"
    ],
    useCases: [
          "Exploring style directions before booking a tattoo consultation",
          "Giving a tattoo artist a visual reference for a custom piece",
          "Comparing how one idea looks in different styles or placements"
    ],
  },
  {
    slug: "cherryshot",
    name: "CherryShot",
    tagline: "Turn one phone photo of a product into campaign-style photos and video ads",
    description: "CherryShot is an AI product-photography studio for e-commerce brands. Upload a single phone photo of a product, pick an aesthetic, and it stages model, pose, lighting and scene to return a cohesive set of campaign images, plus short video ads from the same upload. It also offers an API, an MCP server, white-label options for agencies and a Shopify integration, with paid plans starting around $10 a month after a handful of free shots.",
    category: "image",
    tags: ["product photography","ai images","ecommerce","video ads","shopify","api"],
    url: "https://cherryshot.ai",
    pricing: "freemium",
    featured: false,
    logo: "🍒",
    domain: "cherryshot.ai",
    pros: [
          "Generates a matched set of lifestyle images from one phone photo",
          "Video ads produced from the same product upload",
          "API, MCP server and Shopify integration for automated workflows",
          "Free starter shots with no card required"
    ],
    cons: [
          "Free allowance is only a few shots before a paid plan is needed",
          "AI-staged models and scenes still need a human check for product accuracy",
          "Young product with a short track record compared with established studios"
    ],
    useCases: [
          "DTC brand refreshing Meta and TikTok ad creative without booking a shoot",
          "Shopify merchant producing lifestyle images for a new product launch",
          "Agency generating white-label product visuals for multiple clients"
    ],
  },
  {
    slug: "ai-image-cleaner",
    name: "AI Image Cleaner",
    tagline: "Brush over unwanted objects, people, text or watermarks and let AI fill the background",
    description: "AI Image Cleaner is a browser-based photo cleanup tool built on AI inpainting. You upload a JPEG or PNG, brush over the object, person or text you want gone, and the tool fills the area to match the background, with a before/after preview before download. A few free cleans are available without an account, and signing in adds starter credits before paid credits are needed.",
    category: "image",
    tags: ["object removal","inpainting","photo editing","watermark removal","browser-based"],
    url: "https://ai-image-cleaner.com",
    pricing: "freemium",
    featured: false,
    logo: "🧽",
    domain: "ai-image-cleaner.com",
    pros: [
          "No software install — runs entirely in the browser",
          "Simple brush-and-clean workflow with before/after preview",
          "Free cleans available without creating an account",
          "Large images are resized automatically for reliable processing"
    ],
    cons: [
          "Free usage is limited to a small number of cleans",
          "Single-purpose tool without broader photo editing features",
          "Newer product with few independent reviews"
    ],
    useCases: [
          "Removing photobombers or clutter from travel photos",
          "Cleaning stray text or objects from product images",
          "Quick one-off retouching without opening a desktop editor"
    ],
  },
  {
    slug: "screenpipe",
    name: "Screenpipe",
    tagline: "Searchable memory of your screen and audio history that gives AI assistants context",
    description: "Screenpipe continuously captures screen text and audio on your computer and turns it into a searchable, local-first history. You can look up something you saw earlier, generate meeting notes and work summaries, or expose that context to AI assistants through a local REST API and MCP server. Raw captures stay on-device by default, though optional cloud AI, transcription and sync features can send data off the machine.",
    category: "productivity",
    tags: ["screen memory","local-first","mcp","meeting notes","source-available","ai context"],
    url: "https://screenpipe.com",
    pricing: "freemium",
    featured: false,
    logo: "📼",
    domain: "screenpipe.com",
    pros: [
          "Captured history is stored locally by default",
          "MCP server and REST API let assistants like Claude and Cursor query your history",
          "Covers all apps continuously rather than only meetings",
          "Source-available with public code and documentation on GitHub"
    ],
    cons: [
          "Continuous recording uses significant disk space",
          "Cloud AI, transcription and sync options send context off-device when enabled",
          "Setup and tuning are better suited to technical users"
    ],
    useCases: [
          "Finding a page, message or document you saw earlier but did not save",
          "Generating meeting notes and daily work summaries automatically",
          "Giving a coding or chat assistant context from your recent work"
    ],
  },
  {
    slug: "stylegen-ai",
    name: "StyleGen AI",
    tagline: "Try hairstyles, haircuts and hair colors on your own photo with AI",
    description: "StyleGen AI is a browser-based hairstyle simulator. You upload a clear portrait and preview different haircuts, styles and hair colors on your own face, with libraries covering women's, men's and kids' looks. It is a quick way to gather inspiration before a salon visit, though results are a visual approximation rather than a guarantee of how a cut will turn out.",
    category: "image",
    tags: ["hairstyle","virtual try-on","hair color","photo editing","beauty"],
    url: "https://stylegen.ai",
    pricing: "freemium",
    featured: false,
    logo: "💇",
    domain: "stylegen.ai",
    pros: [
          "Large library of hairstyles plus a range of hair colors",
          "Separate categories for women's, men's and kids' styles",
          "Works in the browser from a single uploaded portrait",
          "Free tier to test results before paying"
    ],
    cons: [
          "Results depend heavily on the quality and angle of the uploaded photo",
          "Previews approximate a look and may not match real hair texture",
          "Requires uploading a personal photo to a third-party service"
    ],
    useCases: [
          "Previewing a new haircut before a salon appointment",
          "Comparing hair colors side by side on your own photo",
          "Showing a stylist a reference image of the look you want"
    ],
  },
  {
    slug: "floorplanbot",
    name: "FloorPlanBot",
    tagline: "AI floor plan concepts from a text brief, with editing, templates, and converters",
    description: "FloorPlanBot generates top-down floor plan concepts from a written description of rooms and lets you refine them, edit an uploaded plan, or change a selected area with AI. Results export as PNG, PDF, or DXF, and free schematic templates and measurement converters work without signing in. The site is clear that outputs are concept drawings that need professional review before any construction.",
    category: "design",
    tags: ["floor-plans","home-design","renovation","ai-design","text-to-image"],
    url: "https://floorplanbot.com/",
    pricing: "freemium",
    featured: false,
    logo: "📐",
    domain: "floorplanbot.com",
    pros: [
          "Turns a plain-text room brief into a layout concept in seconds",
          "Can edit uploaded plans and regenerate only a selected area",
          "Exports to PNG, PDF, and DXF",
          "Free templates and measurement converters need no account"
    ],
    cons: [
          "Outputs are concept drawings, not construction-ready plans",
          "AI features require Google sign-in and consume credits",
          "Free allowance is small, so iteration quickly needs a paid pack or plan"
    ],
    useCases: [
          "Homeowners exploring layout options before hiring an architect",
          "Renovators sketching alternative room arrangements for a contractor",
          "Real estate agents and designers producing quick concept visuals"
    ],
  },
  {
    slug: "sayvocal",
    name: "SayVocal",
    tagline: "Compare AI voices on the same script and download MP3 voiceovers",
    description: "SayVocal is a browser-based text-to-speech tool for short-form video creators. It generates several voices from one script so you can compare them side by side, then download the best take as an MP3. The library covers more than 300 voices across 140-plus language locales, with a small daily free allowance and paid plans from $4.90 a month.",
    category: "video-audio",
    tags: ["text to speech","ai voice","voiceover","tiktok","mp3"],
    url: "https://sayvocal.com/",
    pricing: "freemium",
    featured: false,
    logo: "🗣️",
    domain: "sayvocal.com",
    pros: [
          "Side-by-side voice comparison from one script",
          "300+ voices across 140+ language locales",
          "Previews are available before signing up",
          "Low-cost entry plan at $4.90 a month"
    ],
    cons: [
          "Each render is capped at 1,000 characters",
          "Free plan is limited to three uses a day",
          "Downloading requires an account"
    ],
    useCases: [
          "Picking a voice for a TikTok or Reels script",
          "Producing quick voiceovers for short videos",
          "Testing how one script sounds in different languages"
    ],
  },
  {
    slug: "pepys",
    name: "Pepys",
    tagline: "Pay-as-you-go audio and video transcription with search, chat, API and MCP access",
    description: "Pepys turns audio and video into speaker-labelled, timestamped transcripts with automatic detection across more than 99 languages. You can search transcripts, ask questions in chat, summarize, translate and export. Pricing is pay-as-you-go from $0.85 per hour with credits that do not expire, and a REST API and MCP server connect it to developer workflows and AI assistants.",
    category: "video-audio",
    tags: ["transcription","speech to text","mcp","api","pay-as-you-go","meeting notes"],
    url: "https://pepys.co/",
    pricing: "freemium",
    featured: false,
    logo: "📝",
    domain: "pepys.co",
    pros: [
          "No subscription, and credits never expire",
          "60 free minutes with no card required",
          "Speaker labels and timestamps included",
          "REST API and MCP server for automation"
    ],
    cons: [
          "Accuracy varies with audio quality and language",
          "Audio must be uploaded to a cloud service",
          "Newer product with few independent reviews"
    ],
    useCases: [
          "Transcribing occasional interviews without a monthly plan",
          "Letting an AI assistant transcribe files through MCP",
          "Searching and questioning a library of recordings"
    ],
  },
  {
    slug: "my-season-hue",
    name: "My Season Hue",
    tagline: "AI color analysis that suggests two season palettes and lets you compare them",
    description: "My Season Hue helps people explore personal color palettes from one to three portraits. It explains temperature, value, chroma and contrast, then suggests two of twelve seasonal palettes with guidance on comparing them instead of claiming one exact answer. A separate virtual draping tool keeps the portrait in the browser, and an optional $29.99 report is based on a questionnaire.",
    category: "image",
    tags: ["color analysis","seasonal color","personal style","virtual draping","beauty"],
    url: "https://myseasonhue.com/ai-color-analysis",
    pricing: "freemium",
    featured: false,
    logo: "🎨",
    domain: "myseasonhue.com",
    pros: [
          "Free photo-based analysis",
          "Shows two candidates and explains the uncertainty",
          "Virtual draping keeps the photo in the browser",
          "Clear disclosure of how photos are processed"
    ],
    cons: [
          "AI analysis requires Google sign-in",
          "Analyzed photos are processed by Alibaba Cloud in Beijing",
          "Lighting and camera color can skew results"
    ],
    useCases: [
          "Narrowing down flattering clothing colors",
          "Comparing two likely palettes before paying for a consultation",
          "Exploring makeup or hair color directions"
    ],
  },
  {
    slug: "adhd-reading",
    name: "ADHD Reading",
    tagline: "Chrome extension with focus highlighting and typography presets for easier reading",
    description: "ADHD Reading is a Chrome extension that restyles web pages for people who find long text hard to stay with. It offers bolded word beginnings, semantic emphasis, focus highlighting and typography presets, with core modes free and fuller controls in a Pro tier. It is a reading aid rather than a treatment, and how much these formats help varies from person to person.",
    category: "productivity",
    tags: ["adhd","reading","chrome extension","focus","accessibility","typography"],
    url: "https://adhdreading.org/",
    pricing: "freemium",
    featured: false,
    logo: "📖",
    domain: "adhdreading.org",
    pros: [
          "Core reading modes are free",
          "Works on ordinary web pages in Chrome",
          "Several emphasis styles to try",
          "Adjustable typography presets"
    ],
    cons: [
          "Evidence that bolded-text reading improves comprehension is limited",
          "Full controls require Pro",
          "Chrome only"
    ],
    useCases: [
          "Staying focused on long articles",
          "Restyling dense documentation for easier scanning",
          "Testing which text format suits you"
    ],
  },
  {
    slug: "ai-manga-translator",
    name: "AI Manga Translator",
    tagline: "Translate manga pages and PDFs while keeping the original layout",
    description: "AI Manga Translator reads the text on uploaded manga pages, translates it and places the result back into the speech bubbles. It accepts JPG, PNG, WebP and PDF files. New accounts get 10 free credits, enough for one page, and further pages use credits from a subscription or pack, with failed jobs refunded.",
    category: "image",
    tags: ["manga translation","ocr","comics","image translation","pdf"],
    url: "https://aimangatranslator.app/",
    pricing: "freemium",
    featured: false,
    logo: "💬",
    domain: "aimangatranslator.app",
    pros: [
          "Places translated text back into speech bubbles",
          "Handles images and PDFs",
          "Credits refunded when a job fails",
          "No card required for the free credits"
    ],
    cons: [
          "Free credits cover only one page",
          "Machine translation can miss tone and wordplay",
          "Per-page credits add up for full volumes"
    ],
    useCases: [
          "Reading an untranslated manga page",
          "Producing a first-pass translation to edit",
          "Checking whether a series is worth translating in full"
    ],
  },
  {
    slug: "tunedgift",
    name: "TunedGift",
    tagline: "Personalized AI song gifts with a preview before you pay",
    description: "TunedGift turns a memory into a personalized AI-generated song for birthdays, anniversaries, weddings and similar occasions. You choose the recipient and occasion, shape the lyrics and style, and listen to a one-minute preview before deciding to buy. Finished songs start at $34.99, and no musical skill is needed.",
    category: "video-audio",
    tags: ["ai music","song gifts","personalized gifts","lyrics","occasions"],
    url: "https://tunedgift.com",
    pricing: "paid",
    featured: false,
    logo: "🎁",
    domain: "tunedgift.com",
    pros: [
          "Free preview before paying",
          "You can shape the lyrics and style",
          "One-off purchase rather than a subscription",
          "No musical skills required"
    ],
    cons: [
          "Costs more than making a song in a general AI music tool",
          "AI vocals can lack the nuance of a human singer",
          "Narrow focus on gifts"
    ],
    useCases: [
          "Anniversary gift built around a shared memory",
          "Birthday song for a family member",
          "Personal touch for a wedding or retirement party"
    ],
  },
  {
    slug: "text-remover",
    name: "Text Remover",
    tagline: "Remove text, objects and backgrounds from images with AI",
    description: "Text Remover is a browser tool that erases unwanted text from images and fills in the area behind it. You brush over what should go, and separate workflows handle objects, subtitles and backgrounds. The free plan allows ten edits a day, with faster priority plans from $29.90 for 30 days, and it should only be used on images you have the right to edit.",
    category: "image",
    tags: ["text removal","object removal","background removal","inpainting","photo editing"],
    url: "https://text-remover.org",
    pricing: "freemium",
    featured: false,
    logo: "🧼",
    domain: "text-remover.org",
    pros: [
          "Free plan with ten edits a day",
          "Brush mask gives control over what is removed",
          "Separate workflows for text, objects and backgrounds",
          "Works in the browser"
    ],
    cons: [
          "Paid plans are expensive for occasional use",
          "Free use is limited to five edits an hour",
          "Complex backgrounds may need retouching"
    ],
    useCases: [
          "Cleaning date stamps from your own photos",
          "Removing old text from a graphic before reuse",
          "Tidying product images for a listing"
    ],
  },
  {
    slug: "doc-translator",
    name: "Doc Translator",
    tagline: "Translate documents into 150+ languages while keeping their layout",
    description: "Doc Translator uses AI to translate whole files while trying to preserve layout, fonts and structure. It supports PDF, Word, PowerPoint, Excel, EPUB, images and subtitles across more than 150 languages. You can try it without signing up, and paid plans run from $4.90 to $19.90 a month on annual billing.",
    category: "productivity",
    tags: ["document translation","pdf translation","multilingual","office files","subtitles"],
    url: "https://www.doctranslator.io/",
    pricing: "freemium",
    featured: false,
    logo: "🌐",
    domain: "doctranslator.io",
    pros: [
          "Handles many file types, including EPUB and subtitles",
          "Keeps most of the original layout",
          "Free trial without signup",
          "Low starting price"
    ],
    cons: [
          "Lowest prices require annual billing",
          "Complex layouts can shift after translation",
          "Legal or medical documents still need a human translator"
    ],
    useCases: [
          "Translating a PDF report for a colleague",
          "Localizing a slide deck quickly",
          "Reading a foreign-language manual"
    ],
  },
  {
    slug: "promplify",
    name: "Promplify",
    tagline: "Open-source library for organizing, versioning and reusing AI prompts",
    description: "Promplify is an open-source prompt manager for people who reuse prompts across ChatGPT, Claude and Gemini. It stores prompts as templates with categories, tags, variables and version history, and a REST API can retrieve a pinned version for use in an app. The code is on GitHub under an MIT license, so teams can host it themselves.",
    category: "productivity",
    tags: ["prompt management","prompt library","open source","self-hosted","version history"],
    url: "https://promplify.com/",
    pricing: "free",
    featured: false,
    logo: "🗃️",
    domain: "promplify.com",
    pros: [
          "Open source under an MIT license",
          "Version history for each prompt",
          "Variables make templates reusable",
          "REST API for fetching pinned prompt versions"
    ],
    cons: [
          "Homepage gives little detail on hosted limits",
          "Self-hosting requires a Supabase setup",
          "Small project with few independent reviews"
    ],
    useCases: [
          "Keeping a shared prompt library for a team",
          "Tracking changes to a prompt used in production",
          "Reusing one template with different inputs"
    ],
  },
  {
    slug: "langpdf",
    name: "LangPDF",
    tagline: "Translate PDFs between English, Japanese and Chinese with the layout intact",
    description: "LangPDF translates PDFs while keeping the original page layout, and can produce a side-by-side bilingual copy. It covers English, Japanese and Chinese, with exports to Markdown, Excel and CSV. The free plan includes 20 pages a month with a small footer mark, and Pro costs $9.90 a month or $79 a year for 500 pages a month.",
    category: "productivity",
    tags: ["pdf translation","bilingual pdf","japanese","chinese","document translation"],
    url: "https://www.langpdf.com/",
    pricing: "freemium",
    featured: false,
    logo: "🈯",
    domain: "langpdf.com",
    pros: [
          "Keeps the original page layout",
          "Side-by-side bilingual output",
          "Free plan with 20 pages a month",
          "One-time page packs that do not expire"
    ],
    cons: [
          "Free exports carry a footer mark",
          "Limited to English, Japanese and Chinese",
          "Glossaries require the Pro plan"
    ],
    useCases: [
          "Reading a Japanese report in English beside the original",
          "Translating a contract draft for internal review",
          "Pulling tables from a foreign-language PDF into Excel"
    ],
  },
  {
    slug: "foxifill",
    name: "FoxiFill",
    tagline: "Free Chrome extension that drafts form answers with AI for you to review",
    description: "FoxiFill is a free, open-source Chrome extension for repetitive web forms. It captures the fields on a page, prepares an AI-ready prompt using context you supply, and shows suggested values for you to check before anything is filled in. It is an early project with a very small user base, so try it on low-stakes forms first.",
    category: "productivity",
    tags: ["form filling","chrome extension","autofill","open source","job applications"],
    url: "https://foxifill.com/",
    pricing: "free",
    featured: false,
    logo: "🦊",
    domain: "foxifill.com",
    pros: [
          "Free and open source",
          "Suggestions are reviewed before filling",
          "Uses your own context documents",
          "Developer states that no user data is collected"
    ],
    cons: [
          "Very few users and reviews so far",
          "Chrome extension only",
          "AI suggestions still need careful checking"
    ],
    useCases: [
          "Filling in similar job application forms",
          "Answering repeated vendor questionnaires",
          "Drafting responses for a long Google Form"
    ],
  },
  {
    slug: "manga-ai",
    name: "Manga AI",
    tagline: "Turn a story or script into editable manga pages with recurring characters",
    description: "Manga AI converts a written story into manga pages with panels, dialogue and speech bubbles that stay editable afterward. Character profiles help keep faces and outfits consistent between pages, and finished work exports as PNG or a long strip. Projects and characters are free to set up, but image generation uses credits, with plans from $9 a month.",
    category: "image",
    tags: ["manga","comics","ai art","storytelling","character consistency"],
    url: "https://mangaai.me",
    pricing: "freemium",
    featured: false,
    logo: "📖",
    domain: "mangaai.me",
    pros: [
          "Panels and dialogue stay editable",
          "Character profiles for consistency",
          "Exports pages or a long strip",
          "Published content policy"
    ],
    cons: [
          "Image generation requires credits",
          "No clear free generation allowance",
          "Refunds are reviewed case by case"
    ],
    useCases: [
          "Writer turning a short story into a manga draft",
          "Artist testing page layouts before drawing",
          "Creator making a vertical strip for social media"
    ],
  },
  {
    slug: "tryink",
    name: "TryInk",
    tagline: "Preview a tattoo on a photo of your own body before you book",
    description: "TryInk places a tattoo design on a photo of your body so you can judge size, angle and position before an appointment. You can upload your own design or pick from a gallery of about 190, and wrap it around a limb. The first preview and a standard-size download are free, while full-resolution files use credits from one-time packs starting at $5.",
    category: "image",
    tags: ["tattoo","virtual try-on","body photo","design preview","ai image"],
    url: "https://tryink.me/",
    pricing: "freemium",
    featured: false,
    logo: "🖋️",
    domain: "tryink.me",
    pros: [
          "First preview needs no account",
          "Works with your own design",
          "Limb-wrap placement as well as flat",
          "One-time credit packs, no subscription"
    ],
    cons: [
          "Full-resolution files cost credits",
          "Credits are generally not refundable",
          "A preview cannot show how a tattoo heals or ages"
    ],
    useCases: [
          "Choosing between two sizes on a forearm",
          "Showing an artist the placement you want",
          "Testing a design before paying a deposit"
    ],
  },
  {
    slug: "citepod",
    name: "CitePod",
    tagline: "Turn pasted study notes into a short two-voice audio recap with sources",
    description: "CitePod turns 150 to 1,500 words of study notes into a 60 to 90 second conversation between two AI voices. Each preview comes with a transcript linked to your notes, a report on which topics were covered or missed, and recall questions. The preview is free without signup, but a full-length version has not launched yet.",
    category: "video-audio",
    tags: ["study tools","ai podcast","text to speech","recall questions","students"],
    url: "https://citepod.com/",
    pricing: "free",
    featured: false,
    logo: "🎓",
    domain: "citepod.com",
    pros: [
          "Free with no signup",
          "Transcript links back to your notes",
          "Shows which topics were missed",
          "Notes and audio are deleted after 24 hours"
    ],
    cons: [
          "Audio is limited to about 90 seconds",
          "No PDF upload",
          "Full-length version is not available yet"
    ],
    useCases: [
          "Reviewing one lecture topic on a walk",
          "Checking recall before a quiz",
          "Testing whether audio review suits you"
    ],
  },
  {
    slug: "story-chest",
    name: "Story Chest",
    tagline: "Create an illustrated children's story from a photo, with a free preview",
    description: "Story Chest makes an eight-page illustrated story starring a child, based on an uploaded photo. You choose from six themes and five art styles, and can include up to four characters. The cover and first three pages are free to preview, and the full book with a printable PDF costs a one-time $9.99.",
    category: "image",
    tags: ["children's books","personalized story","ai illustration","printable pdf","gifts"],
    url: "https://storychest.ai/",
    pricing: "freemium",
    featured: false,
    logo: "🧸",
    domain: "storychest.ai",
    pros: [
          "Preview needs no account or card",
          "One-time price per book",
          "Up to four characters in a story",
          "Printable PDF included"
    ],
    cons: [
          "No printed book is shipped",
          "Outside providers process the child's photo, so read the privacy policy first",
          "Downloaded PDFs are normally not refundable"
    ],
    useCases: [
          "Making a birthday story for a child",
          "Creating a bedtime book with siblings as characters",
          "Printing a small keepsake at home"
    ],
  },
  {
    slug: "chatwithbook-ai",
    name: "ChatWithBook.ai",
    tagline: "Upload a book as PDF or EPUB and ask questions grounded in its text",
    description: "ChatWithBook.ai lets you upload a PDF or EPUB and ask questions answered from the text. You can choose a scholarly, question-led or author-style voice, and several classics are ready to try without uploading anything. The free plan includes three book slots and 20 messages a day, and Pro costs $9.99 a month.",
    category: "research",
    tags: ["chat with pdf","epub","books","study tools","reading"],
    url: "https://chatwithbook.ai/",
    pricing: "freemium",
    featured: false,
    logo: "📕",
    domain: "chatwithbook.ai",
    pros: [
          "Reads both PDF and EPUB files",
          "Free plan with three book slots",
          "Preset classics to try first",
          "Several answer styles"
    ],
    cons: [
          "Author-style replies are AI imitations, not the author's words",
          "Free plan is limited to 20 messages a day",
          "Usage and rating claims on the site are not verifiable"
    ],
    useCases: [
          "Student reviewing the themes of a novel",
          "Reader finding a passage in a long book",
          "Book club preparing discussion questions"
    ],
  },
  {
    slug: "ai-slop-detector",
    name: "AI Slop Detector",
    tagline: "Free browser check for phrases and patterns that make writing sound like AI",
    description: "AI Slop Detector scores pasted text for habits common in AI writing, such as template phrases, repeated openers, heavy dash use and uniform sentence rhythm. It runs in the browser, and the site says nothing is uploaded. For images it offers a checklist of visual clues to inspect yourself, not an automatic verdict.",
    category: "writing",
    tags: ["ai detection","writing check","editing","browser-based","free tool"],
    url: "https://aislopdetector.net/",
    pricing: "free",
    featured: false,
    logo: "🧹",
    domain: "aislopdetector.net",
    pros: [
          "Free with no stated limits",
          "Text stays in the browser",
          "Points to specific patterns you can edit",
          "Says its score is evidence, not proof"
    ],
    cons: [
          "Rule-based scoring can flag human writing",
          "Image check is a manual checklist",
          "Should not be used to accuse someone of using AI"
    ],
    useCases: [
          "Editing a draft that sounds generic",
          "Checking blog copy before publishing",
          "Learning which phrases to avoid"
    ],
  },
  {
    slug: "waveroom-mastering",
    name: "Waveroom Mastering",
    tagline: "Online audio mastering with before-and-after comparison and a vocal remover",
    description: "Waveroom Mastering prepares finished mixes for release in the browser. You upload a track, choose a natural, warm or loud preset, adjust the result and compare it with the original while watching loudness and peak levels. New accounts get one full master free, then pay $3.99 per track or $12 a month for unlimited use.",
    category: "video-audio",
    tags: ["audio mastering","vocal remover","music production","loudness","independent artists"],
    url: "https://waveroommastering.com",
    pricing: "freemium",
    featured: false,
    logo: "🎚️",
    domain: "waveroommastering.com",
    pros: [
          "First full master is free",
          "Pay per track or by subscription",
          "Compare the result with the original",
          "Accepts WAV, MP3, FLAC and AIFF"
    ],
    cons: [
          "Previews without an account are limited to 45 seconds",
          "Finished files are stored for a limited time on the one-track pass",
          "Cannot fix problems in a poor mix"
    ],
    useCases: [
          "Independent artist preparing a single",
          "Producer checking how a mix sounds when louder",
          "Making an instrumental for practice"
    ],
  },
  {
    slug: "ai-agent-skills",
    name: "AI Agent Skills",
    tagline: "Searchable directory of open-source skills for Claude, Codex and other AI agents",
    description: "AI Agent Skills is a community directory for finding skill packages that extend AI agents such as Claude and Codex. It lists thousands of open-source skills by category, with install commands and links to the source on GitHub. The site is independent of Anthropic and OpenAI, and you should read a skill's code before installing it.",
    category: "coding",
    tags: ["agent skills","claude","codex","open source","directory"],
    url: "https://aiagentskills.net/",
    pricing: "free",
    featured: false,
    logo: "🧠",
    domain: "aiagentskills.net",
    pros: [
          "Free to browse",
          "Links to each skill's source code",
          "Search and category filters",
          "Copy-ready install commands"
    ],
    cons: [
          "Review process for skills is not explained in detail",
          "Third-party skills can carry security risks",
          "Quality varies across a very large catalog"
    ],
    useCases: [
          "Finding a skill for a coding workflow",
          "Comparing several skills for the same task",
          "Seeing how other developers write skills"
    ],
  },
  {
    slug: "nextlerai-publisher",
    name: "NextlerAI Publisher",
    tagline: "WordPress plugin for AI research, long-form drafting, SEO metadata and scheduling",
    description: "NextlerAI Publisher is a WordPress plugin that researches topics, drafts articles of 1,000 to 10,000 words, and adds SEO metadata, links and images. Posts can be saved as drafts, sent for review or published on a schedule. You connect your own OpenAI, Gemini, Claude or Grok key, so AI usage is billed separately from the annual or lifetime licence.",
    category: "marketing",
    tags: ["wordpress plugin","ai writing","seo","content automation","scheduling"],
    url: "https://nextlerai.com/product/nextlerai-publisher/",
    pricing: "paid",
    featured: false,
    logo: "📰",
    domain: "nextlerai.com",
    pros: [
          "Works with several AI providers through your own keys",
          "Supports Yoast, Rank Math, SEOPress and AIOSEO",
          "Drafts can be held for review",
          "Lifetime licence available as well as annual"
    ],
    cons: [
          "AI provider costs are extra",
          "Unreviewed bulk publishing can hurt quality and search visibility",
          "Few independent reviews"
    ],
    useCases: [
          "Site owner drafting articles inside WordPress",
          "Agency scheduling posts across client sites",
          "Multilingual site using WPML or Polylang"
    ],
  },
  {
    slug: "beadpattern",
    name: "BeadPattern",
    tagline: "Turn photos or text into Perler, Hama and Artkal bead patterns",
    description: "BeadPattern converts a photo or text prompt into a fuse bead chart with color codes, bead counts and a printable file. It supports Perler, Hama and Artkal palettes, among others. Photo conversion is free with a watermark, while AI generation runs on paid credits.",
    category: "image",
    tags: ["bead patterns","perler beads","hama beads","crafts","photo to pattern"],
    url: "https://beadpattern.net/",
    pricing: "freemium",
    featured: false,
    logo: "🧩",
    domain: "beadpattern.net",
    pros: [
          "Photo conversion is free without a login",
          "Matches colors to real bead brands",
          "Includes bead counts for shopping",
          "Printable PDF and PNG output"
    ],
    cons: [
          "Free downloads carry a watermark",
          "AI generation costs credits",
          "Prices differ between pages on the site"
    ],
    useCases: [
          "Making a bead portrait from a pet photo",
          "Planning a classroom craft project",
          "Working out how many beads to buy"
    ],
  },
  {
    slug: "digibouquet-ai",
    name: "DigiBouquet AI",
    tagline: "Build or generate a digital bouquet with a note and share it as a link",
    description: "DigiBouquet AI lets you arrange a virtual bouquet by hand or generate one from a prompt, then add a note and share it as a link or PNG. The manual builder is free, and recipients do not need an app. AI bouquets use one-time credit packs starting at $0.99, with no subscription.",
    category: "image",
    tags: ["digital flowers","ecards","ai gifts","greeting cards","image generator"],
    url: "https://digibouquetai.com/",
    pricing: "freemium",
    featured: false,
    logo: "💐",
    domain: "digibouquetai.com",
    pros: [
          "Manual builder is free without an account",
          "Recipients open a link, with no app needed",
          "One-time credit packs instead of a subscription",
          "Credits do not expire"
    ],
    cons: [
          "AI images made with free credits are watermarked",
          "The pricing page says it is all free, but AI generation is paid",
          "Digital only, with no real flowers delivered"
    ],
    useCases: [
          "Sending a last-minute birthday greeting",
          "Sharing a sympathy note from far away",
          "Adding a small surprise to a message"
    ],
  },
  {
    slug: "facialharmonyai",
    name: "FacialHarmonyAI",
    tagline: "Facial proportion analysis from one photo, with a free preview",
    description: "FacialHarmonyAI measures facial proportions and symmetry from a single frontal photo. The company says analysis starts in the browser and that the photo is stored only if you opt in, although the measurements behind your report are kept until you delete them. A preview is free, the full report is a one-time purchase, and the results are not medical advice.",
    category: "image",
    tags: ["face analysis","facial symmetry","proportions","photo analysis","one-time purchase"],
    url: "https://facialharmonyai.com/",
    pricing: "freemium",
    featured: false,
    logo: "📏",
    domain: "facialharmonyai.com",
    pros: [
          "Free preview before paying",
          "One-time report instead of a subscription",
          "Photo storage is opt-in, according to its privacy policy",
          "Reports can be deleted"
    ],
    cons: [
          "Report price is shown as both $5.99 and $9.99 on different pages",
          "Attractiveness and harmony scores are subjective",
          "Facial measurements are kept until you delete the report"
    ],
    useCases: [
          "Exploring facial proportions out of curiosity",
          "Choosing hairstyles or glasses",
          "Seeing how photo angle changes measurements"
    ],
  },
  {
    slug: "jobfinder-ai",
    name: "jobfinder-ai",
    tagline: "Finds matching jobs and emails the hiring manager from your own inbox",
    description: "jobfinder-ai ranks open roles against your profile, looks for the hiring manager behind each one, and writes a tailored email that goes out from your own inbox. It also handles follow-ups. Usage is prepaid with a $5 top-up instead of a subscription, but check at checkout how credits are counted, because the site's pages describe it differently.",
    category: "productivity",
    tags: ["job search","cold email","hiring managers","career","outreach"],
    url: "https://www.jobfinder-ai.com",
    pricing: "paid",
    featured: false,
    logo: "📬",
    domain: "jobfinder-ai.com",
    pros: [
          "Contacts a person instead of only an application portal",
          "Emails come from your own inbox",
          "Low prepaid cost to try",
          "Schedules follow-ups"
    ],
    cons: [
          "Needs access to your email account",
          "Descriptions of how credits work are inconsistent",
          "Unsolicited emails do not suit every employer"
    ],
    useCases: [
          "Job seeker who hears nothing back from application portals",
          "Candidate contacting startups directly",
          "Keeping track of follow-ups across many roles"
    ],
  },
  {
    slug: "ocmaker-ai",
    name: "OCMaker AI",
    tagline: "Create original anime characters, then turn them into images, comics and video",
    description: "OCMaker AI is a creation suite for original anime-style characters, with tools for images, video, manga and storyboards. New accounts get 20 one-time credits, but free images are watermarked, public and limited to personal use. Paid plans add private generation and commercial use, and its terms prohibit explicit content.",
    category: "image",
    tags: ["anime","character creator","ai art","manga","ai video","storyboards"],
    url: "https://www.ocmaker.ai/",
    pricing: "freemium",
    featured: false,
    logo: "🎭",
    domain: "ocmaker.ai",
    pros: [
          "Covers images, video and comics in one place",
          "Free credits to try it",
          "Some simple generators need no sign-up",
          "Paid plans include commercial use"
    ],
    cons: [
          "Free creations are public and watermarked",
          "Subscription credits reset each month",
          "Some generators are based on existing franchises, so check rights before selling the results"
    ],
    useCases: [
          "Designing a character for a story or game",
          "Making a short comic with a recurring character",
          "Sketching a storyboard before animating"
    ],
  },
  {
    slug: "rewords-ai",
    name: "ReWords AI",
    tagline: "Change the words inside a finished image while matching the original style",
    description: "ReWords AI replaces text that is already part of an image, such as a poster, label or screenshot. You select the text, type the new wording, and it tries to match the original font, color and background. New users get one free edit after signing in, and a standard image then costs 10 credits.",
    category: "image",
    tags: ["image text editor","text replacement","photo editing","posters","product labels"],
    url: "https://rewordsai.app/",
    pricing: "freemium",
    featured: false,
    logo: "🔤",
    domain: "rewordsai.app",
    pros: [
          "Edits the text itself instead of adding an overlay",
          "No design software needed",
          "One free edit to test the quality",
          "Credit packs as well as subscriptions"
    ],
    cons: [
          "Results vary with complex fonts and backgrounds",
          "Larger exports use more credits",
          "Should not be used to alter documents or mislead people"
    ],
    useCases: [
          "Fixing a spelling mistake in an AI-generated image",
          "Updating the date on an event poster",
          "Translating the wording on your own graphic"
    ],
  },
  {
    slug: "productshot-ai",
    name: "ProductShot AI",
    tagline: "Create listing photos and lifestyle scenes from one product image",
    description: "ProductShot AI turns a single product photo into white-background shots, lifestyle scenes, infographics and ad images. Its Product Lock feature is designed to keep the shape, color and label consistent, although you should still check packaging text before publishing. Each image costs 10 credits, and monthly plans start at $19.90.",
    category: "image",
    tags: ["product photography","ecommerce","listing images","ai images","ad creative"],
    url: "https://productshotai.app/",
    pricing: "freemium",
    featured: false,
    logo: "📦",
    domain: "productshotai.app",
    pros: [
          "Covers several listing image types",
          "Product Lock aims to keep the product accurate",
          "Free background removal and compression tools",
          "Annual plans cost about half the monthly rate"
    ],
    cons: [
          "Free credits cover only one or two images",
          "Small label text can still change",
          "Similar name to the separate ProductShots.ai"
    ],
    useCases: [
          "Marketplace seller preparing a new listing",
          "Small brand testing ad images",
          "Replacing a cluttered background with a clean one"
    ],
  },
  {
    slug: "htmlslides",
    name: "HtmlSlides",
    tagline: "Create and share interactive presentations that run in the browser",
    description: "HtmlSlides makes presentations as HTML decks that you can play in a browser, share by link or embed on a website. You can start from a template or have an AI agent write the deck. The free plan includes 50 MB of storage, and Pro, listed at $9.90 a month, adds text editing, Speaker Mode and video export.",
    category: "design",
    tags: ["ai presentations","html slides","slide decks","templates","embedding"],
    url: "https://www.htmlslides.ai",
    pricing: "freemium",
    featured: false,
    logo: "🖥️",
    domain: "htmlslides.ai",
    pros: [
          "Viewers need only a browser",
          "Decks can be embedded on a website",
          "Free plan includes sharing",
          "Low-cost Pro plan"
    ],
    cons: [
          "Editing text in saved decks requires Pro",
          "Free storage is limited to 50 MB",
          "We could not confirm PowerPoint export"
    ],
    useCases: [
          "Embedding a pitch deck on a website",
          "Teacher sharing an interactive lesson by link",
          "Turning written notes into a short presentation"
    ],
  },
  {
    slug: "plansmith",
    name: "PlanSmith",
    tagline: "Planning files that help AI coding agents scope a business app",
    description: "PlanSmith sells sets of Markdown files that guide AI coding agents through planning a specific type of software, such as a job board or online store. The agent uses them to ask questions and produce a build specification in AGENTS.md or CLAUDE.md. Each planner is a one-time $49 and works with Claude Code, Cursor and Codex, but it does not write the app for you.",
    category: "coding",
    tags: ["ai coding","specifications","agents.md","claude code","planning"],
    url: "https://plansmith.io/",
    pricing: "paid",
    featured: false,
    logo: "📐",
    domain: "plansmith.io",
    pros: [
          "One-time price with future updates included",
          "Works with several coding agents",
          "Helps decide what to leave out",
          "Plain Markdown files are easy to edit"
    ],
    cons: [
          "Covers a limited set of markets",
          "Each planner is bought separately",
          "We found no independent reviews"
    ],
    useCases: [
          "Founder scoping a first version of an app",
          "Developer starting a client project",
          "Turning a rough idea into a build plan"
    ],
  },
  {
    slug: "jpg2excel",
    name: "JPG2Excel",
    tagline: "Convert pictures of tables into editable Excel or CSV files",
    description: "JPG2Excel uses OCR to read tables in photos, scans and screenshots and turn them into XLSX, XLS or CSV files. You can preview the result before downloading, although merged cells and unusual layouts may need fixing by hand. Free use covers two single-image conversions a day, so check amounts and dates against the original before relying on them.",
    category: "productivity",
    tags: ["ocr","image to excel","table extraction","spreadsheets","csv"],
    url: "https://jpg2excel.app",
    pricing: "freemium",
    featured: false,
    logo: "📊",
    domain: "jpg2excel.app",
    pros: [
          "Exports XLSX, XLS and CSV",
          "Preview before download",
          "Keeps rows and columns editable",
          "Free daily conversions"
    ],
    cons: [
          "Free use is limited to two images a day",
          "Complex tables need manual cleanup",
          "Images are processed on a server"
    ],
    useCases: [
          "Turning a photographed worksheet into a spreadsheet",
          "Reusing a table from a screenshot",
          "Digitizing a printed price list"
    ],
  },
  {
    slug: "wedwow",
    name: "WedWow",
    tagline: "Create AI wedding portraits from couple photos on iPhone",
    description: "WedWow is an iPhone app that turns one to four couple photos into wedding portrait concepts in cinematic, destination and editorial styles. It suits planning, invitations or a brief for your photographer. Each image uses credits, from 2 for a preview to 34 for print quality, and the likeness depends on the photos you upload.",
    category: "image",
    tags: ["wedding photos","ai portraits","couples","iphone app","credits"],
    url: "https://wedwow.tepesoft.com",
    pricing: "freemium",
    featured: false,
    logo: "💍",
    domain: "wedwow.tepesoft.com",
    pros: [
          "Low-credit previews before a print-quality image",
          "Several wedding styles",
          "Can guide dress and scene changes",
          "Useful as a visual brief for a photographer"
    ],
    cons: [
          "iPhone only",
          "Print-quality images use far more credits",
          "Not a replacement for real wedding photos"
    ],
    useCases: [
          "Couple exploring wedding styles",
          "Making a save-the-date image",
          "Showing a photographer the mood you want"
    ],
  },
  {
    slug: "ideahunter",
    name: "IdeaHunter",
    tagline: "Find app and micro-SaaS ideas backed by public demand signals",
    description: "IdeaHunter helps solo founders look for product ideas in public complaints, feature requests, job posts and app reviews. Each idea comes with evidence, a suggested first version and ways to test it. A third-party listing shows a free plan with three full ideas a week and Pro at $9.99 a month, so confirm the current price on the site.",
    category: "research",
    tags: ["startup ideas","micro-saas","idea validation","market research","indie hackers"],
    url: "https://ideahunter.today",
    pricing: "freemium",
    featured: false,
    logo: "💡",
    domain: "ideahunter.today",
    pros: [
          "Ideas link back to signs of demand",
          "Suggests a small first version to build",
          "Free plan to try",
          "Low-cost Pro plan"
    ],
    cons: [
          "Public signals do not prove people will pay",
          "Other users may see the same ideas",
          "We found no independent reviews"
    ],
    useCases: [
          "Developer looking for a side project",
          "Founder comparing several niches",
          "Collecting evidence before talking to customers"
    ],
  },
  {
    slug: "ai-img-editor",
    name: "AI Image Editor",
    tagline: "Edit and generate images or short videos with several AI models",
    description: "AI Image Editor is a browser workspace for changing photos with written instructions, generating images and making short videos. It offers several third-party models, each with its own credit cost. Image compression is free and runs on your device, while most AI work needs a monthly plan or credit pack.",
    category: "image",
    tags: ["ai image editor","image generation","ai video","multi-model","credits"],
    url: "https://ai-img-editor.com",
    pricing: "freemium",
    featured: false,
    logo: "🖌️",
    domain: "ai-img-editor.com",
    pros: [
          "Several image and video models in one account",
          "Shows credit costs by model",
          "Free image compressor",
          "Credit packs do not reset each month"
    ],
    cons: [
          "Every revision can use more credits",
          "Subscription credits do not roll over",
          "Trial allowance varies by account"
    ],
    useCases: [
          "Changing one detail in a product photo",
          "Making a T-shirt mockup",
          "Comparing models on the same idea"
    ],
  },
  {
    slug: "utilmesh",
    name: "UtilMesh",
    tagline: "Free AI image and video tools plus everyday file utilities, with no login",
    description: "UtilMesh offers free browser tools for making AI images and videos, creating favicons, resizing images and working with documents. It also publishes AI API price comparisons. The free AI image options send prompts to outside services where results may be public, so do not enter private information.",
    category: "image",
    tags: ["free ai image generator","ai video","favicon generator","image tools","free tool"],
    url: "https://utilmesh.com/topics/free-ai-image-and-video-tools",
    pricing: "free",
    featured: false,
    logo: "🕸️",
    domain: "utilmesh.com",
    pros: [
          "Many tools need no login or API key",
          "AI and file tools in one place",
          "Privacy policy explains where prompts go",
          "Free to use"
    ],
    cons: [
          "Prompts and images may be shared publicly",
          "Quality and speed depend on outside services",
          "Usage limits are not clearly stated"
    ],
    useCases: [
          "Trying AI images without an account",
          "Making a favicon for a new site",
          "Resizing a batch of images"
    ],
  },
  {
    slug: "readgzh",
    name: "ReadGZH",
    tagline: "Turn WeChat articles into clean text for you or your AI assistant",
    description: "ReadGZH converts articles from WeChat Official Accounts into readable text or Markdown, which many AI tools cannot open directly. You can use it on the web, through an API or as an MCP server for Claude and Cursor. New articles cost credits, with a small daily free allowance and plans from 9 yuan a month, while articles already saved in its cache are free. The site is mainly in Chinese.",
    category: "research",
    tags: ["wechat","mcp","article reader","chinese content","api"],
    url: "https://readgzh.site/",
    pricing: "freemium",
    featured: false,
    logo: "📰",
    domain: "readgzh.site",
    pros: [
          "Works with Claude and Cursor through MCP",
          "Cached articles do not use credits",
          "Low starting price",
          "Web and API access"
    ],
    cons: [
          "Website is mainly in Chinese",
          "Free credits must be claimed daily",
          "Articles belong to their authors, so check before republishing"
    ],
    useCases: [
          "Researcher following Chinese industry news",
          "Asking an AI assistant to summarize a WeChat article",
          "Saving articles as Markdown notes"
    ],
  },
];
