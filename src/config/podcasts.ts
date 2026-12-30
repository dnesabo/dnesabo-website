/**
 * ============================================================================
 * KONFIGURASI PODCAST YOUTUBE — D'NESABO PRODUCTION
 * ============================================================================
 * File ini KHUSUS untuk mengatur episode Podcast YouTube (tidak ada produk
 * atau pengaturan umum di sini).
 *
 * Cara menambah episode baru:
 * - Cukup salin link YouTube apa saja (`youtu.be/...`, `youtube.com/watch?v=...`,
 *   `youtube.com/embed/...`, `youtube.com/shorts/...`, atau Video ID saja),
 *   lalu tambahkan ke dalam array `podcastList` di bawah.
 * - Nomor episode, thumbnail, embed player, dan link tonton otomatis dibuatkan.
 * ============================================================================
 */

export interface PodcastConfigItem {
	/** Judul episode yang tampil pada kartu podcast */
	title: string;
	/** Nama bintang tamu atau pembicara */
	guest: string;
	/** Ringkasan singkat topik obrolan episode */
	summary: string;
	/**
	 * Link YouTube atau Video ID.
	 * Mendukung format:
	 * - https://www.youtube.com/watch?v=xizhUTsMuQI
	 * - https://youtu.be/xizhUTsMuQI?si=...
	 * - https://www.youtube.com/embed/xizhUTsMuQI?si=...
	 * - https://www.youtube.com/shorts/xizhUTsMuQI
	 * - xizhUTsMuQI
	 */
	youtubeUrl: string;
	/** (Opsional) Label episode kustom; jika kosong otomatis menjadi 'EPISODE 1', 'EPISODE 2', dst. */
	episodeLabel?: string;
	/** (Opsional) Tag topik singkat episode */
	topicTag?: string;
	/** (Opsional) URL thumbnail kustom; jika kosong otomatis memakai thumbnail YouTube */
	thumbnailUrl?: string;
	/** (Opsional) Set true untuk menyembunyikan episode sementara */
	hidden?: boolean;
}

export interface PodcastSettingsConfig {
	/** Jumlah episode yang ditampilkan di halaman Beranda */
	homeLimit: number;
	/** Teks kecil (eyebrow) di atas judul section podcast */
	eyebrow: string;
	/** Judul section podcast (tiap item menjadi 1 baris) */
	titleLines: string[];
	/** Subjudul di bawah judul section podcast */
	subtitle: string;
	/** Label di sisi kiri garis toolbar podcast */
	toolbarLabel: string;
	/** Teks tombol untuk melihat semua episode dari Beranda */
	viewAllLabel: string;
	/** Teks tombol pemutar video di dalam kartu */
	playButtonLabel: string;
	/** Teks tautan menuju halaman YouTube */
	youtubeButtonLabel: string;
}

/** Pengaturan tampilan & tombol untuk seluruh section podcast */
export const podcastSettings: PodcastSettingsConfig = {
	homeLimit: 3,
	eyebrow: 'PODCAST',
	titleLines: ['Obrolan seru dari', "D'nesabo Podcast"],
	subtitle:
		'Tonton perbincangan menarik seputar dunia kreatif DKV, jurusan, dan aktivitas siswa SMKN 1 Bojonggede langsung dari studio Dnesabo.',
	toolbarLabel: 'Podcast',
	viewAllLabel: 'View All',
	playButtonLabel: 'Putar Episode',
	youtubeButtonLabel: 'YouTube',
};

/** Daftar episode podcast YouTube */
export const podcastList: PodcastConfigItem[] = [
	{
		title: 'Regenerasi DKV Production',
		guest: 'Bersama Anak Tim DKV Generasi 2 & 3',
		summary:
			'Mengulik perjalanan estafet kreativitas, tantangan produksi, dan cerita seru di balik layar tim DKV Production SMKN 1 Bojonggede.',
		youtubeUrl: 'https://www.youtube.com/embed/xizhUTsMuQI?si=I825mPPHtbNLWjX2',
		topicTag: 'DKV Story',
	},
	{
		title: 'Seberapa Penting Bahasa Inggris??',
		guest: 'Bersama Murid Jurusan ULP',
		summary:
			'Diskusi santai tentang peran bahasa Inggris di dunia pariwisata, peluang karier masa depan, dan tips percaya diri berbicara di depan umum.',
		youtubeUrl: 'https://www.youtube.com/embed/uVOuKuIDt2c?si=WbTe1DTPObiyH-4P',
		thumbnailUrl: 'https://i.ytimg.com/vi/uVOuKuIDt2c/hqdefault.jpg',
		topicTag: 'Jurusan ULP',
	},
	{
		title: 'Kepemimpinan itu.. Apasih??',
		guest: 'Bersama 2 Ketua OSIS NESABO',
		summary:
			'Berbagi pengalaman memimpin organisasi sekolah, mengatur tim, menghadapi perbedaan pendapat, dan menyeimbangkan tugas akademik.',
		youtubeUrl: 'https://www.youtube.com/embed/fL91hU2ScZ0?si=xtjpeq7lbT0UzwOy',
		topicTag: 'OSIS NESABO',
	},
	{
		title: 'Sesusah apa sih menyanyi??',
		guest: 'Bersama Penyanyi Solo NESABO',
		summary:
			'Penasaran bagaimana perjalanan menjadi penyanyi solo? Yuk, simak obrolan seru kami di DNESABO PODCAST!',
		youtubeUrl: 'https://www.youtube.com/embed/SPFFWcfluZw?si=tWAgS_ueuSCip3jK',
		topicTag: 'Penyanyi NESABO',
	},

	/*
	 * ------------------------------------------------------------------------
	 * CONTOH TEMPLATE EPISODE BARU (salin, tempel di atas baris ini, lalu hapus komentar):
	 * ------------------------------------------------------------------------
	 * {
	 * 	title: 'Judul Episode Baru',
	 * 	guest: 'Bersama Narasumber Spesial',
	 * 	summary: 'Ringkasan obrolan menarik di episode kali ini.',
	 * 	youtubeUrl: 'https://youtu.be/VIDEO_ID_KAMU',
	 * 	topicTag: 'DKV Talk',
	 * },
	 */
];
