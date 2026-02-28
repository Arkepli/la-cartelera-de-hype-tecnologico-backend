import { Controller, Get } from '@nestjs/common';
import { CleanVideo, VideosService } from './videos.service';

@Controller('videos')
export class VideosController {
	constructor(private readonly videosService: VideosService) {}

	@Get()
	findAll(): CleanVideo[] {
		return this.videosService.getVideos();
	}
}
