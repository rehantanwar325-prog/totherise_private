import { MapPin, Search, Rocket, Shield } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import { SERVICES_WITH_PATHS } from '../content/services.js';

const localServices = [
  {
    icon: <Search size={22} />,
    title: 'Business websites',
    desc: 'Professional, mobile-friendly websites for shops, clinics, consultants, manufacturers and service businesses in Sikar.',
  },
  {
    icon: <Rocket size={22} />,
    title: 'E-commerce stores',
    desc: 'Online stores with product catalogues, cart, payments and delivery details so local customers can buy from you any time.',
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
];

const localFaqs = [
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
    q: 'Do you provide support after the website launches?',
    a: `Yes. We offer ongoing support for updates, fixes, performance improvements and new features. Support terms are agreed in your project proposal so you know what is included.`,
  },
];

export default function SikarPage() {
  return (
    <>
      <PageHero
        badge="Sikar, Rajasthan"
        title="Web Development Company in Sikar, Rajasthan"
        lead="Totherise helps businesses in Sikar look professional online, get found by local customers and turn website visitors into real enquiries."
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
              A local web development partner for Sikar businesses
            </h2>
            <p>
              When someone in Sikar needs a product or service, the first place they often look is Google. If your
              business has no website, or the site is slow and hard to use on a phone, you are invisible at exactly the
              moment a customer is deciding who to call. A clear, fast website gives you a fair chance to win that
              customer.
            </p>
            <p>
              Totherise is based in Sikar, Rajasthan. We work with local shops, service providers, clinics, consultants,
              manufacturers, schools and growing companies to build websites that are straightforward to use and built
              around how customers actually search and buy.
            </p>
            <p>
              Whether you need your first business website, a redesign of an outdated one, an online store or a custom
              web application, you deal directly with the people designing and building it. No layers of account
              managers and no jargon-only explanations.
            </p>
          </div>

          <aside className="pg-aside">
            <h2 className="pg-aside__title">Why local businesses choose us</h2>
            <ul className="pg-list pg-list--spaced">
              <li><strong>Based in Sikar:</strong> local context, modern standards.</li>
              <li><strong>Mobile-first:</strong> most local customers will find you on a phone.</li>
              <li><strong>Search-ready:</strong> metadata, schema, speed and structure built in.</li>
              <li><strong>One partner:</strong> websites, apps, automation and marketing under one roof.</li>
              <li><strong>Clear scope:</strong> a written plan and milestones before we start.</li>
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
              Websites that help local <span className="text-gradient">customers act</span>
            </h2>
            <p className="section-subtitle section-subtitle--dark">
              Practical digital products for businesses in and around Sikar, built to look good and perform even better.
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
        </div>
      </section>

      <section className="pg-section" id="local-experience">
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
              number and location obvious, explains your services in the words customers use, and gives visitors an easy
              way to enquire. We plan every page with those jobs in mind.
            </p>
            <p>
              Under the hood, we use modern tools such as React and Next.js, optimise images and scripts for speed, and
              add structured data that helps search engines understand your business. If you also want ongoing SEO or
              Google Ads, our digital marketing team can continue the work after launch.
            </p>
            <p>
              You can read more <a href="/about/">about our team and approach</a>, or see our full range of{' '}
              <a href="/services/">digital services</a> if you need apps, AI automation or custom software alongside your
              website.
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

      <section className="pg-section pg-section--alt" id="local-faq">
        <div className="container">
          <div className="pg-section__header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              Local questions
            </div>
            <h2 className="section-title section-title--dark">
              Web design in Sikar: <span className="text-gradient">FAQs</span>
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
