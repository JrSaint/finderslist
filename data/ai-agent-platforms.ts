export type AIAgentsCategory = "agent-frameworks" | "workflow-builders" | "chatbot-platforms" | "autonomous-agents" | "enterprise-ai";

export interface AIAgentsTool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: AIAgentsCategory;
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

export const AI_AGENTS_CATEGORIES: Record<AIAgentsCategory, { label: string; emoji: string; description: string; gradient: string; guide?: string }> = {
  "agent-frameworks": { label: "Agent Frameworks", emoji: "🧱", description: "Open-source libraries and SDKs for building custom AI agents from scratch.", gradient: "from-indigo-600/30 to-violet-800/40", guide: "Agent frameworks are open-source libraries and SDKs that give developers full control over how AI agents reason, use tools, and chain actions together. They are best for engineering teams that need custom agent logic, want to avoid vendor lock-in, or must integrate agents deeply into existing infrastructure. Evaluate the framework's LLM provider flexibility, community activity, documentation quality, and whether it supports the tool-calling and memory patterns your use case requires." },
  "workflow-builders": { label: "Workflow & Automation", emoji: "⚡", description: "Visual platforms for creating multi-step AI workflows without deep coding.", gradient: "from-purple-600/30 to-fuchsia-800/40", guide: "Workflow and automation builders let you create multi-step AI-powered processes using drag-and-drop visual interfaces, making agent capabilities accessible without heavy coding. They are ideal for operations teams, business analysts, and developers who want to prototype AI workflows quickly. Look for platforms with robust connector libraries to your existing tools, conditional logic branching, error handling, and the ability to incorporate human approval steps into automated workflows." },
  "chatbot-platforms": { label: "Chatbot Platforms", emoji: "💬", description: "Tools for deploying conversational AI agents on websites, apps, and messaging.", gradient: "from-blue-600/30 to-indigo-800/40", guide: "Chatbot platforms enable businesses to deploy AI-powered conversational agents across websites, mobile apps, and messaging channels like WhatsApp and Slack. They serve customer support teams, sales organizations, and anyone who needs to handle high volumes of repetitive queries automatically. Prioritize platforms that let you train the bot on your own knowledge base, support seamless handoff to human agents, and provide analytics on conversation quality and resolution rates." },
  "autonomous-agents": { label: "Autonomous Agents", emoji: "🤖", description: "Self-directed AI agents that plan, reason, and execute multi-step tasks.", gradient: "from-green-600/30 to-emerald-800/40", guide: "Autonomous agents go beyond simple chatbots by independently planning, reasoning through complex problems, and executing multi-step tasks with minimal human guidance. They are best suited for research-heavy tasks, data analysis pipelines, and workflows where the agent needs to adapt its approach based on intermediate results. Evaluate how the agent handles failures and edge cases, what guardrails exist to prevent runaway actions, and whether you can set cost and action limits." },
  "enterprise-ai": { label: "Enterprise AI Platforms", emoji: "🏢", description: "Full-stack enterprise platforms for deploying AI agents at scale.", gradient: "from-slate-600/30 to-zinc-800/40", guide: "Enterprise AI platforms provide full-stack infrastructure for deploying, managing, and monitoring AI agents across an organization at scale, with built-in governance and security controls. They serve IT leaders and AI teams at mid-to-large companies that need centralized model management, role-based access, and compliance-ready audit trails. Assess the platform's SSO integration, data residency options, fine-tuning capabilities, and whether it supports deploying agents across multiple departments with different security requirements." },
};

export const AI_AGENTS_EDITORIAL = {
  title: "How to Choose the Right AI Agent Platform in 2026",
  intro: `AI agent platforms enable developers and businesses to build autonomous systems that can reason, plan, and execute multi-step tasks using large language models. Unlike simple chatbots that respond to single prompts, agents maintain context across interactions, use tools and APIs, and make decisions about how to accomplish complex goals with minimal human intervention.\n\nThe landscape splits into several tiers: open-source frameworks like LangChain and CrewAI for developers building custom agents, no-code workflow platforms for business users automating processes, and enterprise platforms for deploying agents at scale with governance and security controls. Your choice depends heavily on whether you have engineering resources to build custom solutions or need turnkey automation.\n\nThis space is evolving rapidly — platforms that were cutting-edge six months ago may already be outdated. Prioritize tools with active communities, frequent releases, and flexible architectures that won't lock you into a single LLM provider. The best agent platforms let you swap models, add custom tools, and maintain full observability over what your agents are doing and why.`,
  buyerGuide: [
    "Model flexibility — avoid platforms locked to a single LLM provider; the best tools let you use OpenAI, Anthropic, open-source models, or your own fine-tuned models interchangeably.",
    "Observability and debugging — agents make autonomous decisions that can go wrong, so built-in tracing, logging, and evaluation tools are essential for understanding agent behavior and catching failures.",
    "Tool and API integration — agents are only as useful as the tools they can access; evaluate how easily the platform connects to your existing APIs, databases, and third-party services.",
    "Memory and state management — effective agents need persistent memory across sessions, conversation context windows, and the ability to store and retrieve relevant information from previous interactions.",
    "Production readiness — evaluate rate limiting, error handling, cost controls, human-in-the-loop approval workflows, and security guardrails before deploying agents that take real-world actions.",
  ],
  faq: [
    {
      question: "What is the difference between an AI agent and a chatbot?",
      answer: "A chatbot responds to individual messages in a conversation. An AI agent can autonomously plan multi-step tasks, use external tools and APIs, make decisions, and take actions to achieve a goal — like researching a topic across multiple sources, writing code, or managing a workflow end-to-end.",
    },
    {
      question: "Do I need coding skills to build AI agents?",
      answer: "It depends on the platform. Frameworks like LangChain and CrewAI require Python knowledge, while no-code platforms like Relevance AI and Voiceflow let business users build agents visually. For production-grade agents with custom logic, some coding ability is typically necessary.",
    },
    {
      question: "How much do AI agent platforms cost to run?",
      answer: "Costs come from two sources: the platform itself (free for open-source, $50-500+/month for commercial tools) and the underlying LLM API calls your agents make. A busy agent making hundreds of API calls daily can easily cost $100+ per month in model usage alone, so cost monitoring and optimization are critical.",
    },
  ],
};

export const AI_AGENTS_TOOLS: AIAgentsTool[] = [
  {
    slug: "langchain",
    name: "LangChain",
    tagline: "The most popular framework for building LLM-powered applications and agents",
    description: "LangChain is the de facto standard framework for building applications powered by large language models. It provides modular components for prompt management, memory, chains, and agents — letting developers compose complex AI workflows with any LLM provider. LangGraph extends it with stateful, multi-actor orchestration for production-grade agent systems. The ecosystem includes LangSmith for observability and evaluation, making it a full lifecycle platform. Community adoption is massive with 90K+ GitHub stars.",
    category: "agent-frameworks",
    tags: ["langchain", "llm framework", "ai agents", "python", "langsmith", "langgraph"],
    url: "https://www.langchain.com",
    pricing: "freemium",
    featured: true,
    logo: "🦜",
    domain: "langchain.com",
    pros: ["Largest ecosystem and community — 90K+ GitHub stars and thousands of integrations", "LangGraph provides production-grade stateful agent orchestration", "Works with every major LLM provider (OpenAI, Anthropic, Google, open-source)", "LangSmith adds observability, testing, and evaluation for production apps", "Modular design lets you use only what you need"],
    cons: ["Steep learning curve with rapidly changing APIs", "Abstraction layers can obscure what's happening under the hood", "Performance overhead compared to direct API calls", "Documentation struggles to keep pace with frequent releases"],
    useCases: ["Building a RAG system that retrieves and synthesizes information from company docs", "Creating a multi-step research agent that browses the web and writes reports", "Deploying a customer service agent with tool access and memory"],
  },
  {
    slug: "crewai",
    name: "CrewAI",
    tagline: "Multi-agent orchestration framework for collaborative AI teams",
    description: "CrewAI enables developers to create teams of AI agents that collaborate on complex tasks. Each agent has a defined role, goal, and backstory, and they work together through a structured process — sequential, hierarchical, or consensual. It abstracts away the complexity of multi-agent coordination while providing granular control over delegation, memory, and tool usage. CrewAI has grown rapidly to become one of the top multi-agent frameworks alongside AutoGen and LangGraph.",
    category: "autonomous-agents",
    tags: ["multi-agent", "crew ai", "agent orchestration", "autonomous agents", "python", "collaborative ai"],
    url: "https://www.crewai.com",
    pricing: "freemium",
    featured: true,
    logo: "👥",
    domain: "crewai.com",
    pros: ["Intuitive role-based agent design with natural language definitions", "Supports sequential, hierarchical, and consensual process flows", "Built-in memory and context sharing between agents", "Growing ecosystem of pre-built tools and integrations", "Enterprise platform available for production deployments"],
    cons: ["Relatively new — API still evolving and may have breaking changes", "Complex multi-agent scenarios can be hard to debug", "Token costs multiply with multiple agents communicating", "Limited built-in observability compared to LangChain ecosystem"],
    useCases: ["Assembling a research team with researcher, analyst, and writer agents", "Building a content pipeline where agents plan, write, edit, and publish", "Creating an autonomous QA team that reviews code and writes tests"],
  },
  {
    slug: "autogen",
    name: "AutoGen",
    tagline: "Microsoft's framework for building multi-agent conversational AI systems",
    description: "AutoGen, developed by Microsoft Research, is a framework for building applications where multiple AI agents converse with each other (and optionally humans) to solve tasks. It pioneered the concept of conversable agents with customizable behaviors. AutoGen 0.4 introduced an event-driven architecture with better scalability and modularity. It's particularly strong for research applications and complex reasoning tasks requiring multi-turn agent discussions.",
    category: "agent-frameworks",
    tags: ["autogen", "microsoft", "multi-agent", "conversational ai", "research", "python"],
    url: "https://microsoft.github.io/autogen/",
    pricing: "free",
    featured: true,
    logo: "🔷",
    domain: "microsoft.github.io",
    pros: ["Backed by Microsoft Research with strong academic foundations", "Excellent multi-agent conversation patterns out of the box", "Human-in-the-loop support built into the core architecture", "Event-driven architecture in v0.4 for better scalability", "Free and open-source with active development"],
    cons: ["API underwent major rewrite from v0.2 to v0.4 — migration can be painful", "Primarily Python-focused, limited support for other languages", "Less production tooling compared to LangChain ecosystem", "Documentation can lag behind rapid development pace"],
    useCases: ["Building a coding assistant where agents write, review, and test code together", "Creating a research workflow with debate-style multi-agent reasoning", "Implementing human-supervised AI workflows with approval checkpoints"],
  },
  {
    slug: "make-com",
    name: "Make (formerly Integromat)",
    tagline: "Visual automation platform for building AI-powered workflows without code",
    description: "Make is a powerful visual workflow automation platform that now deeply integrates AI capabilities. Users build workflows by connecting modules on a visual canvas, making it accessible to non-developers. With native OpenAI, Anthropic, and other AI integrations, Make has become a go-to tool for building AI agent workflows that connect to 1,500+ apps. It handles complex branching logic, error handling, and scheduling — all visually.",
    category: "workflow-builders",
    tags: ["make", "automation", "no-code", "workflow builder", "integrations", "visual"],
    url: "https://www.make.com",
    affiliateUrl: "https://www.make.com",
    pricing: "freemium",
    featured: true,
    logo: "🟣",
    domain: "make.com",
    pros: ["Beautiful visual canvas makes complex workflows easy to understand", "1,500+ native app integrations — connects to almost anything", "Powerful branching, looping, and error handling logic", "Free tier includes 1,000 operations per month", "Native AI model integrations (OpenAI, Anthropic, etc.)"],
    cons: ["Complex scenarios can become visually cluttered on the canvas", "Operation-based pricing can get expensive at scale", "Some advanced features require the paid Teams plan", "Learning curve for advanced features like iterators and aggregators"],
    useCases: ["Automating a lead qualification pipeline with AI analysis and CRM updates", "Building an email triage agent that categorizes and responds to inquiries", "Creating a content generation workflow that publishes across platforms"],
  },
  {
    slug: "n8n",
    name: "n8n",
    tagline: "Open-source workflow automation with powerful AI agent capabilities",
    description: "n8n is an open-source, self-hostable workflow automation tool with a visual editor and strong AI agent features. Its AI Agent node lets you build ReAct-style agents that can use tools, access memory, and chain reasoning steps — all configured visually. n8n connects to 400+ services and can be extended with custom code nodes. Self-hosting gives full data control, making it popular with privacy-conscious teams and enterprises.",
    category: "workflow-builders",
    tags: ["n8n", "open source", "self-hosted", "workflow automation", "ai agents", "privacy"],
    url: "https://n8n.io",
    pricing: "freemium",
    featured: true,
    logo: "🔶",
    domain: "n8n.io",
    pros: ["Open-source and self-hostable for full data control", "Visual AI Agent node with ReAct reasoning and tool use", "400+ integrations with custom code extensibility", "Active community with shared workflow templates", "Fair-code license allows inspection and modification"],
    cons: ["Self-hosting requires DevOps knowledge and infrastructure", "Fewer native integrations than Make or Zapier", "AI features are newer and less battle-tested than dedicated frameworks", "Cloud pricing can be expensive for high-volume workflows"],
    useCases: ["Self-hosting an AI agent pipeline for sensitive data processing", "Building a customer support agent that queries databases and sends emails", "Automating internal workflows with AI-powered decision making"],
  },
  { slug: "zapier-ai", name: "Zapier", tagline: "The world's largest automation platform with AI-powered actions and chatbots", description: "Zapier connects 6,000+ apps with automated workflows (Zaps) and now includes AI-powered features like natural language automation creation, AI chatbots, and AI actions that can be embedded in workflows. Its massive integration library makes it the easiest way to connect AI capabilities to business tools.", category: "workflow-builders", tags: ["zapier", "automation", "no-code", "integrations", "chatbots", "ai actions"], url: "https://zapier.com", pricing: "freemium", featured: false, logo: "⚡", domain: "zapier.com", pros: ["6,000+ app integrations — connects to virtually any business tool", "Natural language automation builder lets anyone create workflows", "AI chatbot builder deploys conversational agents without coding", "Free tier includes 100 tasks/month for getting started", "Massive community with thousands of pre-built workflow templates"], cons: ["Task-based pricing gets expensive quickly for high-volume workflows", "AI features are newer and less customizable than dedicated agent frameworks", "Multi-step Zaps can become complex and hard to debug", "Limited control over AI model behavior compared to code-based solutions"], useCases: ["Marketing team automating lead enrichment with AI analysis across CRM and email", "Support team building an AI chatbot that answers FAQs from a knowledge base", "Operations manager creating natural-language-triggered workflows without engineering help"] },
  { slug: "voiceflow", name: "Voiceflow", tagline: "Collaborative platform for designing, prototyping, and deploying AI agents", description: "Voiceflow is a conversation design platform purpose-built for creating AI agents and chatbots. Teams can visually design conversation flows, integrate knowledge bases, and deploy agents across web, voice, and messaging channels. It bridges the gap between designers and developers with collaborative tools.", category: "chatbot-platforms", tags: ["voiceflow", "conversation design", "chatbot builder", "voice ai", "collaborative", "no-code"], url: "https://www.voiceflow.com", pricing: "freemium", featured: false, logo: "🎙️", domain: "voiceflow.com", pros: ["Visual conversation designer makes complex flows easy to understand", "Deploy to web, voice assistants, and messaging channels from one design", "Collaborative workspace lets designers and developers work together", "Knowledge base integration for RAG-powered chatbot responses", "Free tier generous enough for prototyping and small projects"], cons: ["Primarily focused on structured conversations — less suited for open-ended agents", "Advanced LLM customization requires developer involvement", "Voice deployment options are more limited than web chat", "Enterprise features like SSO require paid plans"], useCases: ["Product team prototyping a customer support chatbot before committing to development", "Design team building a multi-channel FAQ agent for web and WhatsApp", "Enterprise deploying a knowledge-base-powered internal helpdesk assistant"] },
  { slug: "botpress", name: "Botpress", tagline: "Open-source platform for building AI-powered chatbots and agents", description: "Botpress is an open-source chatbot platform that combines visual flow building with LLM-powered natural language understanding. It features a built-in knowledge base, personality configuration, and multi-channel deployment. The platform has evolved from rule-based bots to full AI agent capabilities.", category: "chatbot-platforms", tags: ["botpress", "open source", "chatbot", "nlp", "knowledge base", "multi-channel"], url: "https://botpress.com", pricing: "freemium", featured: false, logo: "🤖", domain: "botpress.com", pros: ["Open-source core allows full inspection and customization", "Built-in knowledge base with automatic document ingestion", "Visual flow builder combined with LLM-powered natural language", "Multi-channel deployment to web, Slack, Teams, and messaging apps", "Personality and tone configuration for brand-consistent responses"], cons: ["Self-hosted version requires DevOps expertise to maintain", "Transition from rule-based to LLM architecture is still evolving", "Smaller ecosystem of pre-built integrations than enterprise platforms", "Documentation can lag behind rapid feature releases"], useCases: ["Startup deploying an AI support bot with knowledge base on their website", "Developer building a Slack bot that answers team questions from internal docs", "Company wanting an open-source chatbot they can customize and self-host"] },
  { slug: "semantic-kernel", name: "Semantic Kernel", tagline: "Microsoft's SDK for integrating AI into enterprise applications", description: "Semantic Kernel is Microsoft's open-source SDK for building AI agents and copilots in C#, Python, and Java. It provides a lightweight, extensible architecture for combining LLM prompts with conventional code, plugins, and planners. Deeply integrated with Azure AI services, it's the foundation for many Microsoft Copilot experiences.", category: "enterprise-ai", tags: ["semantic kernel", "microsoft", "enterprise", "c#", "azure", "plugins"], url: "https://learn.microsoft.com/semantic-kernel/", pricing: "free", featured: false, logo: "🔷", domain: "learn.microsoft.com", pros: ["First-class C# and .NET support — rare among AI agent frameworks", "Lightweight plugin architecture for clean separation of concerns", "Deep Azure AI and Microsoft 365 integration", "Free and open-source with Microsoft's backing", "Multi-language support across C#, Python, and Java"], cons: ["Smaller community than LangChain or LlamaIndex", "Best experience requires Azure ecosystem investment", "Documentation can be sparse for advanced scenarios", "Planner capabilities are less mature than dedicated orchestration tools"], useCases: ["Enterprise .NET team building AI copilots integrated with Microsoft 365", "C# developer adding LLM-powered features to an existing application", "Organization leveraging Azure OpenAI Service with structured plugin architecture"] },
  { slug: "llamaindex", name: "LlamaIndex", tagline: "Data framework for connecting custom data to large language models", description: "LlamaIndex (formerly GPT Index) specializes in connecting LLMs to external data sources. It provides tools for data ingestion, indexing, and retrieval that power RAG applications and data agents. LlamaHub offers 300+ data connectors, and the framework supports building agents that can query structured and unstructured data.", category: "agent-frameworks", tags: ["llamaindex", "rag", "data agents", "indexing", "retrieval", "python"], url: "https://www.llamaindex.ai", pricing: "freemium", featured: false, logo: "🦙", domain: "llamaindex.ai", pros: ["Best-in-class RAG framework with advanced retrieval strategies", "LlamaHub provides 300+ pre-built data connectors", "Supports both structured (SQL) and unstructured data querying", "Active development with frequent releases and improvements", "LlamaCloud offers managed indexing and retrieval infrastructure"], cons: ["Focused on data/RAG — less comprehensive for general agent orchestration", "API changes frequently as the framework evolves rapidly", "Performance tuning for production RAG requires significant experimentation", "Steeper learning curve for advanced retrieval strategies"], useCases: ["Building a RAG chatbot over company documentation and knowledge base", "Creating a data agent that queries SQL databases using natural language", "Developing a research tool that ingests and indexes PDFs, Notion, and Slack"] },
  { slug: "openai-assistants", name: "OpenAI Assistants API", tagline: "OpenAI's native API for building persistent AI assistants with tools", description: "The OpenAI Assistants API lets developers build AI agents with persistent threads, built-in tools (code interpreter, file search, function calling), and managed context. It handles conversation state, tool execution, and retrieval automatically — no framework needed. Best for teams building on OpenAI models who want minimal infrastructure.", category: "enterprise-ai", tags: ["openai", "assistants api", "gpt-4", "function calling", "code interpreter", "managed"], url: "https://platform.openai.com/docs/assistants/overview", pricing: "paid", featured: false, logo: "🟢", domain: "platform.openai.com", pros: ["Zero infrastructure needed — OpenAI manages threads, context, and tools", "Built-in code interpreter executes Python in a sandboxed environment", "File search with automatic chunking and vector storage included", "Function calling enables structured interactions with external APIs", "Simplest path from prototype to production for OpenAI-powered agents"], cons: ["Locked to OpenAI models — no ability to swap in Claude or open-source", "Token costs can be unpredictable with automatic context management", "Less control over retrieval strategies compared to custom RAG pipelines", "API is still evolving with potential breaking changes"], useCases: ["Building a customer support assistant that searches product documentation", "Creating a data analysis agent that runs Python code on uploaded spreadsheets", "Deploying a persistent chatbot with memory across user sessions"] },
  { slug: "claude-agent-sdk", name: "Claude Agent SDK", tagline: "Anthropic's SDK for building production AI agents with Claude", description: "The Claude Agent SDK from Anthropic provides a streamlined way to build AI agents powered by Claude models. It supports tool use, multi-turn conversations, and structured outputs with strong safety guardrails. The SDK is designed for building reliable, production-grade agents with Anthropic's focus on AI safety and helpfulness.", category: "agent-frameworks", tags: ["claude", "anthropic", "agent sdk", "tool use", "safety", "python"], url: "https://docs.anthropic.com/en/docs/agents-and-tools/agent-sdk", pricing: "paid", featured: false, logo: "🟤", domain: "docs.anthropic.com", pros: ["Built-in safety guardrails reduce risk of harmful agent behavior", "Claude's 200K context window handles large documents and codebases", "Structured tool use with reliable JSON outputs", "Designed for production reliability with error handling patterns", "Strong performance on reasoning and coding tasks"], cons: ["Locked to Anthropic's Claude models — no multi-model support", "Newer SDK with smaller community and fewer examples than LangChain", "Requires Anthropic API key with usage-based pricing", "Fewer pre-built tool integrations compared to established frameworks"], useCases: ["Building a coding agent that edits files and runs tests autonomously", "Creating a research assistant that searches documents and synthesizes findings", "Deploying a production customer service agent with safety-first design"] },
  { slug: "dify", name: "Dify", tagline: "Open-source platform for building LLM apps with visual orchestration", description: "Dify is an open-source LLMOps platform that lets teams build AI applications visually. It provides RAG pipeline configuration, agent orchestration, model management, and observability in a unified interface. Self-hostable with a generous cloud free tier, it's popular with teams wanting full control over their AI stack.", category: "workflow-builders", tags: ["dify", "open source", "llmops", "rag", "visual builder", "self-hosted"], url: "https://dify.ai", pricing: "freemium", featured: false, logo: "🔮", domain: "dify.ai", pros: ["Open-source and self-hostable for full data control", "Visual RAG pipeline builder with configurable retrieval strategies", "Supports multiple LLM providers from a single interface", "Built-in prompt engineering and model comparison tools", "Generous cloud free tier for prototyping and small projects"], cons: ["Visual builder can be limiting for highly custom agent logic", "Self-hosting requires Docker knowledge and infrastructure management", "Community is growing but smaller than LangChain or n8n", "Enterprise features and support still maturing"], useCases: ["Team building a customer-facing RAG chatbot with visual pipeline configuration", "Developer comparing responses across GPT-4, Claude, and open-source models", "Organization self-hosting an LLM application platform for data privacy compliance"] },
  { slug: "superagent", name: "SuperAgent", tagline: "Open-source framework for building production-ready AI assistants", description: "SuperAgent provides a cloud-based and self-hostable platform for creating AI assistants with built-in RAG, tool integration, and multi-model support. It features a REST API for easy integration, workflow orchestration, and support for multiple vector databases and LLM providers.", category: "autonomous-agents", tags: ["superagent", "open source", "ai assistant", "rag", "rest api", "multi-model"], url: "https://www.superagent.sh", pricing: "freemium", featured: false, logo: "🦸", domain: "superagent.sh", pros: ["REST API makes it easy to integrate agents into any application", "Supports multiple LLM providers and vector databases", "Self-hostable for organizations requiring data sovereignty", "Built-in RAG with document ingestion and retrieval", "Open-source with an active development community"], cons: ["Smaller community and fewer resources than LangChain or CrewAI", "Documentation is less comprehensive than mature frameworks", "Cloud platform features are still being built out", "Limited pre-built tool integrations compared to larger ecosystems"], useCases: ["Backend developer deploying an AI assistant via REST API into an existing app", "Team building a multi-model agent that falls back between providers", "Startup self-hosting an AI assistant for customer-facing interactions"] },
  { slug: "relevance-ai", name: "Relevance AI", tagline: "No-code platform for building and deploying AI agents for business teams", description: "Relevance AI lets business teams build AI agents without coding. It provides a visual builder for creating agents that can research, analyze data, generate content, and automate workflows. The platform includes pre-built agent templates, knowledge base integration, and team collaboration features.", category: "enterprise-ai", tags: ["relevance ai", "no-code", "business ai", "agent builder", "templates", "collaboration"], url: "https://relevanceai.com", pricing: "freemium", featured: false, logo: "🎯", domain: "relevanceai.com", pros: ["No-code builder lets non-technical business teams create AI agents", "Pre-built agent templates for common business workflows", "Knowledge base integration for grounded, accurate responses", "Team collaboration features with shared agent workspaces", "Free tier available for exploring and prototyping agents"], cons: ["Less customizable than code-based frameworks for complex logic", "Agent capabilities are bounded by the platform's available tools", "Smaller ecosystem than enterprise platforms like Salesforce Einstein", "Advanced multi-agent orchestration is limited"], useCases: ["Marketing team building an AI research agent that analyzes competitor websites", "Sales team deploying an agent that enriches leads with public data automatically", "Business analyst creating a no-code agent that generates weekly data reports"] },
  {
    slug: "llmgraph",
    name: "LLMGraph",
    tagline: "Visual drag-and-drop builder for RAG chatbots, support bots, and AI agents.",
    description: "LLMGraph is a low-to-no-code visual workflow builder that lets users design LLM-powered pipelines on an intuitive drag-and-drop canvas — or describe them conversationally in chat. It enables developers and non-developers alike to transform documents and AI models into RAG chatbots, support bots, and autonomous agents, then deploy each workflow to a REST API or an embeddable chat widget in a single click. With tiered plans ranging from $40/month for solo builders to $2,000/month for enterprise teams, LLMGraph targets the full spectrum from side projects to production-scale AI applications.",
    category: "workflow-builders",
    tags: ["no-code","RAG","AI agents","chatbot","LLM"],
    url: "https://llmgraph.ai",
    pricing: "paid",
    featured: false,
    logo: "🔗",
    domain: "llmgraph.ai",
    pros: [
          "Visual drag-and-drop canvas lowers the barrier for non-developers",
          "One-click deployment to both REST API and embeddable chat widget",
          "Supports RAG pipelines, support bots, and autonomous agent workflows",
          "14-day free trial available on all plans"
    ],
    cons: [
          "No permanent free tier — requires a paid plan after the trial",
          "Enterprise plan at $2,000/month may be steep for small teams",
          "Relatively new entrant in a competitive market with established alternatives"
    ],
    useCases: [
          "Building RAG chatbots grounded in internal documents or knowledge bases",
          "Deploying customer support bots with an embeddable chat widget",
          "Prototyping and shipping AI agent workflows without writing backend code"
    ],
  },
  {
    slug: "edgerecord",
    name: "EdgeRecord",
    tagline: "Tamper-evident proof records for AI agents and operational change.",
    description: "EdgeRecord is an operational evidence platform that generates immutable, tamper-evident proof records for system changes, AI agent actions, vendor work, incidents, and recovery-critical updates. It produces human-readable receipts and structured evidence exports designed for operators, auditors, insurers, and successors who need defensible records of what changed and why. EdgeRecord is particularly well-suited for teams operating AI agents in regulated or high-stakes environments where accountability and audit trails are essential.",
    category: "enterprise-ai",
    tags: ["audit-trail","immutable-records","ai-governance","compliance","operational-evidence"],
    url: "https://edgerecord.com/",
    pricing: "paid",
    featured: false,
    logo: "🔏",
    domain: "edgerecord.com",
    pros: [
          "Generates tamper-evident, immutable proof records for AI agent and system actions",
          "Produces human-readable receipts alongside structured exports for diverse stakeholders",
          "Covers a wide range of operational events including incidents, vendor work, and recovery actions",
          "Purpose-built for auditability, making it valuable for compliance and insurance use cases"
    ],
    cons: [
          "Paid-only pricing may be a barrier for smaller teams or individual developers",
          "Relatively niche focus may not suit teams without formal audit or compliance requirements",
          "Limited public documentation or integrations visible on the homepage"
    ],
    useCases: [
          "Creating defensible audit logs of AI agent actions for regulatory compliance",
          "Documenting operational changes and incident responses for insurer or auditor review",
          "Maintaining tamper-evident records of vendor or third-party work on critical systems"
    ],
  },
  {
    slug: "artomation",
    name: "Artomation",
    tagline: "Agentic AI systems, intelligent workflows, and custom CRM/ERP/SaaS for businesses.",
    description: "Artomation is a Hyderabad-based AI automation agency that engineers autonomous agentic AI systems, intelligent n8n-powered workflows, AI chatbots, and voice agents for businesses across India, the US, the UK, and the UAE. The agency builds bespoke CRM, ERP, and SaaS platforms—including its own Endoamatics HMS healthcare product—replacing off-the-shelf tools like Salesforce with tailored solutions. It serves SMEs and enterprises seeking end-to-end AI-driven business process automation, from WhatsApp chatbot deployments to full-scale autonomous execution layers.",
    category: "enterprise-ai",
    tags: ["agentic-ai","workflow-automation","custom-crm","erp-development","ai-chatbots"],
    url: "https://www.artomation.in/",
    pricing: "paid",
    featured: false,
    logo: "🤖",
    domain: "artomation.in",
    pros: [
          "End-to-end custom development covering AI agents, CRM, ERP, and SaaS in one agency",
          "Supports both Indian (INR-priced) and international markets including US, UK, and UAE",
          "Leverages leading AI models (GPT-4, Claude) and automation platforms (n8n, RPA)",
          "Offers a ready-made healthcare management product (Endoamatics HMS) alongside custom builds"
    ],
    cons: [
          "Service-based agency model means longer delivery timelines compared to off-the-shelf software",
          "Pricing starts at ₹50,000 and scales to ₹10 lakh+, which may be prohibitive for very small businesses",
          "Founded in 2024, so limited long-term track record compared to established vendors"
    ],
    useCases: [
          "Replacing Salesforce or HubSpot with a fully custom CRM tailored to business-specific pipelines",
          "Deploying WhatsApp AI chatbots and voice agents to automate customer support and lead qualification",
          "Building autonomous n8n workflow systems to streamline internal business processes and reporting"
    ],
  },
  {
    slug: "dash",
    name: "Dash",
    tagline: "AI teammate for Slack and Microsoft Teams that does operational work with approval",
    description: "Dash is a managed AI teammate from the makers of Process Street that lives in Slack and Microsoft Teams and can also be reached by text or email. It connects to a team's business tools to pull numbers, draft messages, build reports, and update systems, keeping shared team context across requests. Dash asks for human approval before taking consequential actions, which makes it a lower-risk way to hand routine operations work to an agent.",
    category: "autonomous-agents",
    tags: ["ai-teammate","slack","microsoft-teams","human-in-the-loop","operations"],
    url: "https://dashpup.ai/",
    pricing: "paid",
    featured: false,
    logo: "🐶",
    domain: "dashpup.ai",
    pros: [
          "Works inside Slack and Microsoft Teams, so there is no new app for the team to learn",
          "Requests approval before consequential actions instead of acting unchecked",
          "Shared team context means everyone works with the same agent and history",
          "Simple per-workspace pricing with free starting credits"
    ],
    cons: [
          "New product launched in late 2026 with little independent review so far",
          "Integration counts are reported inconsistently across the vendor's own pages",
          "Per-workspace subscription plus usage credits can be hard to forecast"
    ],
    useCases: [
          "Operations teams delegating recurring reports and data pulls from chat",
          "Small teams wanting one shared AI assistant instead of individual chatbots",
          "Managers who want agent help but need sign-off on any system changes"
    ],
  },
  {
    slug: "orkas",
    name: "Orkas",
    tagline: "Open-source desktop app that coordinates a team of AI agents from one chat",
    description: "Orkas is an open-source, local-first desktop app for macOS and Windows that runs several AI agents under a coordinating Commander. You describe a goal in one chat, and the Commander plans the work and assigns specialist agents in parallel or in sequence. The app is free with welcome credits, and paid plans add more credits for hosted AI.",
    category: "autonomous-agents",
    tags: ["ai agents","open source","desktop app","multi-agent","local-first"],
    url: "https://orkas.ai/",
    pricing: "freemium",
    featured: false,
    logo: "🐋",
    domain: "orkas.ai",
    pros: [
          "Open source under the MIT license",
          "Runs as a desktop app on macOS and Windows",
          "One chat controls several agents",
          "Free to download with starter credits"
    ],
    cons: [
          "Hosted AI use depends on credits",
          "No Linux version is advertised",
          "Agent output still needs review"
    ],
    useCases: [
          "Splitting a research task across several agents",
          "Running agents from the desktop instead of a web service",
          "Developer exploring an open-source multi-agent app"
    ],
  },
];
