import { SITE, pathForService } from '../content/site.js';
import { SERVICES } from '../content/services.js';
import { INSIGHTS, articleWordCount, articleReadingMinutes } from '../content/insights.js';
import { SIKAR_FAQS } from '../content/sikarFaqs.js';

export const CONTENT_UPDATED = '2026-12-26';
export const HOME_TITLE = 'Totherise | Web Development, AI & Digital Marketing';
export const HOME_DESCRIPTION =
  'Totherise is a digital agency in Sikar, Rajasthan. We build websites, mobile apps, AI automation and digital marketing that help businesses grow.';

const serviceRoutes = SERVICES.map((service) => ({
  path: pathForService(service.slug),
  kind: 'service',
  serviceSlug: service.slug,
  pageName: service.heroTitle,
  title: service.metaTitle,
  description: service.metaDescription,
  breadcrumbs: [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services/' },
    { label: service.title },
  ],
}));

const articleRoutes = INSIGHTS.map((article) => ({
  path: article.path,
  kind: 'article',
  articleSlug: article.slug,
  pageName: article.title,
  title: article.metaTitle,
  description: article.metaDescription,
  breadcrumbs: [
    { label: 'Home', path: '/' },
    { label: 'Insights', path: '/insights/' },
    { label: article.shortTitle || article.title },
  ],
}));

export const ROUTES = [
  {
    path: '/',
    kind: 'home',
    pageName: 'Totherise: Web Development, AI Automation & Digital Marketing',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    breadcrumbs: [],
  },
  {
    path: '/services/',
    kind: 'servicesHub',
    pageName: 'Digital Services by Totherise',
    title: 'Digital Services in Sikar | Web, AI & Marketing | Totherise',
    // Raw HTML escapes "&" as &amp; for one extra byte; decoded length is 59.
    description:
      'Explore Totherise digital services: custom websites, AI automation, SEO and digital marketing, mobile apps and custom software for businesses in India.',
    breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Services' }],
  },
  ...serviceRoutes,
  {
    path: '/insights/',
    kind: 'insights',
    pageName: 'Totherise Insights: Practical Guides for Growing Businesses',
    title: 'Insights on Web, AI & Digital Marketing | Totherise',
    description:
      'Practical guides for growing businesses: website costs, AI chatbots, local SEO and more, written in plain language by the Totherise team.',
    breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Insights' }],
  },
  ...articleRoutes,
  {
    path: '/about/',
    kind: 'about',
    pageName: 'About Totherise',
    title: 'About Totherise | Web, AI & Software Team in India',
    description:
      'Meet Totherise, a team of developers, AI engineers and digital marketers in Sikar, Rajasthan, building websites, apps and automation that work.',
    breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'About Us' }],
  },
  {
    path: '/contact/',
    kind: 'contact',
    pageName: 'Contact Totherise',
    title: 'Contact Totherise | Request a Project Quote',
    description:
      'Tell Totherise about your website, app, AI automation or marketing project. Call +91 7851039925, email us or send the form. We reply within 24 hours.',
    breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Contact' }],
  },
  {
    path: '/web-development-company-sikar/',
    kind: 'local',
    pageName: 'Best Website Development Company in Sikar, Rajasthan',
    title: 'Best Website Development Company in Sikar | Totherise',
    description:
      'Looking for the best website development company in Sikar? Totherise builds fast, mobile-friendly websites, online stores and web apps. Get a quote.',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Services', path: '/services/' },
      { label: 'Web Development in Sikar' },
    ],
  },
];

export const NOT_FOUND_ROUTE = {
  path: '/404/',
  kind: 'notFound',
  pageName: 'Page Not Found',
  title: 'Page Not Found | Totherise',
  description: 'The page you were looking for could not be found on the Totherise website.',
  noindex: true,
  breadcrumbs: [],
};

export function normalizePath(pathname) {
  let p = String(pathname || '/').split('?')[0].split('#')[0];
  try {
    p = decodeURIComponent(p);
  } catch {
    // Keep the raw path when it is not valid percent-encoding.
  }
  if (!p.startsWith('/')) p = `/${p}`;
  p = p.replace(/\/{2,}/g, '/');
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return p.toLowerCase();
}

export function getRoute(pathname) {
  const wanted = normalizePath(pathname);
  return ROUTES.find((route) => normalizePath(route.path) === wanted) || null;
}

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;
const AREA_SERVED = [
  { '@type': 'City', name: 'Sikar' },
  { '@type': 'AdministrativeArea', name: 'Rajasthan' },
  { '@type': 'Country', name: 'India' },
  { '@type': 'Place', name: 'Worldwide' },
];

function organizationNode() {
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE.url}/#logo`,
      url: SITE.logo,
      contentUrl: SITE.logo,
      width: SITE.logoWidth,
      height: SITE.logoHeight,
      caption: 'Totherise',
    },
    image: {
      '@type': 'ImageObject',
      url: SITE.ogImage,
      width: SITE.ogImageWidth,
      height: SITE.ogImageHeight,
      caption: SITE.ogImageAlt,
    },
    description:
      'Totherise is a digital agency in Sikar, Rajasthan, offering web development, AI automation, digital marketing, app development and custom software.',
    email: SITE.email,
    telephone: SITE.phoneSchema,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.locality,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    areaServed: AREA_SERVED,
    hasMap: SITE.googleMaps,
    sameAs: [SITE.linkedin, SITE.googleMaps],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE.phoneSchema,
        email: SITE.email,
        contactType: 'sales',
        areaServed: AREA_SERVED,
        availableLanguage: ['English'],
      },
    ],
    knowsAbout: [
      'Web development',
      'E-commerce development',
      'AI automation',
      'AI chatbots',
      'Digital marketing',
      'Search engine optimisation',
      'Mobile app development',
      'Custom software development',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Digital services by Totherise',
      itemListElement: SERVICES.map((service, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.cardDescription,
          url: `${SITE.url}${pathForService(service.slug)}`,
        },
      })),
    },
  };
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE.url}/`,
    name: SITE.name,
    description: SITE.description,
    publisher: { '@id': ORG_ID },
    inLanguage: SITE.language,
  };
}

function crumbsNode(route, pageUrl) {
  if (!route.breadcrumbs || route.breadcrumbs.length === 0) return null;
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: route.breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: crumb.path ? `${SITE.url}${crumb.path}` : pageUrl,
    })),
  };
}

function faqNode(faqs, pageUrl) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
}

export function buildSchema(route) {
  if (route.noindex) return null;

  const url = `${SITE.url}${route.path}`;
  const graph = [organizationNode(), websiteNode()];

  const pageTypes = {
    home: 'WebPage',
    servicesHub: 'CollectionPage',
    service: 'WebPage',
    insights: 'CollectionPage',
    article: 'WebPage',
    about: 'AboutPage',
    contact: 'ContactPage',
    local: 'WebPage',
  };

  const webPage = {
    '@type': pageTypes[route.kind] || 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: route.pageName,
    description: route.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: SITE.language,
    primaryImageOfPage:
      route.kind === 'home' || route.kind === 'article' ? { '@type': 'ImageObject', url: SITE.ogImage } : undefined,
  };
  if (route.kind === 'servicesHub') webPage.mainEntity = { '@id': `${url}#services` };
  if (route.kind === 'insights') webPage.mainEntity = { '@id': `${url}#articles` };

  const crumbs = crumbsNode(route, url);
  if (crumbs) {
    webPage.breadcrumb = { '@id': `${url}#breadcrumb` };
    graph.push(crumbs);
  }
  graph.push(webPage);

  if (route.kind === 'servicesHub') {
    graph.push({
      '@type': 'ItemList',
      '@id': `${url}#services`,
      name: 'Digital services by Totherise',
      numberOfItems: SERVICES.length,
      itemListElement: SERVICES.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: service.title,
        url: `${SITE.url}${pathForService(service.slug)}`,
      })),
    });
  }

  if (route.kind === 'insights') {
    graph.push({
      '@type': 'ItemList',
      '@id': `${url}#articles`,
      name: 'Totherise insights and practical guides',
      numberOfItems: INSIGHTS.length,
      itemListElement: INSIGHTS.map((article, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: article.title,
        url: `${SITE.url}${article.path}`,
      })),
    });
  }

  if (route.kind === 'article') {
    const article = INSIGHTS.find((item) => item.slug === route.articleSlug);
    if (article) {
      graph.push({
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntityOfPage: { '@id': `${url}#webpage` },
        headline: article.title,
        description: article.metaDescription,
        url,
        datePublished: article.datePublished,
        dateModified: article.dateModified,
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        image: {
          '@type': 'ImageObject',
          url: SITE.ogImage,
          width: SITE.ogImageWidth,
          height: SITE.ogImageHeight,
        },
        articleSection: article.category,
        inLanguage: SITE.language,
        wordCount: articleWordCount(article),
        timeRequired: `PT${articleReadingMinutes(article)}M`,
      });
      webPage.mainEntity = { '@id': `${url}#article` };
      const faq = faqNode(article.faqs, url);
      if (faq) graph.push(faq);
    }
  }

  if (route.kind === 'service') {
    const service = SERVICES.find((item) => item.slug === route.serviceSlug);
    if (service) {
      graph.push({
        '@type': 'Service',
        '@id': `${url}#service`,
        name: service.heroTitle,
        serviceType: service.title,
        description: service.metaDescription,
        url,
        provider: { '@id': ORG_ID },
        areaServed: AREA_SERVED,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${service.title} deliverables`,
          itemListElement: service.deliverables.map((item, index) => ({
            '@type': 'Offer',
            position: index + 1,
            itemOffered: {
              '@type': 'Service',
              name: item.title,
              description: item.desc,
            },
          })),
        },
      });
      const faq = faqNode(service.faqs, url);
      if (faq) graph.push(faq);
    }
  }

  if (route.kind === 'local') {
    webPage.mainEntity = { '@id': `${url}#service` };
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: 'Best Website Development Company in Sikar',
      serviceType: 'Website development',
      description: route.description,
      url,
      provider: { '@id': ORG_ID },
      areaServed: {
        '@type': 'City',
        name: 'Sikar',
        containedInPlace: { '@type': 'AdministrativeArea', name: 'Rajasthan, India' },
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Website development services in Sikar',
        itemListElement: [
          ['Business website development', 'Mobile-friendly business websites for shops, clinics, consultants, manufacturers and service businesses in Sikar.'],
          ['E-commerce store development', 'Online stores with product catalogues, cart, payments and delivery details, built on Shopify or a custom React and Next.js storefront.'],
          ['Local SEO foundations', 'Location-focused pages, clean site structure, metadata and schema that help search engines understand where you work and who you serve.'],
          ['Booking and enquiry systems', 'Appointment forms, booking flows and lead capture connected to email, WhatsApp or a CRM.'],
          ['Website redesign and speed improvements', 'Rebuilds of outdated or slow websites with a modern, lightweight structure for fast mobile loading.'],
          ['Custom web apps and portals', 'Customer portals, dashboards, internal tools and web applications built around how your team works.'],
        ].map(([name, description], index) => ({
          '@type': 'Offer',
          position: index + 1,
          itemOffered: { '@type': 'Service', name, description, provider: { '@id': ORG_ID } },
        })),
      },
    });
    graph.push(faqNode(SIKAR_FAQS, url));
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph.filter(Boolean),
  };
}

export function buildHead(route) {
  const safeRoute = route || NOT_FOUND_ROUTE;
  const url = `${SITE.url}${safeRoute.path}`;
  const robots = safeRoute.noindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const schema = buildSchema(safeRoute);
  const isArticle = safeRoute.kind === 'article';
  const article = isArticle ? INSIGHTS.find((item) => item.slug === safeRoute.articleSlug) : null;
  const lines = [
    `<title>${escapeHtml(safeRoute.title)}</title>`,
    `<meta name="description" content="${escapeHtml(safeRoute.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
  ];

  if (!safeRoute.noindex) {
    lines.push(`<link rel="canonical" href="${url}" />`);
  }

  lines.push(
    `<meta name="author" content="Totherise" />`,
    `<meta property="og:type" content="${isArticle ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="Totherise" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${escapeHtml(safeRoute.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(safeRoute.description)}" />`,
    `<meta property="og:image" content="${SITE.ogImage}" />`,
    `<meta property="og:image:width" content="${SITE.ogImageWidth}" />`,
    `<meta property="og:image:height" content="${SITE.ogImageHeight}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(SITE.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(safeRoute.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(safeRoute.description)}" />`,
    `<meta name="twitter:image" content="${SITE.ogImage}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(SITE.ogImageAlt)}" />`
  );

  if (article) {
    lines.push(
      `<meta property="article:published_time" content="${article.datePublished}" />`,
      `<meta property="article:modified_time" content="${article.dateModified}" />`,
      `<meta property="article:section" content="${escapeHtml(article.category)}" />`,
      `<meta property="article:author" content="Totherise" />`
    );
  }

  if (schema) {
    lines.push(
      `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`
    );
  }

  return lines.join('\n    ');
}
