/**
 * ============================================================================
 * KONFIGURASI UMUM WEBSITE — D'NESABO PRODUCTION
 * ============================================================================
 * File ini mengatur identitas brand, kontak WhatsApp, sosial media,
 * menu navigasi (navbar), teks Hero, section Contact/Connect, dan Footer.
 *
 * - Untuk daftar produk -> edit `src/config/products.ts`
 * - Untuk episode YouTube -> edit `src/config/podcasts.ts`
 * ============================================================================
 */

export interface NavLink {
	label: string;
	href: string;
}

export interface SocialLinkItem {
	label: string;
	handle: string;
	url: string;
}

export const siteConfig = {
	/** Domain live production (ubah ke domain asli saat deploy, atau set env SITE_URL) */
	siteUrl: import.meta.env.SITE_URL || 'https://dnesabo.id',

	/** Identitas utama brand & sekolah */
	brand: {
		name: "D'nesabo",
		fullName: "D'nesabo Production",
		school: 'SMKN 1 Bojonggede — DKV Production',
		copyrightYear: 2026,
	},

	/** Judul tab & deskripsi SEO tiap halaman */
	seo: {
		home: {
			title: 'D`nesabo - Katalog Produk Online',
			description: 'Buat katalog produk online & mulai jualan lebih mudah.',
		},
		products: {
			title: 'Semua Produk — Dnesabo',
			description: "Katalog lengkap produk kreatif karya siswa DKV D'nesabo Production.",
		},
		podcast: {
			title: "Podcast — D'nesabo Production",
			description:
				"Kumpulan episode D'nesabo Podcast bersama siswa dan guru SMKN 1 Bojonggede.",
		},
		contact: {
			title: "Contact — D'nesabo Production",
			description:
				"Hubungi D'nesabo Production melalui Instagram, Email, YouTube, Shopee, dan TikTok.",
		},
	},

	/** Kontak WhatsApp admin (format internasional tanpa +, misal: 62858...) */
	contact: {
		whatsappNumber: '6285808973754',
	},

	/** Akun sosial media & marketplace resmi */
	socials: {
		instagram: {
			label: 'Instagram',
			handle: '@dnesabo',
			url: 'https://instagram.com/dnesabo',
		} satisfies SocialLinkItem,
		email: {
			label: 'Email',
			handle: 'dkvproductionnesabo@gmail.com',
			url: 'mailto:dkvproductionnesabo@gmail.com',
		} satisfies SocialLinkItem,
		youtube: {
			label: 'YouTube',
			handle: '@dnesacreative',
			url: 'https://youtube.com/@dnesacreative',
		} satisfies SocialLinkItem,
		shopee: {
			label: 'Shopee',
			handle: 'dkvproduction',
			url: 'https://shopee.co.id/dnesabo.production',
		} satisfies SocialLinkItem,
		tiktok: {
			label: 'TikTok',
			handle: '@dkvnesabo',
			url: 'https://tiktok.com/@dkvnesabo',
		} satisfies SocialLinkItem,
	},

	/** Pengaturan Navbar (berlaku seragam di seluruh halaman) */
	navbar: {
		searchPlaceholder: 'Cari produk...',
		links: [
			{ label: 'Beranda', href: '/' },
			{ label: 'Produk', href: '/produk' },
			{ label: 'Podcast', href: '/podcast' },
			{ label: 'Contact', href: '/contact' },
		] satisfies NavLink[],
	},

	/** Teks & tombol di Hero Section (bagian atas Beranda) */
	hero: {
		eyebrow: 'Who We Are',
		titleLines: ['D`nesabo', 'Production'],
		descriptionLead: "D'nesabo Production",
		descriptionBody:
			'merupakan wadah produksi kreatif yang berfokus pada pengembangan ide dan karya di bidang Desain Komunikasi Visual (DKV). Kami menggabungkan kreativitas, keterampilan, dan teknologi untuk menghadirkan berbagai bentuk karya multimedia.',
		tagline: 'From Ideas to real creations, Our Creativity, Our Identity, Our Story.',
		primaryCta: { label: 'Jelajahi Produk', href: '/produk' },
		secondaryCta: { label: 'Contact', href: '/contact' },
		topBadge: {
			pill: 'SIAP PAKAI',
			caption: 'Produk yang siap digunakan',
		},
		bottomBadge: {
			title: 'Pesanan',
			sub: 'Pesan dengan mudah & cepat',
		},
	},

	/** Teks di Connect Section (bagian bawah Beranda & halaman /contact) */
	connect: {
		highlightLine: 'From Ideas to real creations',
		titleLine: 'Our Creativity, Our Identity, Our Story',
	},

	/** Pengaturan Footer (tautan, peta lokasi sekolah, & alamat) */
	footer: {
		description:
			"D'nesabo Production adalah website katalog produk dan karya kreatif siswa DKV SMKN 1 Bojonggede.",
		linksHeading: 'PRODUK',
		links: [
			{ label: 'Katalog produk', href: '/produk' },
			{ label: 'Dnesabo Podcast', href: '/podcast' },
			{ label: 'Contact US', href: '/contact' },
			{ label: 'Beranda', href: '/' },
		] satisfies NavLink[],
		locationHeading: 'LOKASI',
		mapEmbedUrl:
			'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1401.5737638792266!2d106.77156394481126!3d-6.4900902655768276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69c3c6bd449311%3A0x936df8681f56adc8!2sState%20Vocational%20High%20School%201%20Bojonggede!5e0!3m2!1sen!2sid!4v1795881883233!5m2!1sen!2sid',
		mapTitle: 'Lokasi SMKN 1 Bojonggede',
		addressHeading: 'ALAMAT',
		address:
			'JL. Raya Perum Pura Bojonggede, kp. Cipeucang, Desa Cimanggis, Kecamatan Bojonggede, Kabupaten Bogor, Jawa barat',
	},
};
