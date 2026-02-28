"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideosService = void 0;
const common_1 = require("@nestjs/common");
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
let VideosService = class VideosService {
    getVideos() {
        const filePath = (0, node_path_1.join)(process.cwd(), 'src', 'data', 'mock-youtube-api.json');
        const rawContent = (0, node_fs_1.readFileSync)(filePath, 'utf-8');
        const parsed = JSON.parse(rawContent);
        return (parsed.items ?? []).map((item) => this.mapVideo(item));
    }
    mapVideo(item) {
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
            hypeLevel: this.calculateHype(title, viewCount, likeCount, commentCount, hasCommentCount),
        };
    }
    calculateHype(title, viewCount, likeCount, commentCount, hasCommentCount) {
        if (!hasCommentCount || viewCount <= 0) {
            return 0;
        }
        let hype = (likeCount + commentCount) / viewCount;
        if (title.toLowerCase().includes('tutorial')) {
            hype = hype * 2;
        }
        return Number(hype.toFixed(6));
    }
    toNumber(value) {
        const numericValue = Number(value ?? 0);
        return Number.isNaN(numericValue) ? 0 : numericValue;
    }
    toRelativeTimeText(dateIso) {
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
    formatRelative(value, unit) {
        const plural = value === 1 ? unit : unit === 'mes' ? 'meses' : `${unit}s`;
        return `Hace ${value} ${plural}`;
    }
};
exports.VideosService = VideosService;
exports.VideosService = VideosService = __decorate([
    (0, common_1.Injectable)()
], VideosService);
//# sourceMappingURL=videos.service.js.map