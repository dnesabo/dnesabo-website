import type { APIRoute } from 'astro';
import { siteConfig } from '../config/site';

export const GET: APIRoute = ({ site }) => {
	const base = site ?? new URL(siteConfig.siteUrl);
	const sitemapUrl = new URL('/sitemap.xml', base).href;
	const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
		},
	});
};
