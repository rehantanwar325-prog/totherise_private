import { Target, Settings, Shield, Rocket } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Process from '../components/Process.jsx';

const stats = [
  { value: '50+', label: 'Businesses helped across industries' },
  { value: '150+', label: 'Projects delivered' },
  { value: '5', label: 'Core service areas' },
  { value: '24/7', label: 'Support and automation mindset' },
];

const values = [
  {
    icon: <Target size={22} />,
    title: 'Clarity first',
    desc: 'No jargon walls or vague estimates. We explain what we recommend, why it matters to your business and what it will take.',
  },
  {
    icon: <Settings size={22} />,
    title: 'Craft that performs',
    desc: 'Clean code, thoughtful design and fast page experiences. We care about how the product feels and how well it works.',
  },
  {
    icon: <Shield size={22} />,
    title: 'Honest partnership',
    desc: 'If a simpler or smaller solution is right for you, we will say so. We would rather earn a long-term partner than sell a bloated project.',
  },
  {
    icon: <Rocket size={22} />,
    title: 'Built for the long run',
    desc: 'We build systems you can grow with, document how they work and stay available for support after launch.',
  },
];

const stack = ['React', 'Next.js', 'Node.js', 'Python', 'OpenAI', 'Claude AI', 'Make.com', 'Shopify', 'Google Ads', 'Meta Ads'];

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About Totherise"
        title="We Turn Business Ambitions Into Working Digital Products"
        lead="Totherise is a team of developers, AI engineers and digital marketers combining creativity and technology to help businesses grow with confidence."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'About Us' }]}
        actions={
          <>
            <a href="/contact/" className="btn-primary">Work with us</a>
            <a href="/#services" className="btn-secondary">Explore our services</a>
          </>
        }
      />

      <section className="pg-section" id="who-we-are">
        <div className="container pg-layout">
          <div className="pg-prose">
            <div className="section-badge">
              <span className="section-badge-dot" />
              Who we are
            </div>
            <h2 className="section-title section-title--dark" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.15rem)', marginBottom: '20px' }}>
              One team for technology and growth
            </h2>
            <p>
              Totherise began with a simple belief: businesses should not have to choose between a good-looking website
              and one that actually brings customers. We bring developers, AI engineers and digital marketers together
              so strategy, design, code and marketing pull in the same direction.
            </p>
            <p>
              From our base in Sikar, Rajasthan, we have worked with 50+ businesses across industries. Some needed a
              credible website that finally matched their ambition. Others needed an online store, a mobile app,
              custom software to replace spreadsheets, or an AI workflow that gave their team hours back each week.
            </p>
            <p>
              Today we partner with clients across India and abroad on web development, AI automation, digital
              marketing, app development and custom software. The tools change from project to project. The standard
              does not.
            </p>
          </div>

          <aside className="pg-aside">
            <h2 className="pg-aside__title">Totherise at a glance</h2>
            <div className="pg-stats">
              {stats.map((stat) => (
                <div className="pg-stat" key={stat.label}>
                  <span className="pg-stat__value">{stat.value}</span>
                  <span className="pg-stat__label">{stat.label}</span>
                </div>
              ))}
            </div>
            <p className="pg-aside__note">
              Based in Sikar, Rajasthan, India. Working with businesses locally, across India and worldwide.
            </p>
          </aside>
        </div>
      </section>

      <section className="pg-section pg-section--alt" id="values">
        <div className="container">
          <div className="pg-section__header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              What we believe
            </div>
            <h2 className="section-title section-title--dark">
              Four principles behind <span className="text-gradient">every project</span>
            </h2>
            <p className="section-subtitle section-subtitle--dark">
              These values shape how we scope, build and support the work we take on.
            </p>
          </div>

          <div className="pg-card-grid">
            {values.map((value) => (
              <article className="pg-card" key={value.title}>
                <span className="pg-card__icon" aria-hidden="true">{value.icon}</span>
                <h3>{value.title}</h3>
                <p>{value.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Process />

      <section className="pg-section" id="where-we-work">
        <div className="container pg-layout">
          <div className="pg-prose">
            <div className="section-badge">
              <span className="section-badge-dot" />
              Where we work
            </div>
            <h2 className="section-title section-title--dark" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.15rem)', marginBottom: '20px' }}>
              Local roots, modern stack, global clients
            </h2>
            <p>
              Being based in Sikar keeps us close to the realities of growing businesses in Rajasthan: tight budgets,
              busy owners and customers who expect answers fast. Those same principles shape how we work with every
              client, wherever they are.
            </p>
            <p>
              If you are looking for a <a href="/web-development-company-sikar/">web development company in Sikar</a>,
              start there for local details. For everything else, explore our services or send us a message. We reply
              to new enquiries within 24 hours.
            </p>
            <div className="pg-chips" style={{ marginTop: '22px' }}>
              {stack.map((item) => (
                <span className="pg-chip" key={item}>{item}</span>
              ))}
            </div>
          </div>

          <aside className="pg-aside">
            <h2 className="pg-aside__title">What we can help you with</h2>
            <ul className="pg-list pg-list--spaced">
              <li><a className="pg-inline-link" href="/services/web-development/">Custom websites and e-commerce stores</a></li>
              <li><a className="pg-inline-link" href="/services/ai-automation/">AI chatbots and workflow automation</a></li>
              <li><a className="pg-inline-link" href="/services/digital-marketing/">SEO, social media and paid campaigns</a></li>
              <li><a className="pg-inline-link" href="/services/app-development/">iOS and Android app development</a></li>
              <li><a className="pg-inline-link" href="/services/custom-software/">Custom software, ERP and SaaS platforms</a></li>
            </ul>
            <div className="pg-actions">
              <a href="/contact/" className="btn-primary">Tell us what you need</a>
            </div>
          </aside>
        </div>
      </section>

      <section className="pg-cta-band">
        <div className="container">
          <div className="pg-cta-band__inner">
            <h2>Let&apos;s build something your business is proud of</h2>
            <p>Share your idea, problem or existing setup. We will help you decide on the most sensible next step.</p>
            <div className="pg-actions">
              <a href="/contact/" className="btn-primary">Start a conversation</a>
              <a href="tel:+917851039925" className="btn-secondary">Call +91 7851039925</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
