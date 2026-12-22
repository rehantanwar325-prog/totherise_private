import { pathForService } from './site.js';

// Each service powers its card on the homepage and a full landing page under
// /services/<slug>/. Copy is grounded in the services listed on the original
// Totherise site. Do not add client names, prices or results that are not real.
export const SERVICES = [
  {
    slug: 'web-development',
    icon: 'globe',
    title: 'Web Development',
    navLabel: 'Web Development',
    cardDescription:
      'Custom websites, modern web apps, e-commerce stores, and CMS solutions built with cutting-edge technologies.',
    features: ['React & Next.js', 'E-Commerce', 'Progressive Web Apps', 'API Integration'],
    metaTitle: 'Custom Web Development Services | Totherise',
    metaDescription:
      'Custom websites, e-commerce stores and web apps built with React, Next.js and modern APIs. Fast, mobile-friendly and SEO-ready. Talk to Totherise.',
    heroTitle: 'Custom Web Development Services That Grow Your Business',
    lead:
      'We design and build fast, mobile-friendly websites, e-commerce stores and web applications that make it easy for customers to find you and take action.',
    intro: [
      `A website should do more than look modern. It should load quickly, read clearly on a phone, rank for the services you offer and turn visitors into enquiries. Totherise builds custom websites and web apps around those outcomes, using React, Next.js and a modern, maintainable stack.`,
      `Every project starts with your business goals, not a template. Whether you need a company website, an online store or a customer portal, we map the pages and features you actually need, then design and develop them with clean code, strong SEO fundamentals and room to grow.`,
      `Based in Sikar, Rajasthan, our team works with businesses across India and abroad. If you already have a website that feels slow or outdated, we can also modernise it while protecting the pages that already bring you traffic.`,
    ],
    deliverables: [
      {
        title: 'Custom business websites',
        desc: 'A clear, professional website built around your services, proof and contact points, with a structure search engines can understand.',
      },
      {
        title: 'E-commerce stores',
        desc: 'Product catalogues, cart and checkout experiences, and Shopify or custom storefronts that make buying straightforward on every screen.',
      },
      {
        title: 'Web applications & PWAs',
        desc: 'Progressive Web Apps, dashboards and customer portals that feel like apps without forcing users to download one.',
      },
      {
        title: 'CMS & content management',
        desc: 'Easy-to-edit pages and collections so your team can update offers, blogs and product details without waiting on a developer.',
      },
      {
        title: 'API integrations',
        desc: 'Connect your site to payment gateways, CRMs, booking tools, AI assistants and other business systems through secure APIs.',
      },
      {
        title: 'SEO-ready foundations',
        desc: 'Clean URLs, structured headings, metadata, schema markup, sitemaps and fast page experience built in from day one.',
      },
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'Shopify', 'Progressive Web Apps', 'API integrations'],
    useCases: [
      'Service businesses that need a credible website and more qualified enquiries.',
      'Retailers and D2C brands launching or modernising an online store.',
      'Startups that need a landing page, MVP or web app built quickly and cleanly.',
      'Established companies consolidating outdated pages into a fast, well-structured site.',
    ],
    faqs: [
      {
        q: 'How much does a custom website cost?',
        a: `Every project is scoped individually because a five-page website and an e-commerce store need very different work. Share your requirements and we will send a written scope with deliverables and pricing, so there are no surprises.`,
      },
      {
        q: 'How long does a website take to build?',
        a: `Timelines depend on the number of pages, features and integrations. After discovery we agree on milestones and a delivery schedule before development starts.`,
      },
      {
        q: 'Will my website rank on Google?',
        a: `We build the technical foundations that help: fast, mobile-friendly pages, clean site structure, metadata, schema and a sitemap. Ranking also depends on your content, competition and ongoing activity. If you want continuous SEO, our digital marketing team can handle it.`,
      },
      {
        q: 'Can you redesign or maintain an existing website?',
        a: `Yes. We can redesign a dated website, improve its speed and structure, or take over ongoing maintenance. We review your current setup first and recommend the simplest path that protects what already works.`,
      },
    ],
    ctaTitle: 'Need a website that works as hard as you do?',
    ctaText: `Tell us about your business and what the website needs to achieve. We will reply within 24 hours with the next steps.`,
  },
  {
    slug: 'ai-automation',
    icon: 'bot',
    title: 'AI Automation',
    navLabel: 'AI Automation',
    cardDescription:
      'Intelligent chatbots, workflow automation, and AI-powered integrations that save hours of manual work.',
    features: ['AI Chatbots', 'Workflow Automation', 'Data Analytics', 'Custom AI Models'],
    metaTitle: 'AI Automation Services & Chatbots | Totherise',
    metaDescription:
      'Automate repetitive work with AI chatbots, workflow automation and custom AI integrations. Totherise builds practical AI systems for your business.',
    heroTitle: 'AI Automation Services That Save Your Team Hours',
    lead:
      'We build practical AI chatbots, automated workflows and custom integrations that take repetitive tasks off your team\'s plate, without adding complexity for your customers.',
    intro: [
      `Most growing businesses lose hours every week to work that software could handle: answering the same questions, copying data between tools, chasing follow-ups and preparing routine reports. AI automation lets you hand those repetitive steps to a reliable system so your team can focus on customers and decisions.`,
      `Totherise does not sell AI for its own sake. We start by understanding the workflow that slows you down, then combine AI models with automation tools and your existing applications. Common approaches include an AI chatbot on your website, workflow automation with Make.com, and custom AI features powered by OpenAI or Claude.`,
      `We also believe automation needs guardrails. Every build is tested against real scenarios, with human approval kept for sensitive actions and clear escalation paths for anything the system should not handle alone.`,
    ],
    deliverables: [
      {
        title: 'AI chatbots',
        desc: 'Website or messaging assistants trained on your services and FAQs that answer common questions and hand hot leads to your team.',
      },
      {
        title: 'Workflow automation',
        desc: 'Automated handoffs between forms, spreadsheets, CRMs, email and messaging tools using Make.com and custom code.',
      },
      {
        title: 'Custom AI integrations',
        desc: 'AI features embedded into your own tools, such as summarising enquiries, drafting replies or extracting details from documents for your review.',
      },
      {
        title: 'Data & reporting automation',
        desc: 'Bring information from multiple sources into one view and generate regular reports without manual copy-paste.',
      },
      {
        title: 'Lead handling on autopilot',
        desc: 'Capture enquiries from your website, qualify them with structured questions and route them to the right person with the context they need.',
      },
      {
        title: 'Testing, documentation & support',
        desc: 'We test the automation on realistic cases, document how it works and stay available to fix issues and improve it over time.',
      },
    ],
    technologies: ['OpenAI', 'Claude AI', 'Make.com', 'Python', 'Node.js', 'API integrations'],
    useCases: [
      'Customer support teams answering the same questions every day.',
      'Sales teams that need faster lead response and better follow-up.',
      'Operations teams copying data between spreadsheets, forms and dashboards.',
      'Business owners who want an AI assistant on their website but do not know where to start.',
    ],
    faqs: [
      {
        q: 'What can AI automation do for a small business?',
        a: `It can handle repetitive, rule-based work such as answering common customer questions, collecting enquiries, sending internal notifications and preparing routine reports. The right starting point is usually one high-volume task that costs your team time every week.`,
      },
      {
        q: 'Will AI replace my staff?',
        a: `Our aim is to remove repetitive tasks, not people. Automation handles the routine so your team can spend more time on relationships, decisions, creative work and exceptions that need a human.`,
      },
      {
        q: 'Can you connect AI to the tools we already use?',
        a: `Often, yes. We use Make.com and custom API integrations to connect forms, CRMs, spreadsheets, email and other apps. If a tool has an API or webhook, we can usually connect it. We confirm what is possible during discovery.`,
      },
      {
        q: 'How do we start an AI automation project?',
        a: `Tell us which task takes too much time and how it is done today. We will review it with you and suggest a practical first automation with a clear scope before any build begins.`,
      },
    ],
    ctaTitle: 'What task is eating your team\'s time?',
    ctaText: `Describe the workflow you want to simplify. We will tell you honestly whether automation is worth it and how we would approach it.`,
  },
  {
    slug: 'digital-marketing',
    icon: 'trending',
    title: 'Digital Marketing',
    navLabel: 'Digital Marketing',
    cardDescription:
      'Data-driven SEO, social media campaigns, PPC advertising, and content strategies that drive real results.',
    features: ['SEO Optimization', 'Social Media', 'PPC Campaigns', 'Content Strategy'],
    metaTitle: 'SEO, PPC & Digital Marketing Services | Totherise',
    metaDescription:
      'Grow your visibility and leads with technical SEO, content strategy, social media and Google and Meta Ads, managed by Totherise. Request a growth plan.',
    heroTitle: 'Digital Marketing Services Focused on Leads and Revenue',
    lead:
      'We combine search engine optimisation, content, social media and paid campaigns so the right people find your business and take action.',
    intro: [
      `Digital marketing works best when each channel supports the others. A well-optimised website earns trust and organic traffic, useful content answers real questions, and paid campaigns bring in leads while that authority grows. Totherise plans and manages these moving parts as one growth system.`,
      `We start with research: your goals, your customers, competitors and the state of your website. From there we build a strategy around the channels that fit your budget and market, then execute and measure against leads and sales rather than vanity metrics.`,
      `Our team works with SEO, social media, content and paid advertising, using Google Ads and Meta Ads alongside analytics. You get clear reporting on what was done, what it cost and what it produced, so you can make informed decisions.`,
    ],
    deliverables: [
      {
        title: 'SEO optimisation',
        desc: 'Technical fixes, on-page improvements, keyword mapping, local SEO and content recommendations that help your site earn qualified organic traffic.',
      },
      {
        title: 'Content strategy',
        desc: 'A practical plan for service pages, articles and updates that answer customer questions and support your priority keywords.',
      },
      {
        title: 'Social media',
        desc: 'Channel planning, content ideas and campaign support that keep your brand visible and give your audience reasons to engage.',
      },
      {
        title: 'PPC campaigns',
        desc: 'Search and social ad campaigns on Google Ads and Meta Ads, from keyword and audience research to ad copy, landing page advice and optimisation.',
      },
      {
        title: 'Local SEO',
        desc: 'Help local customers find you with optimised location pages, consistent business details and a Google-ready website structure.',
      },
      {
        title: 'Measurement & reporting',
        desc: 'Analytics setup and plain-language reports that show traffic quality, enquiries, calls and campaign performance.',
      },
    ],
    technologies: ['Google Ads', 'Meta Ads', 'SEO', 'Google Analytics', 'Search Console', 'Content Strategy'],
    useCases: [
      'Businesses that want more enquiries from Google search over time.',
      'Local service companies competing for customers in their city.',
      'Brands launching a new product or service that needs demand quickly.',
      'Companies spending on ads without clear reporting on what works.',
    ],
    faqs: [
      {
        q: 'How long does SEO take to show results?',
        a: `SEO is a long-term channel and timelines vary with your competition, website health and content. Some technical improvements show quickly, while ranking for competitive terms usually takes months of consistent work. We report on leading indicators such as indexing, impressions and rankings so you can see progress before sales arrive.`,
      },
      {
        q: 'How do you measure whether marketing is working?',
        a: `We focus on business outcomes: qualified enquiries, calls, form submissions and sales, alongside supporting metrics such as traffic and keyword rankings. Where tracking is not set up correctly, we fix measurement first.`,
      },
      {
        q: 'Do you manage Google Ads and Meta Ads?',
        a: `Yes. We plan, create and optimise campaigns on Google Ads and Meta Ads. Ad spend is paid to the advertising platform separately from our management work, and we agree on budgets before launching anything.`,
      },
      {
        q: 'Can you do SEO without a full website rebuild?',
        a: `Often, yes. We audit the existing site first and prioritise fixes that give the best return, whether that is metadata and content, site structure, speed or schema. If the platform is holding you back, we will say so and suggest a sensible path.`,
      },
    ],
    ctaTitle: 'Want a marketing plan tied to real business goals?',
    ctaText: `Tell us where you are today and what growth looks like for you. We will suggest a focused starting point for SEO, content or paid campaigns.`,
  },
  {
    slug: 'app-development',
    icon: 'smartphone',
    title: 'App Development',
    navLabel: 'App Development',
    cardDescription:
      'High-performance iOS and Android applications with seamless user experiences and robust backend systems.',
    features: ['iOS & Android', 'React Native', 'Flutter', 'Cloud Integration'],
    metaTitle: 'Mobile App Development for iOS & Android | Totherise',
    metaDescription:
      'From MVP to full product, Totherise builds iOS and Android apps with React Native and Flutter, backed by secure APIs and cloud integration.',
    heroTitle: 'iOS and Android App Development for Growing Businesses',
    lead:
      'From first MVP to a polished production app, we build mobile experiences that feel fast and natural, with a reliable backend behind them.',
    intro: [
      `Your customers already live on their phones. A well-built mobile app can make ordering, booking, tracking or working together far easier than a website alone. Totherise designs and develops iOS and Android applications using React Native and Flutter, choosing the approach that fits your product rather than forcing one technology.`,
      `We handle the whole build: product scoping, user experience, front-end development, backend APIs and cloud integration. That joined-up view matters because a beautiful app with a slow backend still frustrates users. Everything is tested together before launch.`,
      `Whether you are launching a new product with an MVP or replacing an older app that no longer keeps up, we plan the work in clear milestones so you can see progress and give feedback early.`,
    ],
    deliverables: [
      {
        title: 'Product discovery & MVP scoping',
        desc: 'Define the core user journeys, prioritise the must-have features and agree on a realistic path from idea to launch.',
      },
      {
        title: 'iOS & Android development',
        desc: 'Cross-platform apps built with React Native or Flutter that share code efficiently without sacrificing a smooth native feel.',
      },
      {
        title: 'Backend & API development',
        desc: 'Secure application programming interfaces (APIs), data storage and business logic built with Node.js, Python and cloud services.',
      },
      {
        title: 'Cloud integration',
        desc: 'Connect authentication, notifications, file storage, payments and other cloud services your app needs.',
      },
      {
        title: 'Testing & quality assurance',
        desc: 'Structured checks across devices and key user flows so bugs are found before your customers find them.',
      },
      {
        title: 'Store launch & ongoing updates',
        desc: 'Support with App Store and Google Play submission requirements, followed by maintenance and improvement after launch.',
      },
    ],
    technologies: ['React Native', 'Flutter', 'iOS', 'Android', 'Node.js', 'Python', 'Cloud services'],
    useCases: [
      'Businesses that want an app for bookings, appointments or enquiries.',
      'Retailers and restaurants planning ordering or loyalty apps.',
      'Field and delivery teams that need work updates on the move.',
      'Startups validating a new mobile product with a focused MVP.',
    ],
    faqs: [
      {
        q: 'Should I build a native app or a cross-platform app?',
        a: `For most business apps, React Native or Flutter is a smart choice because one codebase covers iOS and Android while still delivering a native-quality experience. If your product depends on specialised device features, we will tell you during discovery whether native development is worth the extra cost.`,
      },
      {
        q: 'How long does it take to develop an app?',
        a: `A focused MVP can take less time than a full production product with many integrations. Once we understand your required features, we break the work into milestones and give you a timeline before development starts.`,
      },
      {
        q: 'Do you also build the backend?',
        a: `Yes. We build the APIs, data layer and cloud integrations that power the app, or integrate with your existing services where that makes more sense.`,
      },
      {
        q: 'Do you maintain the app after launch?',
        a: `Yes. We offer ongoing support for fixes, operating system updates, performance improvements and new features as your product grows.`,
      },
    ],
    ctaTitle: 'Have an app idea or an app that needs rescuing?',
    ctaText: `Share your goals and the features you need. We will help you shape a practical scope and a clear development plan.`,
  },
  {
    slug: 'custom-software',
    icon: 'laptop',
    title: 'Custom Software',
    navLabel: 'Custom Software',
    cardDescription:
      'Tailor-made software solutions designed to solve unique business challenges and streamline complex operations.',
    features: ['Enterprise ERP', 'SaaS Development', 'Desktop Apps', 'Legacy Migration'],
    metaTitle: 'Custom Software & ERP Development | Totherise',
    metaDescription:
      'Tailor-made ERP platforms, SaaS products, desktop apps and legacy migrations built around your workflows. Tell Totherise what your team needs.',
    heroTitle: 'Custom Software Development Built Around Your Business',
    lead:
      'Off-the-shelf tools force you to work their way. We build tailored software, ERP platforms and SaaS products that fit how your business actually runs.',
    intro: [
      `When spreadsheets, disconnected apps and manual approvals start slowing a company down, custom software can remove the bottleneck. Totherise develops bespoke systems that match your processes, bring data together and give the right people the information they need.`,
      `We build enterprise resource planning (ERP) systems, software-as-a-service (SaaS) products, desktop applications and internal tools. If you rely on an older system that is costly to maintain, we can modernise it or migrate it step by step without losing the business rules that matter.`,
      `Good custom software is not about adding features. It is about making the important workflows simpler and more reliable. We spend time understanding how your team works today, then design technology around that reality, using a modern stack that can grow with you.`,
    ],
    deliverables: [
      {
        title: 'Enterprise ERP systems',
        desc: 'Connected modules for the core operations your teams share, such as customer records, inventory, attendance, fees, billing, approvals or reporting.',
      },
      {
        title: 'SaaS product development',
        desc: 'Multi-user web platforms with accounts, roles, subscriptions and dashboards, built to launch a product or scale an existing one.',
      },
      {
        title: 'Desktop applications',
        desc: 'Reliable desktop tools for teams that need offline access, direct hardware integration or a fast, focused workflow.',
      },
      {
        title: 'Legacy system migration',
        desc: 'Modernise outdated software in phases, moving data and workflows safely while keeping essential business rules intact.',
      },
      {
        title: 'Internal tools & dashboards',
        desc: 'Replace scattered spreadsheets with a single place for teams to capture data, track work and see the numbers that matter.',
      },
      {
        title: 'Integrations & automation',
        desc: 'Connect your custom system to payment tools, CRMs, communication platforms and AI workflows through secure APIs.',
      },
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'Python', 'REST APIs', 'Cloud infrastructure'],
    useCases: [
      'Companies outgrowing spreadsheets and manual tracking.',
      'Teams whose billing, inventory or operations live in disconnected tools.',
      'Founders building a SaaS product or industry-specific platform.',
      'Businesses with a legacy system that is slow, unsupported or expensive to change.',
    ],
    faqs: [
      {
        q: 'When is custom software better than an off-the-shelf tool?',
        a: `Off-the-shelf software is usually cheaper when it already matches your process. Custom software makes sense when your workflow is a real competitive advantage, when existing tools force costly workarounds, or when you need everything connected in one place.`,
      },
      {
        q: 'How do you make sure the software matches our workflow?',
        a: `We start with discovery, mapping how work moves through your team today. We agree on the key workflows and user roles before development, then show working software at milestones so you can steer it early.`,
      },
      {
        q: 'Can our new system connect with the tools we already use?',
        a: `In most cases, yes. We integrate through APIs and webhooks with services such as payment providers, messaging tools and AI platforms. During discovery we check what your existing tools allow.`,
      },
      {
        q: 'How is a project like this priced?',
        a: `Custom software is quoted per project after we understand the scope. We break the work into clear phases with defined deliverables, so you can prioritise what comes first and see exactly what you are paying for.`,
      },
    ],
    ctaTitle: 'Let\'s turn your operational headaches into a clean system.',
    ctaText: `Tell us about the workflow, spreadsheet or old software that is holding you back. We will suggest a sensible first phase.`,
  },
];

export const serviceBySlug = (slug) => SERVICES.find((service) => service.slug === slug);

export const SERVICES_WITH_PATHS = SERVICES.map((service) => ({
  ...service,
  path: pathForService(service.slug),
}));
