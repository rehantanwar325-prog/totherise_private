export default function PageHero({ badge, title, lead, actions, breadcrumbs }) {
  return (
    <section className="pg-hero">
      <div className="container pg-hero__inner">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="crumbs" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <span key={`${crumb.label}-${index}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '9px' }}>
                  {crumb.path && !isLast ? (
                    <a href={crumb.path}>{crumb.label}</a>
                  ) : (
                    <span aria-current={isLast ? 'page' : undefined}>{crumb.label}</span>
                  )}
                  {!isLast && <span className="crumbs__sep" aria-hidden="true">/</span>}
                </span>
              );
            })}
          </nav>
        )}

        {badge && (
          <div className="section-badge pg-hero__badge">
            <span className="section-badge-dot" />
            {badge}
          </div>
        )}

        <h1 className="pg-hero__title">{title}</h1>
        {lead && <p className="pg-hero__lead">{lead}</p>}
        {actions && <div className="pg-hero__actions">{actions}</div>}
      </div>
    </section>
  );
}
