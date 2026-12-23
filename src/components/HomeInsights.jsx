import InsightCard from './InsightCard.jsx';
import { INSIGHTS } from '../content/insights.js';

export default function HomeInsights() {
  return (
    <section className="pg-section" id="insights">
      <div className="container">
        <div className="pg-section__header">
          <div className="section-badge">
            <span className="section-badge-dot" />
            Insights
          </div>
          <h2 className="section-title section-title--dark">
            Practical guides for <span className="text-gradient">growing businesses</span>
          </h2>
          <p className="section-subtitle section-subtitle--dark">
            Straight answers on websites, AI automation and local SEO, written for owners who want clarity before
            they spend.
          </p>
        </div>

        <div className="pg-related">
          {INSIGHTS.map((article) => (
            <InsightCard key={article.slug} article={article} />
          ))}
        </div>

        <p className="article-more">
          <a className="pg-inline-link" href="/insights/">View all insights <span aria-hidden="true">&rarr;</span></a>
        </p>
      </div>
    </section>
  );
}
