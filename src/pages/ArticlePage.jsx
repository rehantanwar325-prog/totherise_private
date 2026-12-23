import PageHero from '../components/PageHero.jsx';
import RichText from '../components/RichText.jsx';
import InsightCard from '../components/InsightCard.jsx';
import { INSIGHTS, articleReadingMinutes, insightBySlug } from '../content/insights.js';
import { SERVICES_WITH_PATHS } from '../content/services.js';

export default function ArticlePage({ article }) {
  const minutes = articleReadingMinutes(article);
  const relatedServices = (article.relatedServices || [])
    .map((slug) => SERVICES_WITH_PATHS.find((service) => service.slug === slug))
    .filter(Boolean);
  const relatedArticles = (article.relatedInsights || [])
    .map((slug) => insightBySlug(slug))
    .filter(Boolean);

  return (
    <>
      <PageHero
        badge={article.category}
        title={article.title}
        lead={article.heroLead}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Insights', path: '/insights/' },
          { label: article.shortTitle || article.title },
        ]}
      />

      <section className="pg-section" id="article-body">
        <div className="container pg-layout pg-layout--article">
          <article className="pg-prose article-body">
            <p className="article-meta">
              By <a href="/about/">Totherise Team</a>
              <span aria-hidden="true">&middot;</span>
              Updated {article.dateDisplay}
              <span aria-hidden="true">&middot;</span>
              {minutes} min read
            </p>

            <div className="article-keypoints">
              <h2>Key takeaways</h2>
              <ul>
                {article.keyPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            {article.sections.map((section) => (
              <section className="article-section" id={section.id} key={section.id}>
                <h2>{section.heading}</h2>

                {(section.paragraphs || []).map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>
                    <RichText text={paragraph} />
                  </p>
                ))}

                {section.table && (
                  <div
                    className="article-table-wrap"
                    role="region"
                    aria-label={section.heading}
                    tabIndex={0}
                  >
                    <table className="article-table">
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th scope="col" key={header}>{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell, cellIndex) => (
                              <td key={`${row[0]}-${cellIndex}`}>
                                <RichText text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.bullets && (
                  <ul className="article-list">
                    {section.bullets.map((item) => (
                      <li key={item}><RichText text={item} /></li>
                    ))}
                  </ul>
                )}

                {section.steps && (
                  <ol className="article-steps">
                    {section.steps.map((item) => (
                      <li key={item}><RichText text={item} /></li>
                    ))}
                  </ol>
                )}
              </section>
            ))}

            <section className="article-section" id="faqs">
              <h2>Frequently asked questions</h2>
              <div className="pg-faq article-faq">
                {article.faqs.map((faq) => (
                  <details key={faq.q}>
                    <summary>{faq.q}</summary>
                    <p className="pg-faq__answer"><RichText text={faq.a} /></p>
                  </details>
                ))}
              </div>
            </section>
          </article>

          <aside className="pg-aside article-aside">
            <h2 className="pg-aside__title">On this page</h2>
            <ul className="pg-list article-toc">
              <li><a className="pg-inline-link" href="#article-body">Key takeaways</a></li>
              {article.sections.map((section) => (
                <li key={section.id}>
                  <a className="pg-inline-link" href={`#${section.id}`}>{section.heading}</a>
                </li>
              ))}
              <li><a className="pg-inline-link" href="#faqs">Frequently asked questions</a></li>
            </ul>

            {relatedServices.length > 0 && (
              <div className="article-aside__block">
                <h2 className="pg-aside__title">Related services</h2>
                <ul className="pg-list pg-list--spaced">
                  {relatedServices.map((service) => (
                    <li key={service.slug}>
                      <a className="pg-inline-link" href={service.path}>{service.title}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="article-aside__block">
              <p className="pg-aside__note">
                Have a question about your own project? Tell us what you are trying to achieve and we will point you
                in the right direction.
              </p>
              <div className="pg-actions">
                <a href="/contact/" className="btn-primary">Ask Totherise</a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {relatedArticles.length > 0 && (
        <section className="pg-section pg-section--alt" id="related-reading">
          <div className="container">
            <div className="pg-section__header">
              <div className="section-badge">
                <span className="section-badge-dot" />
                Keep reading
              </div>
              <h2 className="section-title section-title--dark">
                More guides for <span className="text-gradient">growing businesses</span>
              </h2>
            </div>
            <div className="pg-related">
              {relatedArticles.map((item) => (
                <InsightCard key={item.slug} article={item} />
              ))}
            </div>
            <p className="article-more">
              <a className="pg-inline-link" href="/insights/">View all insights <span aria-hidden="true">&rarr;</span></a>
            </p>
          </div>
        </section>
      )}

      <section className="pg-cta-band">
        <div className="container">
          <div className="pg-cta-band__inner">
            <h2>{article.ctaTitle}</h2>
            <p>{article.ctaText}</p>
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
