import type { APIRoute } from 'astro';
import { products } from '../data/products';
import { siteConfig } from '../config/site';

export const GET: APIRoute = ({ site }) => {
	const base = site ?? new URL(siteConfig.siteUrl);

	const staticRoutes = [
		{ path: '/', changefreq: 'weekly', priority: '1.0' },
		{ path: '/produk', changefreq: 'weekly', priority: '0.9' },
		{ path: '/podcast', changefreq: 'weekly', priority: '0.8' },
		{ path: '/contact', changefreq: 'monthly', priority: '0.7' },
	];

	const productRoutes = products.map((product) => ({
		path: product.href,
		changefreq: 'weekly',
		priority: '0.8',
	}));

	const urls = [...staticRoutes, ...productRoutes]
		.map((entry) => {
			const loc = new URL(entry.path, base).href;
			return `  <url>\n    <loc>${loc}</loc>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`;
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
		},
	});
};
