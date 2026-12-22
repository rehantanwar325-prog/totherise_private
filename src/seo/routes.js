import { SITE, pathForService } from '../content/site.js';
import { SERVICES } from '../content/services.js';

export const CONTENT_UPDATED = '2026-12-23';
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
    { label: 'Services', path: '/#services' },
    { label: service.title },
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
  ...serviceRoutes,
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
    pageName: 'Web Development Company in Sikar, Rajasthan',
    title: 'Web Development Company in Sikar | Totherise',
    description:
      'Based in Sikar, Rajasthan, Totherise builds fast, mobile-friendly websites, e-commerce stores and web apps for local businesses. Request a quote.',
    breadcrumbs: [{ label: 'Home', path: '/' }, { label: 'Web Development in Sikar' }],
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
const AREA_SERVED = [{ '@type': 'Country', name: 'India' }, { '@type': 'Place', name: 'Worldwide' }];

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
    sameAs: [SITE.linkedin],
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

export function buildSchema(route) {
  if (route.noindex) return null;

  const url = `${SITE.url}${route.path}`;
  const graph = [organizationNode(), websiteNode()];

  const pageTypes = {
    home: 'WebPage',
    service: 'WebPage',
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
    primaryImageOfPage: route.kind === 'home' ? { '@type': 'ImageObject', url: SITE.ogImage } : undefined,
  };

  const crumbs = crumbsNode(route, url);
  if (crumbs) {
    webPage.breadcrumb = { '@id': `${url}#breadcrumb` };
    graph.push(crumbs);
  }
  graph.push(webPage);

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
    }
  }

  if (route.kind === 'local') {
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: 'Web Development Company in Sikar',
      serviceType: 'Web Development',
      description: route.description,
      url,
      provider: { '@id': ORG_ID },
      areaServed: {
        '@type': 'City',
        name: 'Sikar',
        containedInPlace: { '@type': 'AdministrativeArea', name: 'Rajasthan, India' },
      },
    });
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
    `<meta property="og:type" content="website" />`,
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

  if (schema) {
    lines.push(
      `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`
    );
  }

  return lines.join('\n    ');
}
