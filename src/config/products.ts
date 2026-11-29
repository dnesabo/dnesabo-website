/**
 * ============================================================================
 * KONFIGURASI PRODUK — D'NESABO PRODUCTION
 * ============================================================================
 * File ini KHUSUS untuk mengatur seluruh produk katalog (tidak ada podcast
 * atau pengaturan umum di sini).
 *
 * Cara menambah produk baru:
 * 1. Simpan foto produk ke dalam folder `src/assets/`
 * 2. Tambahkan 1 objek baru ke dalam array `productList` di bawah
 *    (lihat contoh template di bagian paling bawah file ini).
 * ============================================================================
 */

export interface ProductConfigItem {
	/** Slug URL unik (huruf kecil & tanda hubung), misal: 'ganci-custom' -> /produk/ganci-custom */
	slug: string;
	/** Nama produk yang tampil di kartu katalog dan halaman detail */
	name: string;
	/** Harga dalam angka Rupiah tanpa titik, misal: 15000 -> Rp 15.000 */
	price: number;
	/** Ringkasan singkat 1-2 kalimat di kartu katalog */
	shortDescription: string;
	/** Deskripsi lengkap di halaman detail produk */
	description: string;
	/**
	 * Daftar nama file foto di folder `src/assets/`.
	 * - Foto pertama otomatis menjadi gambar utama di kartu & slider
	 * - Foto ke-2 dst. menjadi slide tambahan di halaman detail produk
	 */
	images: string[];
	/** (Opsional) Pilihan varian produk, misal: ['Bulat', 'Lonjong', 'Kotak'] */
	variants?: string[];
	/** (Opsional) Tautan langsung ke produk di Shopee */
	shopeeUrl?: string;
	/** (Opsional) Label badge khusus di kartu jika berbeda dari defaultBadge */
	badge?: string;
	/** (Opsional) Kategori produk jika berbeda dari defaultBadge */
	category?: string;
	/** (Opsional) Pesan WhatsApp khusus; jika kosong memakai template global */
	whatsappMessage?: string;
	/** (Opsional) Set true untuk menyembunyikan produk sementara tanpa menghapusnya */
	hidden?: boolean;
}

export interface ProductSettingsConfig {
	/** Jumlah produk yang ditampilkan di halaman Beranda */
	homeLimit: number;
	/** Label badge bawaan di kartu produk */
	defaultBadge: string;
	/** Teks kecil (eyebrow) di atas judul section katalog */
	eyebrow: string;
	/** Judul section katalog (tiap item menjadi 1 baris) */
	titleLines: string[];
	/** Subjudul di bawah judul section katalog */
	subtitle: string;
	/** Label di sisi kiri garis toolbar katalog */
	toolbarLabel: string;
	/** Teks tombol CTA pada kartu produk */
	cardCtaLabel: string;
	/** Teks tombol untuk melihat seluruh produk dari Beranda */
	viewAllLabel: string;
	/** Label tombol Shopee di halaman detail produk */
	shopeeButtonLabel: string;
	/** Label tombol WhatsApp di halaman detail produk */
	whatsappButtonLabel: string;
	/** Template pesan otomatis WhatsApp ({name} diganti dengan nama produk) */
	whatsappMessageTemplate: string;
}

/** Pengaturan tampilan & tombol untuk seluruh bagian produk */
export const productSettings: ProductSettingsConfig = {
	homeLimit: 4,
	defaultBadge: 'DKV Production',
	eyebrow: 'KATALOG',
	titleLines: ['Produk terbaru dari', "D'nesabo Production"],
	subtitle:
		'Kumpulan karya dan merchandise kreatif buatan siswa DKV. Pilih produk favoritmu, lalu lihat detail atau pesan langsung.',
	toolbarLabel: 'Produk',
	cardCtaLabel: 'See Now',
	viewAllLabel: 'Lihat semua',
	shopeeButtonLabel: 'Shopee',
	whatsappButtonLabel: 'Chat Now',
	whatsappMessageTemplate: 'Saya ingin bertanya tentang produk {name}',
};

/** Daftar seluruh produk yang tampil di website */
export const productList: ProductConfigItem[] = [
	{
		slug: 'ganci-custom',
		name: 'Ganci Custom Akrilik',
		price: 7000,
		shortDescription:
			'Ganci kaca akrilik bening dengan cetak custom foto atau desain pilihanmu.',
		description:
			'Gantungan kunci kaca akrilik bening berkualitas dengan hasil cetak tajam dua sisi yang tahan lama. Kamu bisa mencetak foto pribadi, ilustrasi karakter, logo kelas, maupun desain custom sesuai keinginanmu. Cocok untuk aksesori tas, kunci motor, maupun souvenir acara sekolah.',
		images: ['Ganci Akrilik.webp', 'Ganci-Sub 1.webp', 'Ganci-Sub 2.webp'],
		variants: ['Bulat', 'Lonjong', 'Kotak'],
		shopeeUrl: 'https://id.shp.ee/zo3mkVKZ',
	},
	{
		slug: 'mug-keramik',
		name: 'Mug Keramik Custom',
		price: 15000,
		shortDescription:
			'Mug keramik putih berkualitas tinggi dengan cetak full color desain DKV.',
		description:
			'Bawa pulang mug keramik putih kece ini biar vibes ngopi atau ngeteh kamu makin asik! Pilihan gambarnya lengkap mulai dari karakter lucu, ilustrasi estetik, sampai tulisan-tulisan keren dengan hasil cetak yang super tajam dan terang. Pas banget buat dipakai sendiri, nemenin me time, atau dijadiin kado lowkey yang manis buat orang tersayang!',
		images: ['Mug.webp', 'Mug-Sub 1.webp', 'Mug-Sub 2.webp'],
		shopeeUrl: 'https://id.shp.ee/Y1V5XZcK',
	},
	{
		slug: 'keychain',
		name: 'Keychain webbing custom nama',
		price: 7000,
		shortDescription: 'Keychain tebal dan stylish untuk menemani aktivitas harianmu.',
		description:
			'Keychain berbahan tali webbing tebal yang kuat, ringan, dan nyaman digenggam dengan jahitan rapi serta ring gantungan kokoh. Tersedia pilihan kombinasi warna dan cetak nama custom sesuai permintaan, pas untuk gantungan kunci motor, tempat pensil, atau ritsleting tas.',
		images: ['Keychain.webp', 'Keychain-Sub 1.webp', 'Keychain-Sub 2.webp', 'Keychain-Sub 3.webp'],
		shopeeUrl: 'https://id.shp.ee/w12LFoyR',
	},
	{
		slug: 'card-holder',
		name: 'ID Card Holder',
		price: 15000,
		shortDescription:
			'ID card holder dengan ring gantungan kuat dan cetak desain custom menarik.',
		description:
			'ID Card Holder praktis dengan material kokoh dan ring gantungan kuat untuk kartu pelajar, kartu akses, maupun e-money. Dilengkapi cetak desain custom full color dengan tampilan estetik khas DKV Dnesabo Production sehingga kartu tetap aman dan tampil beda.',
		images: ['Card Holder.jpg'],
		variants: ['Foto Pribadi', 'Tanpa Foto Pribadi'],
		shopeeUrl: 'https://id.shp.ee/TJF5LAto',
	},
	{
		slug: 'stiker-a4',
		name: 'Stiker A4',
		price: 15000,
		shortDescription:
			'Paket stiker vinyl anti air die-cut hasil karya siswa DKV Dnesabo Production.',
		description:
			'Lembar stiker ukuran A4 berbahan vinyl berkualitas tinggi yang tahan air, daya rekat kuat, dan dicetak dengan warna tajam. Cocok ditempel di laptop, helm, botol minum, buku catatan, hingga casing ponsel tanpa mudah sobek atau luntur.',
		images: ['Stiker A4.webp', 'Stiker-Sub 1.webp', 'Stiker-Sub 2.webp'],
		shopeeUrl: 'https://id.shp.ee/1xD3WStV',
	},

	/*
	 * ------------------------------------------------------------------------
	 * CONTOH TEMPLATE PRODUK BARU (salin, tempel di atas baris ini, lalu hapus komentar):
	 * ------------------------------------------------------------------------
	 * {
	 * 	slug: 'totebag-kanvas',
	 * 	name: 'Totebag Kanvas DKV',
	 * 	price: 35000,
	 * 	shortDescription: 'Totebag kanvas tebal sablon desain orisinal DKV.',
	 * 	description:
	 * 		'Totebag bahan kanvas premium yang kuat untuk membawa laptop dan buku.',
	 * 	images: ['Totebag.webp', 'Totebag-Sub 1.webp'],
	 * 	variants: ['Putih', 'Hitam'],
	 * 	shopeeUrl: 'https://shopee.co.id/...',
	 * },
	 */
];
