import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, RedisClientType } from 'redis'

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger(RedisService.name);

    private client: RedisClientType;

    constructor(private readonly configService: ConfigService) {
        const redisUrl = this.configService.get<string>('REDIS_URL');

        if (!redisUrl) {
            throw new Error('REDIS_URL is missing from the enviorment variable');
        }
        
        // Creates Redis Client
        this.client = createClient({
            url: redisUrl
        });

        this.client.on('error', (err) => {
            this.logger.error('Redis error', err);
        });

        this.client.on('connect', () => {
            this.logger.log('Connecting to Redis...');
        });

        this.client.on('connect', () => {
            this.logger.log('Redis connection establised successfully');
        });

        this.client.on('reconnecting', () => {
            this.logger.log('Redis reconnecting...');
        });
    }

    // LifeCycle Hook if the current connection isn't established immediately 
    async onModuleInit() {
        await this.client.connect();
    }

    // Closes connection when application shuts down
    async onModuleDestroy() {
        if (this.client.isOpen) {
            await this.client.close();
            this.logger.log('Redis connection closed');
        }
    }

    getClient(): RedisClientType {
        return this.client;
    }

    // If everything works redis responda PONG
    async ping(): Promise<string> {
        return this.client.ping()
    }
}

