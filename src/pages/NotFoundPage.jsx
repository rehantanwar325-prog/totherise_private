export default function NotFoundPage() {
  return (
    <section className="pg-notfound">
      <div className="container">
        <span className="pg-notfound__code" aria-hidden="true">404</span>
        <h1>This page seems to have wandered off</h1>
        <p>
          The link may be old or mistyped. Head back to the homepage, or tell us what you were looking for and we will
          point you in the right direction.
        </p>
        <div className="pg-actions">
          <a href="/" className="btn-primary">Back to homepage</a>
          <a href="/contact/" className="btn-secondary">Contact us</a>
        </div>
      </div>
    </section>
  );
}
