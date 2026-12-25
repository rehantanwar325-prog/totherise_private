import { CheckCircle2 } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Process from '../components/Process.jsx';
import InsightCard from '../components/InsightCard.jsx';
import { serviceBySlug } from '../content/services.js';
import { insightBySlug } from '../content/insights.js';

const RELATED = {
  'web-development': ['ai-automation', 'digital-marketing', 'app-development'],
  'ai-automation': ['web-development', 'custom-software', 'digital-marketing'],
  'digital-marketing': ['web-development', 'ai-automation', 'app-development'],
  'app-development': ['web-development', 'custom-software', 'ai-automation'],
  'custom-software': ['ai-automation', 'web-development', 'app-development'],
};

const RELATED_INSIGHTS = {
  'web-development': ['website-design-sikar-what-customers-check', 'choose-website-development-company-sikar', 'website-cost-sikar-small-business', 'website-redesign-checklist-small-business'],
  'ai-automation': ['ai-chatbots-small-business-guide', 'website-cost-sikar-small-business'],
  'digital-marketing': ['local-seo-checklist-sikar-businesses', 'choose-website-development-company-sikar', 'website-design-sikar-what-customers-check'],
  'app-development': ['ai-chatbots-small-business-guide'],
  'custom-software': ['ai-chatbots-small-business-guide'],
};

export default function ServicePage({ service }) {
  const related = (RELATED[service.slug] || [])
    .map((slug) => serviceBySlug(slug))
    .filter(Boolean);
  const relatedInsights = (RELATED_INSIGHTS[service.slug] || [])
    .map((slug) => insightBySlug(slug))
    .filter(Boolean);

  return (
    <>
      <PageHero
        badge="Our Services"
        title={service.heroTitle}
        lead={service.lead}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services/' },
          { label: service.title },
        ]}
        actions={
          <>
            <a href="/contact/" className="btn-primary">Get a project quote</a>
            <a href="#deliverables" className="btn-secondary">See what is included</a>
          </>
        }
      />

      <section className="pg-section" id="overview">
        <div className="container pg-layout">
          <div className="pg-prose">
            <h2 className="section-title section-title--dark" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.15rem)', marginBottom: '20px' }}>
              Overview
            </h2>
            {service.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>

          <aside className="pg-aside">
            <h2 className="pg-aside__title">Is this service right for you?</h2>
            <ul className="pg-list pg-list--spaced">
              {service.useCases.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="pg-actions">
              <a href="/contact/" className="btn-primary">Discuss your project</a>
            </div>
          </aside>
        </div>
      </section>

      <section className="pg-section pg-section--alt" id="deliverables">
        <div className="container">
          <div className="pg-section__header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              What you get
            </div>
            <h2 className="section-title section-title--dark">
              What&apos;s <span className="text-gradient">included</span>
            </h2>
            <p className="section-subtitle section-subtitle--dark">
              Every engagement is scoped to your goals. These are the building blocks we use to get you there.
            </p>
          </div>

          <div className="pg-card-grid">
            {service.deliverables.map((item) => (
              <article className="pg-card" key={item.title}>
                <span className="pg-card__icon" aria-hidden="true">
                  <CheckCircle2 size={22} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section" id="technologies">
        <div className="container pg-layout">
          <div className="pg-prose">
            <div className="section-badge">
              <span className="section-badge-dot" />
              Tools &amp; technologies
            </div>
            <h2 className="section-title section-title--dark" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.15rem)', marginBottom: '18px' }}>
              Built with the right tools for the job
            </h2>
            <p>
              We choose technology based on your requirements, budget and long-term plans, not trends. Here is the
              stack we commonly use for {service.title.toLowerCase()} projects.
            </p>
            <div className="pg-chips" style={{ marginTop: '8px' }}>
              {service.technologies.map((tech) => (
                <span className="pg-chip" key={tech}>{tech}</span>
              ))}
            </div>
            <p className="pg-note">
              Not sure which approach fits your business? Share your requirements and we will explain the options in
              plain language, including the trade-offs.
            </p>
          </div>

          <aside className="pg-aside">
            <h2 className="pg-aside__title">Working with Totherise</h2>
            <ul className="pg-list pg-list--spaced">
              <li>Based in Sikar, Rajasthan, working with businesses across India and abroad.</li>
              <li>A clear written scope and milestones before development begins.</li>
              <li>One team for strategy, design, development and launch.</li>
              <li>Ongoing support and improvement after your project goes live.</li>
            </ul>
            <p className="pg-aside__note">
              We reply to new enquiries within 24 hours. Tell us what you are trying to achieve and we will tell you
              honestly whether we are the right fit.
            </p>
          </aside>
        </div>
      </section>

      <Process />

      <section className="pg-section pg-section--alt" id="faq">
        <div className="container">
          <div className="pg-section__header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              Common questions
            </div>
            <h2 className="section-title section-title--dark">
              {service.title} <span className="text-gradient">FAQs</span>
            </h2>
            <p className="section-subtitle section-subtitle--dark">
              Straight answers to the questions we hear most often about {service.title.toLowerCase()}.
            </p>
          </div>

          <div className="pg-faq">
            {service.faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p className="pg-faq__answer">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-section" id="related">
        <div className="container">
          <div className="pg-section__header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              Related services
            </div>
            <h2 className="section-title section-title--dark">
              Explore <span className="text-gradient">more ways we can help</span>
            </h2>
          </div>

          <div className="pg-related">
            {related.map((item) => (
              <a className="pg-related__card" href={item.path} key={item.slug}>
                <span className="pg-related__kicker">Service</span>
                <h3>{item.title}</h3>
                <p>{item.cardDescription}</p>
                <span className="pg-related__more">Read more <span aria-hidden="true">&rarr;</span></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {relatedInsights.length > 0 && (
        <section className="pg-section pg-section--alt" id="related-insights">
          <div className="container">
            <div className="pg-section__header">
              <div className="section-badge">
                <span className="section-badge-dot" />
                Helpful guides
              </div>
              <h2 className="section-title section-title--dark">
                Read more about <span className="text-gradient">{service.title.toLowerCase()}</span>
              </h2>
            </div>
            <div className="pg-related">
              {relatedInsights.map((article) => (
                <InsightCard key={article.slug} article={article} />
              ))}
            </div>
            <p className="article-more">
              <a className="pg-inline-link" href="/insights/">View all insights <span aria-hidden="true">&rarr;</span></a>
            </p>
            {service.slug === 'web-development' && (
              <p className="article-more">
                <a className="pg-inline-link" href="/web-development-company-sikar/">Best website development company in Sikar <span aria-hidden="true">&rarr;</span></a>
              </p>
            )}
          </div>
        </section>
      )}

      <section className="pg-cta-band">
        <div className="container">
          <div className="pg-cta-band__inner">
            <h2>{service.ctaTitle}</h2>
            <p>{service.ctaText}</p>
            <div className="pg-actions">
              <a href="/contact/" className="btn-primary">Start your project</a>
              <a href="tel:+917851039925" className="btn-secondary">Call +91 7851039925</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
