import { Module } from '@nestjs/common';
import { RedisService } from '../redis/redis.service.js';
import { createAuth } from './auth.js';
import { EmailModule } from '../email/email.module.js';
import { EmailService } from '../email/email.service.js';

export const BETTER_AUTH = 'BETTER_AUTH';

@Module({
    imports: [EmailModule],

    providers: [
        {
            provide: BETTER_AUTH,
            inject: [RedisService, EmailService],

            useFactory: (
                redisService: RedisService,
                emailService: EmailService,
            ) => {
                return createAuth(
                    redisService.getClient(),
                    emailService,
                )
            }
        },
    ],
    
    exports: [BETTER_AUTH],
})

export class AuthModule { }
