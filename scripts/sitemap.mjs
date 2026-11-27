import { writeFileSync } from 'node:fs';
import { routes } from '../src/routes.js';

const base = 'https://dermalicious.com';
const urls = routes.map((r) => `  <url><loc>${base}${r.path === '/' ? '' : r.path}</loc></url>`).join('\n');
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
