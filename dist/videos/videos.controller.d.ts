import { CleanVideo, VideosService } from './videos.service';
export declare class VideosController {
    private readonly videosService;
    constructor(videosService: VideosService);
    findAll(): CleanVideo[];
}
