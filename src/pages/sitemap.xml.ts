import type { APIRoute } from 'astro';
import { publications } from '../data/publications';

// One flat sitemap for the whole domain. The @astrojs/sitemap files only cover
// pages built here; the project sites are deployed from their own repositories,
// so they are added from each paper's `projectUrl`.
export const GET: APIRoute = ({ site }) => {
  const pages = ['/', '/publications/', ...publications.map((p) => p.projectUrl)]
    .filter((path): path is string => Boolean(path))
    .map((path) => new URL(path, site))
    .filter((url) => url.origin === site!.origin)
    .map((url) => url.href);

  const urls = [...new Set(pages)].map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
