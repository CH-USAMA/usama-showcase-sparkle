export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceSection {
  /** Anchor for links from posts, e.g. /services/voip-asterisk#asterisk-upgrades. */
  id?: string;
  heading: string;
  body: string;
  bullets?: string[];
  /** A link under the section, e.g. to the job's own landing page. */
  link?: { to: string; label: string };
}

export interface Service {
  slug: string;
  /** Where the page lives when it is not under /services (side offers). */
  path?: string;
  name: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  outcomes: { value: string; label: string }[];
  /** Domain hue from the family in index.css. */
  hue: string;
  stack: string[];
  sections: ServiceSection[];
  faqs: ServiceFaq[];
  /** Side card and closing section copy, where the engineering defaults do not fit the reader. */
  pitch?: { title: string; text: string; heading: string; accent: string; lead: string };
}

export const servicesData: Service[] = [
  {
    slug: "laravel-development",
    hue: "var(--hue-backend)",
    name: "Laravel Development",
    eyebrow: "Laravel & PHP",
    title: "Laravel Development for Production SaaS Backends",
    metaTitle: "Laravel Development Services | Usama Munawar",
    metaDescription:
      "Senior Laravel development for multi-tenant SaaS, APIs, queues, and billing. Production-grade PHP and MySQL architecture with tests, CI/CD, and handover.",
    intro:
      "I build and rescue Laravel applications that carry real traffic, real money, and real teams. Multi-tenant SaaS, billing, RBAC, queue-heavy pipelines, and APIs that other companies depend on.",
    outcomes: [
      { value: "Typed", label: "Action classes and tests" },
      { value: "Queued", label: "Idempotent write paths" },
      { value: "Indexed", label: "Slow-query pass" },
    ],
    stack: ["Laravel", "PHP 8.3", "MySQL", "PostgreSQL", "Redis", "Horizon", "Livewire", "Filament", "Pest / PHPUnit"],
    sections: [
      {
        heading: "What I build",
        body: "Most engagements fall into one of four shapes, and each one ships with tests, deployment scripts, and documentation you can hand to another engineer.",
        bullets: [
          "Multi-tenant SaaS platforms with subscription billing, roles, permissions, and audit trails",
          "REST and GraphQL APIs designed for third-party consumption, versioning, and rate limits",
          "Queue and job architecture using Horizon, batching, retries, and idempotent handlers",
          "Rescue work on inherited codebases: N+1 elimination, index tuning, and refactoring toward services",
        ],
      },
      {
        id: "laravel-upgrades",
        link: { to: "/laravel-upgrade-service", label: "Read the full Laravel upgrade service" },
        heading: "Laravel and PHP upgrades, quoted up front",
        body: "PHP 8.2 stops getting security fixes on 31 December 2026, and every Laravel major version you skip makes the next jump bigger. Start with a free 30-minute call: I look at your versions, packages and tests, then quote a fixed price for an agreed scope, so you know the cost before any work starts. A one-version upgrade starts from $800. A typical upgrade covers:",
        bullets: [
          "Laravel 10, 11 or 12 to Laravel 13, one major version at a time, with the test suite green at each step",
          "PHP 8.2 or 8.3 to 8.4, 8.5 or 8.6, with deprecation logging on staging and blocking packages replaced or patched",
          "Tests added around the critical paths (sign-in, payments, key workflows) before any version changes, if the app has few",
          "A CI job that runs your tests on the new PHP version, and a deploy that keeps the previous runtime one step away",
        ],
      },
      {
        heading: "How the architecture is set up",
        body: "Controllers stay thin. Business rules live in dedicated action or service classes so they can be tested without booting HTTP. Database access goes through query objects or repositories where the query is non-trivial, and every write path that touches money or external systems is idempotent. Caching is layered: Redis for hot reads, tagged invalidation on write, and database indexes designed from the actual slow query log rather than guesses.",
      },
      {
        heading: "Performance work",
        body: "The first pass on any slow Laravel app is measurement, not rewriting. I profile with Telescope or Clockwork, read the MySQL slow query log, and fix in order of cost: missing indexes, N+1 queries, unbounded eager loads, synchronous work that belongs in a queue, and only then application-level caching. Most Laravel apps that feel slow are three indexes and two queued jobs away from being fast.",
      },
      {
        heading: "Delivery and handover",
        body: "Every project ships with a CI pipeline running tests and static analysis, environment-based configuration, database migrations that run forward cleanly, and a README that explains how to run, deploy, and debug the system. You own the code and the knowledge, not just a running server.",
      },
    ],
    faqs: [
      {
        q: "Can you take over an existing Laravel codebase?",
        a: "Yes. Inherited codebases are a large share of my work. The first week is an audit: dependency and version state, test coverage, slow queries, security gaps, and deployment risk. You get a written report and a prioritized plan before any refactor starts.",
      },
      {
        q: "Do you write tests?",
        a: "Yes. Feature tests cover the paths that matter, such as billing, auth, and any integration with an external service. I aim for confident deploys rather than a coverage percentage.",
      },
      {
        q: "What Laravel versions do you work with?",
        a: "Current LTS and latest stable versions for new builds. For legacy applications I have upgraded projects from Laravel 5.x forward, step by step, keeping the app deployable at each stage.",
      },
      {
        q: "How much does a Laravel or PHP upgrade cost?",
        a: "Upgrading one Laravel major version, or one PHP version, starts from $800 for a typical app. The price goes up with how many versions you are jumping, how many packages need replacing and how little of the app is covered by tests. After a free 30-minute call I quote a fixed price for an agreed scope, so the number does not grow while the work is under way.",
      },
    ],
  },
  {
    slug: "voip-asterisk",
    hue: "var(--hue-realtime)",
    name: "VoIP & Asterisk",
    eyebrow: "Real-time communication",
    title: "VoIP, Asterisk & Call Platform Engineering",
    metaTitle: "Asterisk & VoIP Call Center Development | Usama Munawar",
    metaDescription:
      "Asterisk and FreePBX call platforms: predictive dialers, IVR trees, SIP trunk failover, call recording, and CRM integration built on Laravel backends.",
    intro:
      "Call platforms fail loudly. I build Asterisk and FreePBX systems where the dialer keeps dialing, the IVR routes correctly under load, and a dead SIP trunk fails over before the operations team notices.",
    outcomes: [
      { value: "Predictive", label: "Dialer architecture" },
      { value: "Multi-trunk", label: "SIP failover" },
      { value: "Laravel", label: "CRM integration layer" },
    ],
    stack: ["Asterisk", "FreePBX", "SIP", "AMI / ARI", "AGI", "Laravel", "Redis", "WebRTC"],
    sections: [
      {
        heading: "What I build",
        body: "Voice infrastructure that a call center actually runs its day on, wired into the business systems that need the data.",
        bullets: [
          "Predictive and progressive dialers with pacing, abandonment control, and agent state tracking",
          "IVR trees with database-driven menus, time conditions, and queue overflow rules",
          "SIP trunk provisioning with health checks and automatic failover between carriers",
          "Call recording, storage lifecycle, and searchable CDR reporting inside a Laravel dashboard",
        ],
      },
      {
        id: "asterisk-upgrades",
        link: { to: "/asterisk-upgrade-service", label: "Read the full Asterisk upgrade service" },
        heading: "Asterisk upgrades and fixes, quoted up front",
        body: "If your PBX or call center runs on an Asterisk version that is out of support, or on a server nobody wants to touch, start with a free 30-minute call. I look at what you run, then quote a fixed price for an agreed scope, so you know the cost before any work starts. Upgrades of a single server start from $600 and fixes from $250. Most jobs are one of these:",
        bullets: [
          "Upgrade to Asterisk 22 or 24 LTS, including the move from chan_sip to PJSIP, tested on a copy first with a rollback plan",
          "A review of a dialplan, queues and trunks someone else built, with a written list of risks and what to fix first",
          "A new SIP trunk or a second carrier for failover, tested before cut-over",
          "Fixes for one-way audio, dropped registrations and calls that fail under load",
        ],
      },
      {
        heading: "Why the control layer matters",
        body: "Asterisk is excellent at moving audio and poor at being a business system. I keep dialplan logic minimal and push decisions into a Laravel service that talks to Asterisk over AMI or ARI. Campaign rules, lead ordering, compliance windows, and agent assignment all live in code that is testable and versioned, which means changing a routing rule does not mean editing a dialplan on a production box at midnight.",
      },
      {
        heading: "Reliability under load",
        body: "Real-time systems fail differently from web apps. I monitor channel counts, registration state, and trunk latency, and design for the specific failure modes that matter: a carrier that starts returning 503s, a queue that grows faster than agents can drain it, and recording storage that fills up. Alerts fire on trend, not just on outage.",
      },
      {
        heading: "Integration with the rest of the business",
        body: "Calls are only useful when the data lands somewhere. CDRs, recordings, dispositions, and agent metrics sync into the CRM or reporting warehouse through queued jobs with retries, so a temporary API outage never loses a call record.",
      },
    ],
    faqs: [
      {
        q: "Asterisk or a hosted provider like Twilio?",
        a: "Volume decides it. Below roughly 20,000 minutes a month, a hosted provider is usually cheaper once engineering time is counted. Above that, and especially with a predictive dialer, self-hosted Asterisk on your own SIP trunks becomes dramatically cheaper. I have written a full cost breakdown of this on the blog.",
      },
      {
        q: "Can you integrate a dialer with my existing CRM?",
        a: "Yes. If the CRM has an API or a database I can reach, leads flow out and dispositions flow back through a queued sync layer with retries and conflict handling.",
      },
      {
        q: "How much does an Asterisk upgrade cost?",
        a: "An upgrade of a single Asterisk server starts from $600, and a fix for one problem, such as one-way audio or a failing trunk, from $250. The price goes up with the version gap, how many custom dialplan pieces and modules you rely on, and whether chan_sip has to move to PJSIP. After a free 30-minute call I quote a fixed price for an agreed scope, so the number does not grow while the work is under way.",
      },
      {
        q: "Do you handle compliance requirements?",
        a: "I implement the technical controls: calling-window enforcement by timezone, do-not-call list checks before dialing, abandonment rate limits, and recording consent prompts. Legal interpretation stays with your compliance team.",
      },
    ],
  },
  {
    slug: "automation-n8n",
    hue: "var(--hue-automation)",
    name: "Automation Infrastructure",
    eyebrow: "Workflow automation",
    title: "n8n Automation & Back-Office Infrastructure",
    metaTitle: "n8n Automation & Workflow Services | Usama Munawar",
    metaDescription:
      "n8n workflows and custom pipelines that replace manual back-office work, with reliable integrations, retries, monitoring and Laravel-backed business logic.",
    intro:
      "Manual back-office work is expensive and quietly error-prone. I build automation that survives contact with reality: retries, idempotency, alerting, and an audit trail of every run.",
    outcomes: [
      { value: "n8n", label: "Self-hosted pipelines" },
      { value: "Queued", label: "Retry & idempotency" },
      { value: "Audited", label: "Every run logged" },
    ],
    stack: ["n8n", "Laravel Queues", "Webhooks", "REST APIs", "Redis", "PostgreSQL", "Docker"],
    sections: [
      {
        heading: "What gets automated",
        body: "The work worth automating is repetitive, rule-based, and currently done by a person copying data between systems.",
        bullets: [
          "Lead and order routing between CRM, billing, and fulfilment systems",
          "Invoice generation, reconciliation, and payment status syncing",
          "Document and report generation on a schedule, delivered to email or storage",
          "Internal alerting pipelines that route the right event to the right channel",
        ],
      },
      {
        heading: "n8n or custom code",
        body: "n8n wins when the workflow is integration-shaped: move data between five APIs, transform it lightly, and let a non-engineer see what ran. Custom code wins when the logic is genuinely complex, needs transactional guarantees, or runs at high volume where per-execution overhead matters. Most real systems are a hybrid, with n8n orchestrating and a Laravel endpoint owning the hard business rules.",
      },
      {
        heading: "Making automation trustworthy",
        body: "Automation that silently fails is worse than no automation. Every workflow I build is idempotent on its write operations, retries transient failures with backoff, dead-letters what it cannot process, and reports failures to a channel a human actually reads. Execution history is retained so any disputed record can be traced back to the run that created it.",
      },
      {
        heading: "Hosting and ownership",
        body: "I deploy self-hosted n8n in Docker with backups and version-controlled workflow exports, so your automation is not locked to a vendor account and can be restored or moved.",
      },
    ],
    faqs: [
      {
        q: "How long does a typical automation project take?",
        a: "A single well-defined workflow is usually a few days, and starts from $500. A back-office automation program covering several processes with monitoring and handover is typically two to four weeks.",
      },
      {
        q: "Can you host n8n for us?",
        a: "I set up self-hosted n8n on your infrastructure with Docker, backups, and access control. You own the server and the data.",
      },
      {
        q: "What if an API we depend on changes?",
        a: "Workflows are built with explicit error branches and alerting, so a breaking API change surfaces as a notification rather than a silent gap in your data.",
      },
    ],
  },
  {
    slug: "ai-integration",
    hue: "var(--hue-ai)",
    name: "AI Integration",
    eyebrow: "AI & LLM systems",
    title: "AI & LLM Integration for Real Products",
    metaTitle: "AI, LLM & RAG Integration Services | Usama Munawar",
    metaDescription:
      "Practical AI integration: RAG over your data, LLM support and agent workflows, streaming APIs, cost control and evaluation, wired into Laravel backends.",
    intro:
      "AI features are only useful when they are grounded, fast, and cheap enough to run at your volume. I build LLM systems that answer from your data, degrade gracefully, and have a bill you can predict.",
    outcomes: [
      { value: "RAG", label: "Grounded in your data" },
      { value: "Streaming", label: "Sub-second first token" },
      { value: "Budgeted", label: "Per-tenant cost control" },
    ],
    stack: ["OpenAI / Gemini", "Vector search", "pgvector", "Laravel", "Edge Functions", "Redis", "Streaming APIs"],
    sections: [
      {
        heading: "What I build",
        body: "AI that is a feature of a product, not a demo. Everything ships behind an API with auth, rate limits, and logging.",
        bullets: [
          "Retrieval-augmented answers over documentation, tickets, catalogues, or internal knowledge",
          "Support and lead-qualification assistants that hand off to a human with full context",
          "Agent workflows that call your own tools and APIs with validated inputs and outputs",
          "Classification, extraction, and summarisation pipelines running as queued batch jobs",
        ],
      },
      {
        heading: "Retrieval before generation",
        body: "Hallucination is usually a retrieval problem, not a model problem. I invest in chunking strategy, embedding choice, hybrid keyword plus vector search, and reranking before touching prompt wording. When the right context reaches the model, a smaller and cheaper model often outperforms a larger one on a bad retrieval pipeline.",
      },
      {
        heading: "Cost, latency, and failure",
        body: "Prompts are cached where they repeat, responses stream so the interface feels instant, and model choice is routed by task so cheap requests never hit an expensive model. Every call has a timeout, a fallback model, and a per-tenant budget cap, so one runaway loop cannot produce a surprise invoice.",
      },
      {
        heading: "Evaluation",
        body: "Before an AI feature goes live, it is scored against a fixed set of real questions with expected answers. That suite runs again on every prompt or model change, so improvements are measured rather than assumed.",
      },
    ],
    faqs: [
      {
        q: "Which models do you work with?",
        a: "Whichever fits the task and budget, typically the OpenAI and Google Gemini families, routed per task. Systems are built behind an abstraction so swapping a model is a configuration change rather than a rewrite.",
      },
      {
        q: "Will our data be used to train a model?",
        a: "No. Integrations use API tiers that exclude training on submitted data, and sensitive fields are redacted before they leave your infrastructure where the use case allows it.",
      },
      {
        q: "Can AI features run inside our existing Laravel app?",
        a: "Yes. The usual shape is a Laravel service or an edge function exposing a streaming endpoint, with retrieval backed by pgvector or a managed vector store.",
      },
    ],
  },
  {
    slug: "mvp-development",
    hue: "var(--hue-interface)",
    name: "Idea to Launch (MVP)",
    eyebrow: "MVP development",
    title: "Idea to Launch: MVP Development, Shipped Fast",
    metaTitle: "MVP Development: From Idea to Launch | Usama Munawar",
    metaDescription:
      "Turn an idea into a working web or mobile app in weeks. AI-assisted MVP development with real auth, payments and deployment, reviewed by a senior engineer.",
    intro:
      "You have an idea and want to see it working, with real users, before spending months on it. I use AI tools to move fast and senior engineering to make sure what ships is secure, maintainable and yours.",
    outcomes: [
      { value: "Weeks", label: "To a first version real users can try" },
      { value: "AI-fast", label: "Built with Claude and Cursor, every line reviewed" },
      { value: "Yours", label: "Code, accounts and data in your name" },
    ],
    stack: ["React", "Next.js", "React Native", "Expo", "Laravel", "Node.js", "Supabase", "Stripe", "Vercel", "Claude / Cursor"],
    pitch: {
      title: "Have an idea to test?",
      text: "Bring it to a free 30-minute call and leave with a one-page scope and a realistic timeline, whether or not we work together.",
      heading: "Have an idea worth",
      accent: "testing?",
      lead: "Bring it however rough it is. We will cut it down to the first version worth building, and you will know what it takes before anything starts.",
    },
    sections: [
      {
        heading: "Who this is for",
        body: "Most people who come with an idea are in one of these places. All of them can have something real in front of users quickly.",
        bullets: [
          "Founders with an idea and no technical co-founder or team yet",
          "Businesses testing a new product or internal tool before committing a budget to it",
          "Teams running a process on spreadsheets and email that should be an app",
          "Anyone who started in Lovable, Bolt or v0 and now needs it to work in production",
        ],
      },
      {
        heading: "How it works",
        body: "The fastest projects are the ones with the smallest honest scope. We agree on the one workflow that proves the idea, ship that properly, and grow from there.",
        bullets: [
          "Free call: we turn the idea into a one-page scope, with what is in the first version and what waits",
          "A clickable prototype within days, so you can show it to users and change direction cheaply",
          "The real build: sign-in, database, payments, emails and an admin view, deployed on your accounts",
          "Launch and handover, then improvements based on what real users actually do",
        ],
      },
      {
        heading: "Fast, and still built to last",
        body: "AI tools now write much of the repetitive code, which is why a first version takes weeks rather than months. Speed is no longer the hard part; judgement is. I review everything the tools produce, set up sign-in, data access rules and payments the way a mature product would have them, and add tests on the paths that handle money or user data. The result is an MVP you can keep building on instead of one you have to rewrite.",
      },
      {
        heading: "Already have a prototype?",
        body: "AI app builders are good at a convincing first screen and weak at the parts that matter once real people sign up: security rules, secrets exposed in the browser, payments, emails, SEO and deployment. I take prototypes from Lovable, Bolt, v0 and similar tools and make them production ready, keeping what works and fixing what would break. This portfolio started in Lovable and runs in production today.",
      },
    ],
    faqs: [
      {
        q: "How fast can you build my MVP?",
        a: "It depends on scope. A focused first version with one core workflow is usually a matter of weeks. After the first call you get a written scope with a timeline, so you know before any work starts.",
      },
      {
        q: "How much does it cost?",
        a: "Each project is quoted as a fixed price for an agreed scope, so you are not paying for open-ended hours. The first call and the scope are free.",
      },
      {
        q: "Web app or mobile app?",
        a: "Either, or both. Web apps are built with React or Next.js, and iOS and Android apps with React Native and Expo from one codebase. For most ideas a web app is the quickest way to learn whether people want it.",
      },
      {
        q: "Do I own the code?",
        a: "Yes. The code lives in your repository and the app runs on accounts in your name, from hosting to payments, so you can continue with me, with another developer, or with your own team.",
      },
      {
        q: "What happens after launch?",
        a: "Most products keep improving in short cycles based on user feedback. If you would rather take it in-house, you get documentation and a handover call.",
      },
    ],
  },
  {
    slug: "small-business-websites",
    hue: "var(--hue-interface)",
    name: "Small Business Websites",
    eyebrow: "Websites, shops & local SEO",
    title: "Websites and Online Shops for Small Businesses",
    metaTitle: "Small Business Websites & Online Shops | Usama Munawar",
    metaDescription:
      "Websites, online shops and booking sites for small businesses, built to be found locally. Live client sites in South Africa, Ireland and Pakistan.",
    intro:
      "A website that brings in customers: clear pages, a shop or booking flow that works on a phone, and local SEO so people nearby can find you. I have built them for a taxi firm in Galway, a hardware retailer and a quarry in South Africa, and shops in Ireland and Pakistan.",
    outcomes: [
      { value: "7", label: "Live client websites and shops" },
      { value: "3", label: "Countries: South Africa, Ireland, Pakistan" },
      { value: "Yours", label: "Domain, hosting and content in your name" },
    ],
    stack: ["WordPress", "WooCommerce", "Shopify", "Laravel", "React", "Stripe", "Local SEO", "Schema markup", "Google Analytics"],
    pitch: {
      title: "Need a website that brings in customers?",
      text: "Bring your current site, or just your business, to a free 30-minute call and leave with a plan and a fixed price.",
      heading: "Need a website that",
      accent: "brings in customers?",
      lead: "Tell me what you sell and who buys it. You will leave the call knowing what the site needs, how long it takes and what it costs.",
    },
    sections: [
      {
        heading: "Who this is for",
        body: "Small and growing businesses that need their website to do a job, not just exist.",
        bullets: [
          "Local service businesses that want calls and bookings from people nearby",
          "Shops moving from walk-in or WhatsApp orders to an online store with payments",
          "Businesses with no website yet, or one that is slow, dated or impossible to update",
          "Groups with several divisions that need one clear front door and a site for each",
        ],
      },
      {
        heading: "What you get",
        body: "Every site is built around what a customer does on it: find you, trust you, and buy, book or call.",
        bullets: [
          "A fast, mobile-first website on WordPress, Shopify or a custom build, whichever suits how you will run it",
          "Online shop or booking: products, payments, delivery options, or a link into your booking system",
          "Local SEO from the start: page titles, schema markup, Google Business Profile guidance and a sitemap",
          "Analytics and a contact pipeline, so enquiries reach your inbox and you can see what works",
        ],
      },
      {
        heading: "Recent work",
        body: "Five Stars Galway Taxis: a 24/7 transport site in Ireland linking passengers to booking, airport transfers and tours. Marian Holy Art: an Irish WooCommerce shop for devotional gifts and pilgrimages. Jabulani Hardware Store: a South African online store with Stripe payments, Google sign-in and fast search, plus an SEO-first site for the group's quarry, which had no online presence before. Focus Interiors: a Shopify store for a Pakistani interior design brand. Each one is in the projects section with the full story.",
      },
      {
        heading: "After launch",
        body: "A website needs small changes every month: new products, prices, photos, a seasonal offer. I can keep it updated, look after hosting and backups, and help with content and social media through the virtual assistant service, or hand it over with a short guide so your own team can run it.",
      },
    ],
    faqs: [
      {
        q: "How much does a small business website cost?",
        a: "It depends on the number of pages and whether you need a shop or booking. Every project is quoted as a fixed price after a free call, so you know the full cost before anything starts.",
      },
      {
        q: "How long does it take?",
        a: "A brochure or local service site usually takes two to three weeks. An online shop with payments and a product catalogue takes longer, depending on the number of products and integrations.",
      },
      {
        q: "WordPress, Shopify or a custom site?",
        a: "Shopify suits a shop that wants simple, reliable selling. WordPress and WooCommerce suit businesses that publish a lot of content or want full control. A custom Laravel or React build suits anything with unusual workflows, such as stock control or a point of sale.",
      },
      {
        q: "Is SEO included?",
        a: "Yes, the basics are built in: clean page structure, titles and descriptions, schema markup, a sitemap, fast loading and Search Console set up. Ongoing content and link building can be added as a monthly service.",
      },
      {
        q: "Do I own the website?",
        a: "Yes. The domain, hosting account and content are in your name, and you get the logins. You can keep working with me or move to anyone else.",
      },
    ],
  },
];

/**
 * A side offer with its own page at /virtual-assistant. It stays out of
 * servicesData on purpose, so it is not listed among the engineering services
 * (their "Other services" rail, the /services ItemList), while the page
 * itself reuses the service layout.
 */
export const assistantService: Service = {
  slug: "virtual-assistant",
  path: "/virtual-assistant",
  hue: "var(--hue-automation)",
  name: "Virtual Assistant & Peer Developer",
  eyebrow: "Remote support",
  title: "Virtual Assistant and Peer Developer for Busy Founders",
  metaTitle: "Virtual Assistant & Peer Developer | Usama Munawar",
  metaDescription:
    "Remote help for founders and small teams: customer support, content and social media, website updates, and a fellow developer to pair with, sped up by AI.",
  intro:
    "An extra pair of hands that understands both the business and the code. I answer your customers, keep your content and website moving, and work alongside your developers as a peer, using AI tools to get more done in each hour.",
  outcomes: [
    { value: "Support", label: "Customer replies handled in your tone" },
    { value: "Content", label: "Posts, pages and updates published on time" },
    { value: "Peer dev", label: "A second developer for fixes, reviews and pairing" },
  ],
  stack: ["Email & live chat", "Social media", "WordPress", "WooCommerce", "Shopify", "GitHub", "n8n", "Claude / ChatGPT"],
  pitch: {
    title: "Want a hand with this?",
    text: "Tell me what keeps taking up your week on a free 30-minute call, and leave knowing what you could hand over.",
    heading: "Need an extra pair of",
    accent: "hands?",
    lead: "Tell me what keeps pulling you away from the work only you can do. We will work out what I can take over and how we would start.",
  },
  sections: [
    {
      heading: "What I can take off your plate",
      body: "Pick the work that keeps pulling you away from the parts of the business only you can do.",
      bullets: [
        "Customer support: replying to emails, chats and messages in your voice, and passing on what needs you",
        "Content and social media: drafting and scheduling posts, writing product descriptions, keeping pages current",
        "Website updates: new pages, product changes and fixes on WordPress, WooCommerce or Shopify",
        "Peer programming: bug fixes, small features, code reviews and pairing sessions with your developers",
      ],
    },
    {
      heading: "An assistant who can also read the code",
      body: "When a support message is really a bug, I can find it, reproduce it and often fix it, instead of forwarding it and waiting. When the same task comes up every week, I can automate it with n8n or a small script, so your hours go further each month. It is the difference between delegating tasks and delegating problems.",
    },
    {
      heading: "Working as your fellow developer",
      body: "For teams that need another developer rather than an assistant, I join your repository, follow your conventions and review process, and take tickets like any other team member. It also works for solo founders who code: a second pair of eyes on pull requests, someone to pair with on a tricky feature, and a person to ask before an architecture decision becomes expensive.",
    },
    {
      heading: "How we work together",
      body: "We start with a short call and a list of what you want handled. You give me my own logins with only the access the work needs, never your personal password. Early on, anything that goes out in your name gets your approval first; once the tone is right, you decide what I can send on my own. You get regular written updates at whatever rhythm suits you.",
    },
    {
      heading: "AI that speeds things up, with a human check",
      body: "AI tools draft replies, summarise long threads and write first versions, which is how more fits into each hour. I read and edit everything before it reaches a customer or goes live, and your customers' personal data is not pasted into tools that train on it.",
    },
  ],
  faqs: [
    {
      q: "What time zone do you work in?",
      a: "I am based in Lahore, Pakistan (UTC+5). Working hours are agreed up front so they overlap with yours, whether you are in Europe, the US or elsewhere.",
    },
    {
      q: "Hourly or monthly?",
      a: "Either: a set number of hours per week, or a monthly arrangement for ongoing work. We agree on it after the first call, once the tasks are clear.",
    },
    {
      q: "Can you mix assistant work and development?",
      a: "Yes, that is where this works best. A week might be customer replies and social posts on most days, plus a bug fix or a pull request review when your team needs one.",
    },
    {
      q: "Can I start small?",
      a: "Yes. Start with one area, such as your support inbox or your social media, and add more once you are comfortable with how I work.",
    },
  ],
};

/**
 * Fixed-scope jobs with their own landing pages, for people searching for the job itself
 * ("Asterisk upgrade service") rather than for a developer. Like assistantService they stay
 * out of servicesData; the matching section on each parent service page links here.
 */
export const upgradeServices: Service[] = [
  {
    slug: "asterisk-upgrade",
    path: "/asterisk-upgrade-service",
    hue: "var(--hue-realtime)",
    name: "Asterisk Upgrade Service",
    eyebrow: "Asterisk upgrades",
    title: "Asterisk Upgrade Service: Move to 22 or 24 LTS Without Dropping Calls",
    metaTitle: "Asterisk Upgrade Service: 22/24 LTS & PJSIP | Usama Munawar",
    metaDescription:
      "Fixed-price Asterisk upgrades to 22 or 24 LTS, including chan_sip to PJSIP and Macro to Gosub, tested on a copy with a rollback plan. From $600.",
    intro:
      "Asterisk 20 has been on security fixes only since 19 October 2026 and reaches end of life on 19 October 2027, and Asterisk 21 is already out of support. I move production PBXs and call centers to Asterisk 22 or 24 LTS, including the move from chan_sip to PJSIP, on a copy of your server first, with a rollback plan and a cut-over in your quiet hours.",
    outcomes: [
      { value: "From $600", label: "Fixed price for a single-server upgrade" },
      { value: "Copy first", label: "Tested on a clone before production is touched" },
      { value: "Rollback", label: "Old server kept ready until the new one has run a full business day" },
    ],
    stack: ["Asterisk 20 / 22 / 24", "PJSIP", "chan_sip", "FreePBX", "Dialplan & Gosub", "AGI / AMI", "CDR", "Linux"],
    pitch: {
      title: "Planning an Asterisk upgrade?",
      text: "Send your Asterisk version and a rough picture of your setup, and get a fixed quote after a free 30-minute call.",
      heading: "Get off an unsupported",
      accent: "Asterisk.",
      lead: "Tell me what you run today. You get a fixed price, a date and a rollback plan before anything changes on your server.",
    },
    sections: [
      {
        heading: "Who this is for",
        body: "You run Asterisk in production, for a call center or a business phone system, and one of these is true:",
        bullets: [
          "You are on Asterisk 13, 16, 18, 20 or 21, and your version is out of support or close to it",
          "Your trunks and phones still use chan_sip, which was removed in Asterisk 21",
          "Your dialplan relies on Macro(), Monitor() or DeadAGI, which newer versions removed",
          "The person who built the server has left, and nobody wants to touch it",
        ],
      },
      {
        heading: "What the upgrade includes",
        body: "Every upgrade follows the same steps, so nothing changes on your live server until the new version has proved itself.",
        bullets: [
          "An audit of the current server: version, modules in use, dialplan, trunks, queues, AGI scripts and anything compiled in by hand",
          "chan_sip peers converted to PJSIP endpoints, with registrations and codecs matched to your carriers and phones",
          "Macro() rewritten as Gosub(), Monitor() as MixMonitor() and other removed features replaced, so call flows behave as before",
          "A copy of your server upgraded and tested with real calls: inbound, outbound, queues, IVR, voicemail and recordings",
          "Cut-over in your quiet hours, with the old server left untouched as a rollback until the new one has run a full business day",
          "A written handover: what changed, how to roll back and what to watch in the first week",
        ],
      },
      {
        heading: "Asterisk 22 or 24: which one you get",
        body: "Asterisk 22 is fully supported until October 2028 and is what FreePBX 17 ships with. Asterisk 24, released on 5 November 2026, is supported for two years longer, until October 2031, and removes a few more old features. If you run FreePBX, or a distribution that does not support 24 yet, you go to 22; otherwise I usually recommend 24. Either way, the larger part of the work is the move off chan_sip and macros, and that carries over to every later version.",
      },
      {
        heading: "Price and timeline",
        body: "A single-server upgrade starts from $600. That covers a server with a few trunks, standard queues and an IVR. The price goes up with the number of servers, the amount of custom dialplan and AGI code, and whether chan_sip has to be converted. After a free 30-minute call and a look at your configuration, you get a fixed price and a date before any work starts. Most single-server upgrades take two to five working days from access to cut-over, most of it testing.",
        bullets: [
          "Fixes for one problem, such as one-way audio, a failing trunk or dropped registrations, start from $250",
          "Several servers, clusters and call centers with custom dialers are quoted per project",
        ],
      },
      {
        heading: "Access and safety",
        body: "I work over SSH or VPN with an account you create and can remove at any time. Nothing changes on the production server until the upgraded copy has passed test calls you have agreed to. Recordings, CDRs and voicemail are kept, and your customers' data stays on your servers. I sign an NDA first if you need one.",
      },
    ],
    faqs: [
      {
        q: "How much does an Asterisk upgrade cost?",
        a: "A single-server upgrade starts from $600, and a fix for one problem, such as one-way audio or a failing trunk, from $250. The price goes up with the version gap, the amount of custom dialplan and AGI code, and whether chan_sip has to move to PJSIP. You get a fixed price after a free 30-minute call, before any work starts.",
      },
      {
        q: "Will calls drop during the upgrade?",
        a: "Calls in progress are not touched. The upgrade happens on a copy of your server, and the cut-over is a planned switch in your quiet hours, usually a few minutes in which new calls cannot connect. If anything misbehaves, traffic goes back to the old server.",
      },
      {
        q: "Can I stay on chan_sip?",
        a: "Only on Asterisk 20 or older, and Asterisk 20 reaches end of life on 19 October 2027. chan_sip was removed in Asterisk 21, so every supported upgrade path includes moving your trunks and phones to PJSIP.",
      },
      {
        q: "Do you upgrade FreePBX systems?",
        a: "Yes. FreePBX 17 ships with Asterisk 22, and when I last checked Sangoma had not announced support for Asterisk 24, so on FreePBX the target is Asterisk 22. Custom dialplan and AGI scripts added outside the FreePBX interface are checked and moved like on any other server.",
      },
      {
        q: "What time zone do you work in?",
        a: "I am based in Lahore, Pakistan (UTC+5). Cut-overs are scheduled in your quiet hours, whatever your time zone.",
      },
    ],
  },
  {
    slug: "laravel-upgrade",
    path: "/laravel-upgrade-service",
    hue: "var(--hue-backend)",
    name: "Laravel Upgrade Service",
    eyebrow: "Laravel & PHP upgrades",
    title: "Laravel and PHP Upgrade Service, at a Fixed Price",
    metaTitle: "Laravel & PHP Upgrade Service, Fixed Price | Usama Munawar",
    metaDescription:
      "Fixed-price upgrades of production Laravel apps to Laravel 13 and current PHP, one version at a time with tests green. PHP 8.2 support ends 31 Dec 2026.",
    intro:
      "PHP 8.2 stops getting security fixes on 31 December 2026. Laravel 11 is already out of security support, and Laravel 12 loses it on 24 February 2027. I upgrade production Laravel apps one version at a time, with your tests green at each step and every step released on its own, so nothing breaks all at once.",
    outcomes: [
      { value: "From $800", label: "Fixed price for a one-version upgrade" },
      { value: "Step by step", label: "One major version per release, never a big bang" },
      { value: "Tests first", label: "Critical paths covered before any version changes" },
    ],
    stack: ["Laravel 10 to 13", "PHP 8.2 to 8.6", "Composer", "Pest / PHPUnit", "Rector", "GitHub Actions", "MySQL / PostgreSQL", "Docker"],
    pitch: {
      title: "Planning a Laravel upgrade?",
      text: "Tell me your Laravel and PHP versions, and get a fixed quote after a free 30-minute call.",
      heading: "Get onto a supported",
      accent: "Laravel.",
      lead: "Send your versions and what the app does. You get a fixed price and a step-by-step plan before any code changes.",
    },
    sections: [
      {
        heading: "Who this is for",
        body: "You run a Laravel app that your business depends on, and one of these is true:",
        bullets: [
          "It runs on PHP 8.2, which stops getting security fixes on 31 December 2026, or on an older PHP that already gets none",
          "It is on Laravel 11 or older, which no longer gets security fixes, or on Laravel 12, which loses them on 24 February 2027",
          "A package you depend on blocks the upgrade, and nobody has had time to replace it",
          "The app has few tests, so everyone is afraid to change the versions",
        ],
      },
      {
        heading: "What the upgrade includes",
        body: "The work is planned so that each change is small, reviewed and released on its own.",
        bullets: [
          "An audit: Laravel and PHP versions, every Composer package and whether it has a compatible release, test coverage and the deploy setup",
          "Tests added around sign-in, payments and your key workflows first, if the app has few",
          "PHP upgraded first and released on its own, with deprecations logged on staging before production",
          "Laravel upgraded one major version at a time (10 to 11 to 12 to 13), each step its own release with the tests green",
          "Blocking packages updated, replaced or patched, and abandoned ones swapped for maintained alternatives",
          "A CI job that runs your tests on the new PHP version, and a handover note listing everything that changed",
        ],
      },
      {
        heading: "Which versions you end up on",
        body: "Laravel 13, released on 17 March 2026, needs PHP 8.3 or newer and supports PHP 8.6 from version 13.44.0. For most apps I recommend Laravel 13 on PHP 8.4 or 8.5: packages support both well, and PHP 8.4 gets security fixes until the end of 2028. If a key package is not ready for Laravel 13 yet, we stop at Laravel 12 on a supported PHP version and plan the last step for later.",
      },
      {
        heading: "Price and timeline",
        body: "A one-version upgrade of a typical app starts from $800: one Laravel major version, or one PHP version, with the tests passing and the release in production. Jumping several versions, replacing packages or writing tests first adds to that. After a free 30-minute call and read access to the repository, you get a fixed price for an agreed scope before any work starts. A one-version upgrade usually takes one to two weeks from start to production release, most of it checking on staging.",
      },
      {
        heading: "How we work",
        body: "I work in a branch of your repository and open pull requests your team can review. Every step goes to staging first, and production releases happen at a time you choose, with the previous release one deploy away. I sign an NDA before seeing the code if you need one.",
      },
    ],
    faqs: [
      {
        q: "How much does a Laravel upgrade cost?",
        a: "Upgrading one Laravel major version, or one PHP version, starts from $800 for a typical app. The price goes up with how many versions you are jumping, how many packages need replacing and how little of the app is covered by tests. You get a fixed price after a free 30-minute call, before any work starts.",
      },
      {
        q: "Can you upgrade from Laravel 8 or 9?",
        a: "Yes. Older apps go up one major version at a time, so the quote covers several steps: Laravel 8 to 13 is five of them, and PHP usually has to move more than once along the way.",
      },
      {
        q: "Do you use automated tools like Laravel Shift or Rector?",
        a: "Yes, where they help: they handle many of the mechanical changes. What they cannot do is decide what to do about a blocking package, add the missing tests, check behaviour on staging and release safely, and that is most of the job.",
      },
      {
        q: "Will the app go down during the upgrade?",
        a: "Not for a normal upgrade. Each step is an ordinary deploy, and if something misbehaves, the previous release is one deploy away.",
      },
      {
        q: "What if the app has no tests?",
        a: "Then the first part of the job is a small set of tests around the paths that cost money when they break: sign-in, payments and your main workflows. They stay with you after the upgrade.",
      },
    ],
  },
];

/** Every page that uses the service layout outside /services/:slug. */
export const sideServices: Service[] = [assistantService, ...upgradeServices];

export const servicePath = (s: Service) => s.path ?? `/services/${s.slug}`;

export const getService = (slug?: string) => servicesData.find((s) => s.slug === slug);

/** Side offers, each on its own route rather than /services/:slug. */
export const getSideService = (slug: string) => sideServices.find((s) => s.slug === slug);
