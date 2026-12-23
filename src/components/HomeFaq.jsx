const homeFaqs = [
  {
    q: 'What does Totherise do?',
    a: `Totherise is a digital agency in Sikar, Rajasthan. We build custom websites and web apps, develop iOS and Android apps, create custom software and ERP systems, automate workflows with AI, and run SEO, content, social media and paid advertising.`,
  },
  {
    q: 'Which businesses do you work with?',
    a: `We work with small and medium businesses, startups and established companies across industries. Our clients range from local service providers in Rajasthan to businesses elsewhere in India and abroad.`,
  },
  {
    q: 'How do I start a project with Totherise?',
    a: `Send us a message through the contact form, email us or call +91 7851039925. Tell us what you want to build or improve. We reply within 24 hours to understand your goals, then suggest a scope, approach and next steps before any work begins.`,
  },
  {
    q: 'Can you handle both my website and digital marketing?',
    a: `Yes. We build search-friendly websites and can continue with technical SEO, content, social media and Google or Meta Ads. Having one team for both means your website and campaigns are planned together.`,
  },
  {
    q: 'Do you provide support after launch?',
    a: `Yes. We offer ongoing support, maintenance and optimisation after launch. The exact response times and inclusions are agreed in your project proposal, so you know what to expect.`,
  },
  {
    q: 'Are you a local Sikar company or do you serve clients outside Rajasthan?',
    a: `Both. We are based in Sikar, Rajasthan and work closely with local businesses. We also serve clients across India and internationally through phone, email and video calls.`,
  },
];

export default function HomeFaq() {
  return (
    <>
      <section className="pg-section" id="why-totherise">
        <div className="container pg-layout">
          <div>
            <div className="section-badge">
              <span className="section-badge-dot" />
              Why Totherise
            </div>
            <h2 className="section-title section-title--dark">
              One team for the technology <span className="text-gradient">and the growth</span>
            </h2>
            <p className="home-why__lead">
              Most businesses do not wake up wanting &ldquo;a React developer&rdquo; or &ldquo;an AI workflow&rdquo;. They want
              more customers, fewer bottlenecks and a brand that looks credible online. We start with that outcome and
              then choose the right mix of web development, automation, software and marketing to get there.
            </p>
            <p className="home-why__lead">
              That is why our projects often start small and connected: a fast website with clean SEO foundations, an
              AI assistant that answers common questions, or an ad campaign that sends qualified leads to a landing
              page that converts. Once the basics work, we help you improve what matters most.
            </p>
            <div className="home-why__links">
              <a className="home-why__link" href="/services/">All services</a>
              <a className="home-why__link" href="/services/web-development/">Web development</a>
              <a className="home-why__link" href="/services/ai-automation/">AI automation</a>
              <a className="home-why__link" href="/services/digital-marketing/">Digital marketing</a>
              <a className="home-why__link" href="/services/app-development/">App development</a>
              <a className="home-why__link" href="/services/custom-software/">Custom software</a>
              <a className="home-why__link" href="/web-development-company-sikar/">Website development company in Sikar</a>
            </div>
          </div>

          <aside className="pg-aside">
            <h2 className="pg-aside__title">Good fits for a conversation</h2>
            <ul className="pg-list pg-list--spaced">
              <li>Your website looks dated, loads slowly or does not bring enquiries.</li>
              <li>Your team is spending hours on repetitive admin each week.</li>
              <li>You need an app, portal or internal system tailored to your work.</li>
              <li>You are running ads or publishing content without clear tracking.</li>
              <li>You want one reliable team for the next stage of growth.</li>
            </ul>
            <p className="pg-aside__note">
              Not sure which service you need? Describe the problem, not the solution. We will help you frame it.
            </p>
            <div className="pg-actions">
              <a href="/contact/" className="btn-primary">Talk to us</a>
            </div>
          </aside>
        </div>
      </section>

      <section className="pg-section pg-section--alt" id="faq">
        <div className="container">
          <div className="pg-section__header">
            <div className="section-badge">
              <span className="section-badge-dot" />
              Common questions
            </div>
            <h2 className="section-title section-title--dark">
              Questions businesses ask <span className="text-gradient">before we start</span>
            </h2>
            <p className="section-subtitle section-subtitle--dark">
              Short, honest answers about how Totherise works. For anything more specific, just ask.
            </p>
          </div>

          <div className="pg-faq">
            {homeFaqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p className="pg-faq__answer">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
