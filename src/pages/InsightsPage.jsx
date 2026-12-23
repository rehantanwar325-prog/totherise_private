import PageHero from '../components/PageHero.jsx';
import InsightCard from '../components/InsightCard.jsx';
import { INSIGHTS } from '../content/insights.js';
import { SERVICES_WITH_PATHS } from '../content/services.js';

export default function InsightsPage() {
  return (
    <>
      <PageHero
        badge="Insights"
        title="Practical Guides for Growing Businesses"
        lead="Clear, no-jargon guides on websites, AI automation and digital marketing, written for business owners who want useful answers without the technical fog."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Insights' }]}
        actions={
          <>
            <a href="/services/" className="btn-primary">Explore our services</a>
            <a href="/contact/" className="btn-secondary">Ask a question</a>
          </>
        }
      />

      <section className="pg-section" id="latest-guides">
        <div className="container">
          <div className="pg-section__header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              Latest guides
            </div>
            <h2 className="section-title section-title--dark">
              Straight answers to <span className="text-gradient">real business questions</span>
            </h2>
            <p className="section-subtitle section-subtitle--dark">
              Every guide explains the practical steps, the trade-offs and what to ask before you spend money.
            </p>
          </div>

          <div className="pg-related">
            {INSIGHTS.map((article) => (
              <InsightCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--alt" id="browse-topics">
        <div className="container pg-layout">
          <div className="pg-prose">
            <div className="section-badge">
              <span className="section-badge-dot" />
              Browse by topic
            </div>
            <h2 className="section-title section-title--dark" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.15rem)', marginBottom: '20px' }}>
              Learn the topic, then choose the service
            </h2>
            <p>
              If a guide matches a problem your business is facing, the next step is usually a focused conversation
              about the simplest way to solve it. You can read about each service below, or start with a question and
              we will point you to the right place.
            </p>
            <p>
              New guides are added as we hear the same practical questions from business owners. If there is a topic
              you want explained in plain language, <a href="/contact/">send it to us</a>. We may turn it into the next
              guide.
            </p>
            <div className="pg-actions" style={{ justifyContent: 'flex-start', marginTop: '26px' }}>
              <a href="/services/" className="btn-primary">View all services</a>
              <a href="/about/" className="btn-secondary">About Totherise</a>
            </div>
          </div>

          <aside className="pg-aside">
            <h2 className="pg-aside__title">Explore our services</h2>
            <ul className="pg-list pg-list--spaced">
              {SERVICES_WITH_PATHS.map((service) => (
                <li key={service.slug}>
                  <a className="pg-inline-link" href={service.path}>{service.title}</a>
                </li>
              ))}
            </ul>
            <p className="pg-aside__note">
              Based in Sikar, Rajasthan, working with businesses across India and internationally.
            </p>
          </aside>
        </div>
      </section>

      <section className="pg-cta-band">
        <div className="container">
          <div className="pg-cta-band__inner">
            <h2>Have a question that needs a more specific answer?</h2>
            <p>Tell us what your business needs. We will reply within 24 hours with practical next steps, not a sales script.</p>
            <div className="pg-actions">
              <a href="/contact/" className="btn-primary">Talk to Totherise</a>
              <a href="tel:+917851039925" className="btn-secondary">Call +91 7851039925</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
