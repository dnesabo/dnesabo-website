import type { ImageMetadata } from 'astro';
import { productList, productSettings } from '../config/products';
import { siteConfig } from '../config/site';

export { productSettings };

export interface Product {
	id: string;
	slug: string;
	name: string;
	badge: string;
	category: string;
	price: number;
	description: string;
	detailDescription: string;
	image: ImageMetadata;
	gallery: ImageMetadata[];
	variants?: string[];
	shopeeUrl: string;
	shopeeLinks: string;
	whatsappHref: string;
	href: string;
}

const assetModules = import.meta.glob<{ default: ImageMetadata }>(
	'../assets/**/*.{webp,jpg,jpeg,png,avif}',
	{ eager: true },
);

const assetIndex = new Map<string, ImageMetadata>();

for (const [assetPath, mod] of Object.entries(assetModules)) {
	const relativePath = assetPath.replace(/^.*\/assets\//i, '').toLowerCase();
	const fileName = relativePath.split('/').pop() ?? relativePath;
	assetIndex.set(relativePath, mod.default);
	if (!assetIndex.has(fileName)) {
		assetIndex.set(fileName, mod.default);
	}
}

function resolveProductImage(fileName: string, productName: string): ImageMetadata {
	const normalized = fileName.trim().replace(/^\/+/, '').toLowerCase();
	const resolved = assetIndex.get(normalized);
	if (!resolved) {
		throw new Error(
			`[Dnesabo Config] Foto produk "${fileName}" untuk "${productName}" tidak ditemukan di folder src/assets/. Pastikan nama file dan ekstensinya sama persis.`,
		);
	}
	return resolved;
}

function buildWhatsappHref(phoneNumber: string, message: string): string {
	const digits = phoneNumber.replace(/\D/g, '');
	return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Format angka harga ke Rupiah Indonesia (contoh: 15000 -> Rp 15.000). */
export function formatRupiah(amount: number): string {
	return 'Rp ' + amount.toLocaleString('id-ID');
}

export const products: Product[] = productList
	.filter((item) => !item.hidden)
	.map((item) => {
		const gallery = item.images.map((fileName) => resolveProductImage(fileName, item.name));
		if (gallery.length === 0) {
			throw new Error(
				`[Dnesabo Config] Produk "${item.name}" wajib memiliki minimal 1 nama file gambar di field images.`,
			);
		}

		const badge = item.badge?.trim() || productSettings.defaultBadge;
		const category = item.category?.trim() || badge;
		const shopeeUrl = item.shopeeUrl?.trim() || siteConfig.socials.shopee.url;
		const message =
			item.whatsappMessage?.trim() ||
			productSettings.whatsappMessageTemplate.replace(/\{name\}/g, item.name);

		return {
			id: item.slug,
			slug: item.slug,
			name: item.name,
			badge,
			category,
			price: item.price,
			description: item.shortDescription,
			detailDescription: item.description,
			image: gallery[0],
			gallery,
			variants: item.variants?.filter(Boolean),
			shopeeUrl,
			shopeeLinks: shopeeUrl,
			whatsappHref: buildWhatsappHref(siteConfig.contact.whatsappNumber, message),
			href: `/produk/${item.slug}`,
		};
	});
