// Single source of truth for Totherise business details used across pages,
// metadata and structured data. Keep facts here in sync with the live site.
export const SITE = {
  name: 'Totherise',
  url: 'https://totherise.in',
  logo: 'https://totherise.in/totherise-logo.png',
  logoWidth: 640,
  logoHeight: 640,
  ogImage: 'https://totherise.in/og-image.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Totherise: web development, AI automation and digital marketing',
  email: 'rehantanwar325@gmail.com',
  phoneDisplay: '+91 7851039925',
  phoneHref: 'tel:+917851039925',
  phoneSchema: '+91-7851039925',
  locality: 'Sikar',
  region: 'Rajasthan',
  country: 'IN',
  countryName: 'India',
  linkedin: 'https://www.linkedin.com/company/totherise',
  googleMaps: 'https://maps.google.com/?cid=11078146213418608596',
  themeColor: '#7c3aed',
  language: 'en',
  tagline: 'Transform Your Business To The Next Digital Level',
  description:
    'Totherise is a digital agency in Sikar, Rajasthan, building websites, mobile apps, AI automation and digital marketing that help businesses grow.',
};

export const SERVICE_PATHS = {
  'web-development': '/services/web-development/',
  'ai-automation': '/services/ai-automation/',
  'digital-marketing': '/services/digital-marketing/',
  'app-development': '/services/app-development/',
  'custom-software': '/services/custom-software/',
};

export const pathForService = (slug) => SERVICE_PATHS[slug] || `/services/${slug}/`;
