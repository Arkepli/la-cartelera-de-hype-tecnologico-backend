export type CleanVideo = {
    thumbnail: string;
    title: string;
    author: string;
    publishedTime: string;
    hypeLevel: number;
};
export declare class VideosService {
    getVideos(): CleanVideo[];
    private mapVideo;
    private calculateHype;
    private toNumber;
    private toRelativeTimeText;
    private formatRelative;
}
