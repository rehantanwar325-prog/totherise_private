import { Globe, Bot, TrendingUp, Smartphone, Laptop, CheckCircle2 } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Process from '../components/Process.jsx';
import { SERVICES_WITH_PATHS } from '../content/services.js';

const iconMap = {
  globe: <Globe size={24} />,
  bot: <Bot size={24} />,
  trending: <TrendingUp size={24} />,
  smartphone: <Smartphone size={24} />,
  laptop: <Laptop size={24} />,
};

const serviceFaqs = [
  {
    q: 'How do I know which service my business needs?',
    a: `Start with the problem, not the technology. If customers cannot find or trust you online, start with a website and SEO foundations. If your team is drowning in repetitive admin, look at automation first. Describe what is slowing you down and we will suggest the smallest useful starting point, even if that means a smaller project than you expected.`,
  },
  {
    q: 'Can you combine more than one service in a project?',
    a: `Yes, and many projects work better that way. A new website can be planned with SEO and an AI enquiry assistant from the start. An app often needs a secure backend and integrations. We scope the pieces together so they share the same structure, tracking and support.`,
  },
  {
    q: 'Do you only work with businesses in Sikar?',
    a: `We are based in Sikar, Rajasthan and work closely with local businesses. We also serve clients across India and internationally through phone, email and video calls. You can read more on our web development in Sikar page or contact us wherever you are based.`,
  },
  {
    q: 'How does a project usually start?',
    a: `You send a message, call us or use the contact form. We ask a few questions to understand your goals, then suggest an approach and next steps. If we are a good fit, you receive a written scope with deliverables, timeline and pricing before any work begins.`,
  },
  {
    q: 'How much will my project cost?',
    a: `Every project is quoted after we understand the scope, because a simple website and an online store need very different work. After discovery we send a written proposal with clear deliverables and pricing so you can decide without guesswork.`,
  },
];

const serviceChoices = [
  {
    problem: 'You need a credible website, online store or customer portal.',
    slug: 'web-development',
  },
  {
    problem: 'Your team answers the same questions or copies data between tools every day.',
    slug: 'ai-automation',
  },
  {
    problem: 'You want more local or organic enquiries from Google and your content.',
    slug: 'digital-marketing',
  },
  {
    problem: 'You need an app for customers, bookings or field teams.',
    slug: 'app-development',
  },
  {
    problem: 'Spreadsheets, manual approvals or old software are slowing operations.',
    slug: 'custom-software',
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="Our Services"
        title="Digital Services That Help Your Business Grow"
        lead="From your first professional website to AI automation, mobile apps and custom software, Totherise brings strategy, design, development and marketing under one roof."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Services' }]}
        actions={
          <>
            <a href="/contact/" className="btn-primary">Get a project quote</a>
            <a href="#services-list" className="btn-secondary">Explore services</a>
          </>
        }
      />

      <section className="pg-section" id="services-list">
        <div className="container">
          <div className="pg-section__header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              What we do
            </div>
            <h2 className="section-title section-title--dark">
              Five services, <span className="text-gradient">one growth team</span>
            </h2>
            <p className="section-subtitle section-subtitle--dark">
              Choose a single service or connect several together. Every engagement starts with your business goal and
              a clear written scope.
            </p>
          </div>

          <div className="pg-card-grid">
            {SERVICES_WITH_PATHS.map((service) => (
              <article className="pg-card pg-service-card" key={service.slug}>
                <span className="pg-card__icon" aria-hidden="true">{iconMap[service.icon]}</span>
                <h3>{service.title}</h3>
                <p>{service.cardDescription}</p>
                <ul className="pg-service-card__features">
                  {service.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a className="pg-related__more" href={service.path}>
                  Explore {service.title} <span aria-hidden="true">&rarr;</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--alt" id="which-service">
        <div className="container pg-layout">
          <div className="pg-prose">
            <div className="section-badge">
              <span className="section-badge-dot" />
              Where to start
            </div>
            <h2 className="section-title section-title--dark" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.15rem)', marginBottom: '20px' }}>
              Start with the problem, not the buzzword
            </h2>
            <p>
              Most business owners do not need "a React developer" or "an AI workflow". They need more qualified
              enquiries, a faster way to serve customers, fewer manual mistakes or a system that stops holding the team
              back. The right service is simply the shortest reliable path to that outcome.
            </p>
            <p>
              That is why we often recommend a focused first phase. A clear website with strong SEO foundations may
              bring more value than a complicated custom platform launched at the same time. An AI assistant that
              answers twenty common questions may save more time than an expensive automation nobody trusts. Once the
              first piece works, it is much easier to decide what to build next.
            </p>
            <p>
              If you are local to Rajasthan, our <a href="/web-development-company-sikar/">web development page for Sikar
              businesses</a> explains local website and SEO considerations in more detail. If you prefer to read before
              talking, our <a href="/insights/">insights section</a> covers website costs, AI chatbots and local SEO in
              plain language.
            </p>
            <p>
              Not sure where your problem fits? Describe it through our <a href="/contact/">contact page</a> and we
              will tell you which service is relevant, or whether you need one at all.
            </p>
          </div>

          <aside className="pg-aside">
            <h2 className="pg-aside__title">Match your problem to a service</h2>
            <ul className="pg-service-choices">
              {serviceChoices.map((item) => {
                const service = SERVICES_WITH_PATHS.find((entry) => entry.slug === item.slug);
                return (
                  <li key={item.slug}>
                    <p>{item.problem}</p>
                    <a className="pg-inline-link" href={service.path}>Start with {service.title} <span aria-hidden="true">&rarr;</span></a>
                  </li>
                );
              })}
            </ul>
            <p className="pg-aside__note">
              Still unsure? Send us the messy version. We ask questions before recommending anything.
            </p>
            <div className="pg-actions">
              <a href="/contact/" className="btn-primary">Describe your problem</a>
            </div>
          </aside>
        </div>
      </section>

      <Process />

      <section className="pg-section pg-section--alt" id="services-faq">
        <div className="container">
          <div className="pg-section__header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              Common questions
            </div>
            <h2 className="section-title section-title--dark">
              Questions businesses ask <span className="text-gradient">before choosing a service</span>
            </h2>
          </div>
          <div className="pg-faq">
            {serviceFaqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p className="pg-faq__answer">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section" id="next-steps">
        <div className="container">
          <div className="pg-section__header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              Helpful next steps
            </div>
            <h2 className="section-title section-title--dark">
              Read, compare, then <span className="text-gradient">talk to us</span>
            </h2>
          </div>
          <div className="pg-related">
            <a className="pg-related__card" href="/web-development-company-sikar/">
              <span className="pg-related__kicker">Local</span>
              <h3>Website Development Company in Sikar</h3>
              <p>How Totherise helps shops, clinics, consultants and growing companies in Sikar build websites that earn enquiries.</p>
              <span className="pg-related__more">Read more <span aria-hidden="true">&rarr;</span></span>
            </a>
            <a className="pg-related__card" href="/insights/choose-website-development-company-sikar/">
              <span className="pg-related__kicker">Hiring guide</span>
              <h3>How to Choose a Web Development Company</h3>
              <p>10 questions to ask before paying an advance, and the answers a good company should give.</p>
              <span className="pg-related__more">Read the hiring guide <span aria-hidden="true">&rarr;</span></span>
            </a>
            <a className="pg-related__card" href="/insights/website-cost-sikar-small-business/">
              <span className="pg-related__kicker">Guide</span>
              <h3>How Much Does a Website Cost?</h3>
              <p>What changes the price, what a good quote includes and how to compare proposals fairly.</p>
              <span className="pg-related__more">Read the guide <span aria-hidden="true">&rarr;</span></span>
            </a>
            <a className="pg-related__card" href="/insights/">
              <span className="pg-related__kicker">Insights</span>
              <h3>All Practical Guides</h3>
              <p>Plain-language guides on websites, AI automation, local SEO and making better digital decisions.</p>
              <span className="pg-related__more">Browse insights <span aria-hidden="true">&rarr;</span></span>
            </a>
          </div>
        </div>
      </section>

      <section className="pg-cta-band">
        <div className="container">
          <div className="pg-cta-band__inner">
            <h2>Have a project in mind? Let&apos;s find the right starting point.</h2>
            <p>Tell us what you want to build, improve or automate. We will reply within 24 hours with practical next steps.</p>
            <div className="pg-actions">
              <a href="/contact/" className="btn-primary">Get a project quote</a>
              <a href="tel:+917851039925" className="btn-secondary">Call +91 7851039925</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
