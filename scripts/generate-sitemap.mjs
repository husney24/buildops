import fs from 'node:fs';
import path from 'node:path';
import { serviceCategories, servicesData, projectsData } from '../src/data/siteData.js';
import { blogPosts } from '../src/data/blogData.js';

const BASE_URL = 'https://buildopstech.com';
const today = new Date().toISOString().slice(0, 10);

const staticRoutes = [
  { path: '/', priority: '1.0', changefreq: 'weekly', lastmod: today },
  { path: '/services', priority: '0.9', changefreq: 'weekly', lastmod: today },
  { path: '/ongoing-management', priority: '0.9', changefreq: 'weekly', lastmod: today },
  { path: '/portfolio', priority: '0.8', changefreq: 'monthly', lastmod: today },
  { path: '/about', priority: '0.8', changefreq: 'monthly', lastmod: today },
  { path: '/blog', priority: '0.8', changefreq: 'weekly', lastmod: today },
  { path: '/contact', priority: '0.9', changefreq: 'monthly', lastmod: today },
  { path: '/privacy', priority: '0.3', changefreq: 'yearly', lastmod: today },
  { path: '/cookies', priority: '0.3', changefreq: 'yearly', lastmod: today },
  { path: '/terms', priority: '0.3', changefreq: 'yearly', lastmod: today },
];

const categoryRoutes = serviceCategories.map((cat) => ({
  path: `/services/${cat.id}`,
  priority: '0.8',
  changefreq: 'monthly',
  lastmod: today,
}));

const serviceRoutes = servicesData.map((srv) => ({
  path: `/service/${srv.id}`,
  priority: '0.85',
  changefreq: 'monthly',
  lastmod: today,
}));

const projectRoutes = projectsData.map((proj) => ({
  path: `/project/${proj.id}`,
  priority: '0.7',
  changefreq: 'monthly',
  lastmod: today,
}));

const blogRoutes = blogPosts.map((post) => ({
  path: `/blog/${post.slug}`,
  priority: '0.75',
  changefreq: 'monthly',
  lastmod: post.updatedAt || post.publishedAt || today,
}));

const allRoutes = [
  ...staticRoutes,
  ...categoryRoutes,
  ...serviceRoutes,
  ...projectRoutes,
  ...blogRoutes,
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (r) => `  <url>
    <loc>${BASE_URL}${r.path}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const outPath = path.resolve(process.cwd(), 'public', 'sitemap.xml');
fs.writeFileSync(outPath, xml, 'utf8');
console.log(`Generated sitemap.xml with ${allRoutes.length} URLs.`);
