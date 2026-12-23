import { articleReadingMinutes } from '../content/insights.js';

export default function InsightCard({ article }) {
  return (
    <article className="pg-related__card insight-card">
      <span className="pg-related__kicker">{article.category}</span>
      <h3 className="insight-card__title">
        <a href={article.path}>{article.title}</a>
      </h3>
      <p>{article.excerpt}</p>
      <div className="insight-card__meta">
        <span>{article.dateDisplay}</span>
        <span aria-hidden="true">&middot;</span>
        <span>{articleReadingMinutes(article)} min read</span>
      </div>
      <a className="pg-related__more" href={article.path} aria-label={`Read guide: ${article.title}`}>
        Read guide <span aria-hidden="true">&rarr;</span>
      </a>
    </article>
  );
}
