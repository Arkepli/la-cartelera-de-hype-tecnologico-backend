import { Injectable } from '@nestjs/common';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

type YoutubeVideoItem = {
	snippet?: {
		title?: string;
		channelTitle?: string;
		publishedAt?: string;
		thumbnails?: {
			high?: {
				url?: string;
			};
		};
	};
	statistics?: {
		viewCount?: string;
		likeCount?: string;
		commentCount?: string;
	};
};

type YoutubeResponse = {
	items?: YoutubeVideoItem[];
};

export type CleanVideo = {
	thumbnail: string;
	title: string;
	author: string;
	publishedTime: string;
	hypeLevel: number;
};

@Injectable()
export class VideosService {
	getVideos(): CleanVideo[] {
		const filePath = join(process.cwd(), 'src', 'data', 'mock-youtube-api.json');
		const rawContent = readFileSync(filePath, 'utf-8');
		const parsed: YoutubeResponse = JSON.parse(rawContent);

		return (parsed.items ?? []).map((item) => this.mapVideo(item));
	}

	private mapVideo(item: YoutubeVideoItem): CleanVideo {
		const title = item.snippet?.title ?? '';
		const publishedAt = item.snippet?.publishedAt ?? '';
		const viewCount = this.toNumber(item.statistics?.viewCount);
		const likeCount = this.toNumber(item.statistics?.likeCount);
		const hasCommentCount = item.statistics?.commentCount !== undefined;
		const commentCount = this.toNumber(item.statistics?.commentCount);

		return {
			thumbnail: item.snippet?.thumbnails?.high?.url ?? '',
			title,
			author: item.snippet?.channelTitle ?? '',
			publishedTime: this.toRelativeTimeText(publishedAt),
			hypeLevel: this.calculateHype(
				title,
				viewCount,
				likeCount,
				commentCount,
				hasCommentCount,
			),
		};
	}

	private calculateHype(
		title: string,
		viewCount: number,
		likeCount: number,
		commentCount: number,
		hasCommentCount: boolean,
	): number {
		if (!hasCommentCount || viewCount <= 0) {
			return 0;
		}

		let hype = (likeCount + commentCount) / viewCount;

		if (title.toLowerCase().includes('tutorial')) {
			hype = hype * 2;
		}

		return Number(hype.toFixed(6));
	}

	private toNumber(value?: string): number {
		const numericValue = Number(value ?? 0);
		return Number.isNaN(numericValue) ? 0 : numericValue;
	}

	private toRelativeTimeText(dateIso: string): string {
		const date = new Date(dateIso);

		if (Number.isNaN(date.getTime())) {
			return 'Hace un momento';
		}

		const now = new Date();
		const diffMs = now.getTime() - date.getTime();
		const diffSeconds = Math.max(0, Math.floor(diffMs / 1000));

		if (diffSeconds < 60) {
			return 'Hace un momento';
		}

		const minutes = Math.floor(diffSeconds / 60);
		if (minutes < 60) {
			return this.formatRelative(minutes, 'minuto');
		}

		const hours = Math.floor(minutes / 60);
		if (hours < 24) {
			return this.formatRelative(hours, 'hora');
		}

		const days = Math.floor(hours / 24);
		if (days < 30) {
			return this.formatRelative(days, 'día');
		}

		const months = Math.floor(days / 30);
		if (months < 12) {
			return this.formatRelative(months, 'mes');
		}

		const years = Math.floor(months / 12);
		return this.formatRelative(years, 'año');
	}

	private formatRelative(value: number, unit: string): string {
		const plural = value === 1 ? unit : unit === 'mes' ? 'meses' : `${unit}s`;
		return `Hace ${value} ${plural}`;
	}
}
