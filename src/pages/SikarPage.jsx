import { MapPin, Search, Rocket, Shield, Gauge, Code2 } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import { SERVICES_WITH_PATHS } from '../content/services.js';

const localServices = [
  {
    icon: <Search size={22} />,
    title: 'Business websites',
    desc: 'Professional, mobile-friendly websites for shops, clinics, consultants, manufacturers, schools and service businesses in Sikar.',
  },
  {
    icon: <Rocket size={22} />,
    title: 'E-commerce stores',
    desc: 'Online stores with product catalogues, cart, payments and delivery details, built on Shopify or a custom React and Next.js storefront.',
  },
  {
    icon: <MapPin size={22} />,
    title: 'Local SEO foundations',
    desc: 'Location-focused pages, clean site structure, metadata and schema that help Google understand where you work and who you serve.',
  },
  {
    icon: <Shield size={22} />,
    title: 'Booking and enquiry systems',
    desc: 'Appointment forms, booking flows and lead capture connected to your email, WhatsApp or CRM so enquiries do not get lost.',
  },
  {
    icon: <Gauge size={22} />,
    title: 'Website redesign and speed fixes',
    desc: 'Outdated or slow website? We rebuild it with a modern, lightweight structure so it loads quickly on mobile and looks credible on every screen.',
  },
  {
    icon: <Code2 size={22} />,
    title: 'Custom web apps and portals',
    desc: 'Customer portals, dashboards, internal tools and web applications built around how your team actually works.',
  },
];

const processSteps = [
  {
    lead: 'Discovery call:',
    text: 'We understand your business, your customers, the services you want to promote and what a good enquiry looks like. We also review what your website needs to do beyond looking good.',
  },
  {
    lead: 'Plan and scope:',
    text: 'You get a clear page plan, feature list, written scope, milestones and pricing before any design or code starts.',
  },
  {
    lead: 'Design and build:',
    text: 'We design mobile-first pages around your customers, structure the content so it is easy to read and build with modern tools such as React, Next.js, Shopify or a content management system where it fits. You review progress at milestones.',
  },
  {
    lead: 'Launch and improve:',
    text: 'Before going live we check speed, mobile layout, metadata, structured data, sitemap and analytics. After launch we stay available for support, content updates and new features.',
  },
];

const includedItems = [
  'Mobile-first layout tested across screen sizes',
  'Fast-loading pages with optimised images and scripts',
  'Unique page titles, descriptions, headings and clean URLs',
  'Structured data, sitemap and robots.txt set up properly',
  'Clear call, WhatsApp and enquiry options',
  'Analytics and Search Console setup',
  'A written scope, milestones and one point of contact',
  'Support after launch as agreed in your proposal',
];

const chooseRows = [
  [
    'Clear scope and pricing',
    'What exactly is included? Are content, SEO setup and support part of the quote?',
    'A written scope lets you compare proposals fairly and avoids surprise costs later.',
  ],
  [
    'Direct communication',
    'Will I speak with the people designing and building my website?',
    'Direct access means faster decisions and fewer things lost in translation.',
  ],
  [
    'Mobile speed and security',
    'How fast will the site load on a phone? Is HTTPS included?',
    'Most local customers search on mobile, and speed affects both rankings and enquiries.',
  ],
  [
    'SEO built into the build',
    'Will pages have proper titles, descriptions, headings, schema and clean URLs?',
    'Good technical foundations give every future article, ad and local SEO effort a fair chance.',
  ],
  [
    'Ownership and control',
    'Will I own my domain, content and accounts? Can I update content myself?',
    'You should never be locked out of the digital assets your business pays for.',
  ],
  [
    'Support after launch',
    'What happens if the site breaks or I need a change next month?',
    'A launch is the start. Clear support terms keep your site reliable as your business changes.',
  ],
];

const localFaqs = [
  {
    q: 'How do I choose the best website development company in Sikar?',
    a: `The best choice depends on your goals, budget and timeline. Compare companies on clear scope and pricing, direct access to the developers, mobile speed, SEO foundations, ownership of your domain and content, and support after launch. The checklist above explains what to ask, and you can test us against the same standard.`,
  },
  {
    q: 'Do you only work with businesses in Sikar?',
    a: `We are based in Sikar and enjoy working with local businesses, but we also serve clients across Rajasthan, India and internationally. Most communication can happen smoothly over phone, email and video calls.`,
  },
  {
    q: 'Can you help my business show up in local Google searches?',
    a: `We build the foundations that local search depends on: a fast, mobile-friendly website, clear service and location information, structured data and a Google Business Profile-ready setup. For ongoing local SEO, our digital marketing team can plan content and improvements month by month.`,
  },
  {
    q: 'How much does a website cost for a small business in Sikar?',
    a: `It depends on what the website needs to do. A straightforward business website costs less than an online store or custom booking system. Send us your requirements and we will give you a written scope with deliverables and pricing, so you can compare properly.`,
  },
  {
    q: 'Do you build e-commerce websites and online stores in Sikar?',
    a: `Yes. We build online stores with product catalogues, cart, payments and delivery details, using Shopify or a custom storefront built with React and Next.js. We can also connect the store to your marketing so more local customers find it.`,
  },
  {
    q: 'Can you redesign or speed up my existing website?',
    a: `Yes. If your current site looks outdated, loads slowly on mobile or is hard to update, we can review it and rebuild it on a modern, lightweight structure. During a redesign we plan redirects and protect the pages your customers already rely on.`,
  },
  {
    q: 'Do you offer SEO services in Sikar as well?',
    a: `Yes. Every website we build has strong SEO foundations such as clean structure, metadata, schema and fast loading. Beyond that, our digital marketing team handles ongoing SEO, Google Ads and Meta Ads for businesses in Sikar and across India.`,
  },
  {
    q: 'How long does a website take to build?',
    a: `Timelines depend on the number of pages, features and integrations. After discovery we agree on milestones and a delivery schedule before development starts, so you know what to expect at each stage.`,
  },
  {
    q: 'Do you provide support after the website launches?',
    a: `Yes. We offer ongoing support for updates, fixes, performance improvements and new features. Support terms are agreed in your project proposal so you know what is included.`,
  },
];

const relatedGuides = [
  {
    href: '/insights/website-cost-sikar-small-business/',
    kicker: 'Guide',
    title: 'How Much Does a Website Cost in Sikar?',
    desc: 'What changes the price, what a good quote includes and how to compare proposals fairly.',
    more: 'Read the cost guide',
  },
  {
    href: '/insights/local-seo-checklist-sikar-businesses/',
    kicker: 'Local SEO',
    title: 'Local SEO Checklist for Sikar Businesses',
    desc: 'A practical checklist to help your business show up in local Google searches.',
    more: 'Read the SEO checklist',
  },
  {
    href: '/insights/ai-chatbots-small-business-guide/',
    kicker: 'AI',
    title: 'AI Chatbots for Small Businesses',
    desc: 'What chatbots can handle, where they help and what still needs a human.',
    more: 'Read the chatbot guide',
  },
];

export default function SikarPage() {
  return (
    <>
      <PageHero
        badge="Sikar, Rajasthan · Website development"
        title="Best Website Development Company in Sikar, Rajasthan"
        lead="Searching for the best website development company in Sikar? Totherise designs and builds fast, mobile-friendly websites, online stores and web apps that help local businesses look credible, get found on Google and turn visitors into enquiries."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services/' },
          { label: 'Web Development in Sikar' },
        ]}
        actions={
          <>
            <a href="/contact/" className="btn-primary">Request a website quote</a>
            <a href="tel:+917851039925" className="btn-secondary">Call +91 7851039925</a>
          </>
        }
      />

      <section className="pg-section" id="local-overview">
        <div className="container pg-layout">
          <div className="pg-prose">
            <div className="section-badge">
              <span className="section-badge-dot" />
              Local web development
            </div>
            <h2 className="section-title section-title--dark" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.15rem)', marginBottom: '20px' }}>
              A Sikar web development team that starts with your customers
            </h2>
            <p>
              When someone in Sikar needs a product or service, the first place they look is usually Google, often on
              a phone. If your business has no website, or the site is slow and hard to use on mobile, you are
              invisible at the exact moment a customer is deciding who to call. A clear, fast website gives you a fair
              chance to win that customer.
            </p>
            <p>
              Totherise is a website development company based in Sikar, Rajasthan. We work with local shops, service
              providers, clinics, consultants, manufacturers, schools and growing companies to build websites that are
              straightforward to use and built around how customers actually search and buy.
            </p>
            <p>
              If you are comparing website development companies in Sikar, look beyond a pretty homepage. The best
              website development company in Sikar for your business is the one that understands your customers,
              explains its process in plain language, puts the scope in writing and stays available after launch. That
              is the standard we hold ourselves to on every project.
            </p>
            <p>
              Whether you need your first business website, a redesign of an outdated one, an online store or a custom
              web application, you deal directly with the people designing and building it. No layers of account
              managers and no jargon-only explanations. You can also read <a href="/insights/website-cost-sikar-small-business/">how much a website costs for a small business in Sikar</a> before you start asking for quotes.
            </p>
          </div>

          <aside className="pg-aside">
            <h2 className="pg-aside__title">Why local businesses choose Totherise</h2>
            <ul className="pg-list pg-list--spaced">
              <li><strong>Based in Sikar:</strong> local context and direct communication.</li>
              <li><strong>Mobile-first:</strong> designed for how your customers actually search.</li>
              <li><strong>Search-ready:</strong> titles, schema, speed and structure built in.</li>
              <li><strong>One partner:</strong> websites, apps, AI automation and marketing under one roof.</li>
              <li><strong>Clear scope:</strong> a written plan and milestones before we start.</li>
              <li><strong>Post-launch support:</strong> terms agreed in your proposal, so you know what is included.</li>
            </ul>
            <div className="pg-actions">
              <a href="/contact/" className="btn-primary">Talk about your website</a>
            </div>
          </aside>
        </div>
      </section>

      <section className="pg-section pg-section--alt" id="local-services">
        <div className="container">
          <div className="pg-section__header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              What we build in Sikar
            </div>
            <h2 className="section-title section-title--dark">
              Websites and web apps that help local <span className="text-gradient">customers act</span>
            </h2>
            <p className="section-subtitle section-subtitle--dark">
              From a simple business website to an online store or booking system, here is what we build for
              businesses in and around Sikar.
            </p>
          </div>

          <div className="pg-card-grid">
            {localServices.map((item) => (
              <article className="pg-card" key={item.title}>
                <span className="pg-card__icon" aria-hidden="true">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>

          <p className="section-subtitle section-subtitle--dark" style={{ marginTop: '30px', marginBottom: '14px' }}>
            Tools we choose from depending on your project:
          </p>
          <div className="pg-chips">
            {['React', 'Next.js', 'Node.js', 'Shopify', 'Progressive Web Apps', 'API integrations'].map((tool) => (
              <span className="pg-chip" key={tool}>{tool}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section" id="local-process">
        <div className="container pg-layout">
          <div className="pg-prose">
            <div className="section-badge">
              <span className="section-badge-dot" />
              How we work
            </div>
            <h2 className="section-title section-title--dark" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.15rem)', marginBottom: '20px' }}>
              From first call to launch: our website <span className="text-gradient">development process</span>
            </h2>
            <p>
              A website project should feel clear, not confusing. Here is how we take a business in Sikar from an idea
              to a live website that earns enquiries.
            </p>
            <ol className="article-steps">
              {processSteps.map((step) => (
                <li key={step.lead}><strong>{step.lead}</strong> {step.text}</li>
              ))}
            </ol>
            <p>
              Good communication matters as much as good code. Most of the project can run over phone, email and video
              calls, and you always know what is in progress, what is waiting for your feedback and what comes next.
            </p>
          </div>

          <aside className="pg-aside">
            <h2 className="pg-aside__title">What every Totherise website includes</h2>
            <ul className="pg-list pg-list--spaced">
              {includedItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="pg-aside__note">
              Need an online store, booking system or custom feature? Those are scoped separately so you know exactly
              what is included before you commit.
            </p>
            <div className="pg-actions">
              <a href="/contact/" className="btn-primary">Request a website quote</a>
            </div>
          </aside>
        </div>
      </section>

      <section className="pg-section pg-section--alt" id="local-experience">
        <div className="container pg-layout">
          <div className="pg-prose">
            <div className="section-badge">
              <span className="section-badge-dot" />
              More than a pretty page
            </div>
            <h2 className="section-title section-title--dark" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.15rem)', marginBottom: '20px' }}>
              Built to be found, trusted and contacted
            </h2>
            <p>
              A good local website does several jobs at once. It loads quickly on a mobile connection, makes your phone
              number and location obvious, explains your services in the words customers use, and gives visitors an
              easy way to enquire. We plan every page with those jobs in mind.
            </p>
            <p>
              Under the hood, we use modern tools such as React and Next.js, optimise images and scripts for speed,
              and add structured data that helps search engines understand your business. For online stores we work
              with Shopify or custom storefronts, and for content-heavy websites we can connect a content management
              system so your team can update pages without touching code.
            </p>
            <p>
              If you also want ongoing SEO, Google Ads, Meta Ads or an AI chatbot for your website or WhatsApp, our
              digital marketing and AI teams can continue the work after launch. Read more <a href="/about/">about our
              team and approach</a>, or see our full range of <a href="/services/">digital services</a> if you need
              apps, AI automation or custom software alongside your website.
            </p>
          </div>

          <aside className="pg-aside">
            <h2 className="pg-aside__title">All Totherise services</h2>
            <ul className="pg-list pg-list--spaced">
              {SERVICES_WITH_PATHS.map((service) => (
                <li key={service.slug}>
                  <a className="pg-inline-link" href={service.path}>{service.title}</a>
                </li>
              ))}
            </ul>
            <p className="pg-aside__note">
              Serving businesses in Sikar, across Rajasthan and throughout India, plus clients worldwide.
            </p>
          </aside>
        </div>
      </section>

      <section className="pg-section" id="how-to-choose">
        <div className="container">
          <div className="pg-section__header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              Choosing a partner
            </div>
            <h2 className="section-title section-title--dark">
              How to choose the best website development <span className="text-gradient">company in Sikar</span>
            </h2>
            <p className="section-subtitle section-subtitle--dark">
              The right partner depends on your business, your budget and your timeline. Use this checklist when
              comparing quotes from any website design company in Sikar, including Totherise.
            </p>
          </div>

          <div className="pg-prose" style={{ maxWidth: '1000px' }}>
            <div className="article-table-wrap" role="region" aria-label="How to choose a website development company in Sikar" tabIndex={0}>
              <table className="article-table">
                <thead>
                  <tr>
                    <th scope="col">What to check</th>
                    <th scope="col">Questions to ask</th>
                    <th scope="col">Why it matters</th>
                  </tr>
                </thead>
                <tbody>
                  {chooseRows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, cellIndex) => (
                        <td key={`${row[0]}-${cellIndex}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              A simple tip: before paying any advance, ask for a written scope and a short call. If a company cannot
              clearly explain what they will deliver, how the project will run and what happens after launch, keep
              looking. You can also judge a web developer by their own website: mobile speed, clear service pages,
              helpful content and working contact details are good signs. Ours is the site you are reading now, so
              hold us to the same standard.
            </p>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--alt" id="local-more">
        <div className="container">
          <div className="pg-section__header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              One local partner
            </div>
            <h2 className="section-title section-title--dark">
              More than a website: SEO, AI automation <span className="text-gradient">and apps</span>
            </h2>
            <p className="section-subtitle section-subtitle--dark">
              A website works even harder when people can find it and when routine work is handled automatically.
              Alongside web development, our Sikar team offers:
            </p>
          </div>

          <div className="pg-card-grid">
            <article className="pg-card">
              <span className="pg-card__icon" aria-hidden="true"><Search size={22} /></span>
              <h3>Digital marketing and SEO</h3>
              <p>
                Technical and local SEO, content strategy, Google Ads and Meta Ads. We set up tracking so you can see
                what people search for, which pages bring enquiries and where your budget goes.
              </p>
              <p>
                <a className="pg-inline-link" href="/services/digital-marketing/">Explore digital marketing services</a>
              </p>
            </article>
            <article className="pg-card">
              <span className="pg-card__icon" aria-hidden="true"><Rocket size={22} /></span>
              <h3>AI automation and chatbots</h3>
              <p>
                AI chatbots for websites and WhatsApp, workflow automation and internal tools that answer common
                customer questions, collect enquiries and reduce repetitive admin for your team.
              </p>
              <p>
                <a className="pg-inline-link" href="/services/ai-automation/">Explore AI automation services</a>
              </p>
            </article>
            <article className="pg-card">
              <span className="pg-card__icon" aria-hidden="true"><Code2 size={22} /></span>
              <h3>Mobile apps and custom software</h3>
              <p>
                Cross-platform mobile apps for iOS and Android, plus custom portals, dashboards and business software
                when off-the-shelf tools do not fit how your business works.
              </p>
              <p>
                <a className="pg-inline-link" href="/services/app-development/">App development</a>
                {' · '}
                <a className="pg-inline-link" href="/services/custom-software/">Custom software</a>
              </p>
            </article>
          </div>

          <p className="pg-note" style={{ marginTop: '28px', maxWidth: '920px' }}>
            Based in Sikar, we work with businesses in Sikar city and nearby towns such as Fatehpur, Laxmangarh,
            Nawalgarh, Khatu, Ringas and Sri Madhopur, as well as Jaipur and across Rajasthan. We also serve clients
            throughout India and overseas, with projects run smoothly over phone, email and video calls.
          </p>
        </div>
      </section>

      <section className="pg-section" id="local-faq">
        <div className="container">
          <div className="pg-section__header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              Local questions
            </div>
            <h2 className="section-title section-title--dark">
              Website development in Sikar: <span className="text-gradient">FAQs</span>
            </h2>
          </div>
          <div className="pg-faq">
            {localFaqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p className="pg-faq__answer">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--alt" id="local-guides">
        <div className="container">
          <div className="pg-section__header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              Helpful guides
            </div>
            <h2 className="section-title section-title--dark">
              Read before you hire a <span className="text-gradient">web developer in Sikar</span>
            </h2>
            <p className="section-subtitle section-subtitle--dark">
              Straight answers to the questions local business owners ask us most often.
            </p>
          </div>
          <div className="pg-related">
            {relatedGuides.map((guide) => (
              <a className="pg-related__card" href={guide.href} key={guide.href}>
                <span className="pg-related__kicker">{guide.kicker}</span>
                <h3>{guide.title}</h3>
                <p>{guide.desc}</p>
                <span className="pg-related__more">{guide.more} <span aria-hidden="true">&rarr;</span></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-cta-band">
        <div className="container">
          <div className="pg-cta-band__inner">
            <h2>Ready for a website that works for your Sikar business?</h2>
            <p>Tell us what you do and who you want to reach. We will reply within 24 hours with the next steps.</p>
            <div className="pg-actions">
              <a href="/contact/" className="btn-primary">Request a quote</a>
              <a href="mailto:rehantanwar325@gmail.com" className="btn-secondary">Email us</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
