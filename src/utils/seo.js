const SITE_URL = 'https://buildopstech.com';
const SITE_NAME = 'BuildOpsTech';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(graphItems) {
  let script = document.getElementById('buildopstech-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'buildopstech-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const baseOrganization = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/logo.png`,
      width: 512,
      height: 512,
    },
    email: 'founders@buildopstech.com',
    description:
      'Digital technology and growth partner helping businesses build software, design digital products, automate operations, improve search visibility, and manage ongoing technology infrastructure.',
  };

  const baseWebsite = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [baseOrganization, baseWebsite, ...graphItems],
  });
}

export function buildCanonicalUrl(path = '/') {
  if (!path || path === '/') return `${SITE_URL}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, '')}`;
}

export function buildBreadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function applySeoMeta({
  title,
  description,
  path = '/',
  type = 'website',
  noindex = false,
  image = DEFAULT_IMAGE,
  jsonLd = [],
}) {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const canonicalUrl = buildCanonicalUrl(path);

  document.title = fullTitle;
  upsertCanonical(canonicalUrl);

  upsertMeta('name', 'description', description);
  upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');

  upsertMeta('property', 'og:site_name', SITE_NAME);
  upsertMeta('property', 'og:type', type);
  upsertMeta('property', 'og:title', fullTitle);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', image);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', fullTitle);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', image);

  upsertJsonLd(jsonLd);
}
