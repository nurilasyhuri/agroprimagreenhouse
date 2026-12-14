import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getPublishedArticles } from '../db/queries';
import { ARTICLE_REDIRECTS } from '../data/articleRedirects';
import { toIsoDate } from '../utils/date';

export const prerender = false;

const SITE_BASE = 'https://agroprimagreenhouse.com';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async () => {
  const urlMap = new Map<string, string>();

  // 1. Published articles from Neon Postgres
  const dbArticles = await getPublishedArticles({ limit: 500 });
  for (const item of dbArticles) {
    if (!item.slug || ARTICLE_REDIRECTS[item.slug]) continue;
    const rawDate = item.updatedAt || item.publishedAt || item.scheduledAt || item.createdAt;
    const lastmod = rawDate instanceof Date ? rawDate.toISOString() : toIsoDate(String(rawDate || ''));
    urlMap.set(item.slug, lastmod);
  }

  // 2. Fallback static markdown collection articles
  const staticArticles = await getCollection('artikel');
  for (const item of staticArticles) {
    if (!item.slug || ARTICLE_REDIRECTS[item.slug] || urlMap.has(item.slug)) continue;
    const lastmod = toIsoDate(item.data.updatedDate || item.data.publishDate);
    urlMap.set(item.slug, lastmod);
  }

  const entries = Array.from(urlMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([slug, lastmod]) => {
      const loc = escapeXml(`${SITE_BASE}/artikel/${slug}/`);
      const modTag = lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : '';
      return `  <url><loc>${loc}</loc>${modTag}<changefreq>weekly</changefreq><priority>0.7</priority></url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
};
