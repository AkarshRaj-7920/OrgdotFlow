import { Controller, Get } from '@nestjs/common';
import { RedisService } from './redis.service.js';

@Controller('redis')
export class RedisController {
    constructor(private readonly redisService: RedisService) { }

    @Get('ping')
    async ping() {
        const response = await this.redisService.ping();

        return {
            message: 'Redis connection successful',
            response
        };
    }
}
