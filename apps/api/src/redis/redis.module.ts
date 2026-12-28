import { Module, Global } from '@nestjs/common';
import { RedisService } from './redis.service.js';
import { RedisController } from './redis.controller.js';

@Global()
@Module({
  providers: [RedisService],
  exports: [RedisService],
  controllers: [RedisController]
})
export class RedisModule {}
