import { podcastList, podcastSettings } from '../config/podcasts';

export { podcastSettings };

export interface PodcastEpisode {
	id: string;
	episodeNumber: string;
	episodeLabel: string;
	topicTag: string;
	title: string;
	guest: string;
	summary: string;
	videoId: string;
	embedUrl: string;
	watchUrl: string;
	thumbnailUrl: string;
	fallbackThumbnailUrl: string;
	iframeTitle: string;
}

function parseYouTubeUrl(input: string, title: string): { videoId: string; siParam?: string } {
	const raw = input.trim();
	if (/^[A-Za-z0-9_-]{11}$/.test(raw)) {
		return { videoId: raw };
	}

	try {
		const url = new URL(raw);
		const siParam = url.searchParams.get('si') ?? undefined;
		let videoId = '';

		if (url.hostname.includes('youtu.be')) {
			videoId = url.pathname.replace(/^\/+/, '').split('/')[0] ?? '';
		} else if (url.pathname === '/watch') {
			videoId = url.searchParams.get('v') ?? '';
		} else {
			const match = url.pathname.match(/\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/);
			if (match?.[1]) {
				videoId = match[1];
			}
		}

		if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
			throw new Error('Invalid Video ID');
		}

		return { videoId, siParam };
	} catch {
		throw new Error(
			`[Dnesabo Config] Link YouTube "${input}" pada podcast "${title}" tidak valid. Gunakan URL YouTube lengkap atau Video ID 11 karakter.`,
		);
	}
}

export const podcasts: PodcastEpisode[] = podcastList
	.filter((item) => !item.hidden)
	.map((item, idx) => {
		const index = idx + 1;
		const { videoId, siParam } = parseYouTubeUrl(item.youtubeUrl, item.title);
		const episodeNumber = String(index).padStart(2, '0');
		const episodeLabel = item.episodeLabel?.trim() || `EPISODE ${index}`;
		const embedQuery = siParam ? `?si=${encodeURIComponent(siParam)}` : '';

		return {
			id: `episode-${index}`,
			episodeNumber,
			episodeLabel,
			topicTag: item.topicTag?.trim() || 'Podcast',
			title: item.title,
			guest: item.guest,
			summary: item.summary,
			videoId,
			embedUrl: `https://www.youtube.com/embed/${videoId}${embedQuery}`,
			watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
			thumbnailUrl:
				item.thumbnailUrl?.trim() || `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
			fallbackThumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
			iframeTitle: `DNESABO PODCAST #${index} — ${item.title}`,
		};
	});
