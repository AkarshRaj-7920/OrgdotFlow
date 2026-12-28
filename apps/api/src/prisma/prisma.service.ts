import { Injectable, Logger, OnModuleDestroy, OnModuleInit,} from '@nestjs/common';
import { db } from './db.js';

@Injectable()
export class PrismaService implements OnModuleDestroy, OnModuleInit {
    private readonly logger = new Logger(PrismaService.name);

    async onModuleInit() {
        this.logger.log('Connecting to PostgresSQL...');

        try {
            await db.connect();
            this.logger.log('PostgresSQL connected successfully.');
        } catch (err) {
            this.logger.error('Failed to connect to PostgreSQL.', err);
            throw err;
        }
    }

    async onModuleDestroy() {
        await db.close();
        this.logger.log('PostgresSQL connection closed.');
    }
}
