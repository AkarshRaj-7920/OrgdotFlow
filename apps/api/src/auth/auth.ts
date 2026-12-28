import { betterAuth, type SecondaryStorage } from 'better-auth';
import { prismaAdapter } from '@prisma/orm-better-auth'
import type { RedisClientType } from 'redis'
import { db } from '../prisma/db.js';
import { emailOTP } from 'better-auth/plugins'
// import { Resend } from 'resend'
import { EmailService } from '../email/email.service.js';

const REDIS_PREFIX = 'orgflow:better-auth';

export function createAuth(
    redis: RedisClientType,
    emailService: EmailService
): ReturnType<typeof betterAuth<any>> {

    const secret = process.env.BETTER_AUTH_SECRET;
    const baseURL = process.env.BETTER_AUTH_URL;

    if (!secret) {
        throw new Error('BETTER_AUTH_SECRET is missing');
    }

    if (!baseURL) {
        throw new Error('BETTER_AUTH_URL is missing');
    }

    const secondaryStorage: SecondaryStorage = {
        get: async (key) => {
            return redis.get(`${REDIS_PREFIX}${key}`);
        },

        getAndDelete: async (key) => {
            return redis.getDel(`${REDIS_PREFIX}${key}`);
        },

        async set(key, value, ttl) {
            const redisKey = `${REDIS_PREFIX}${key}`;

            if (ttl) {
                await redis.set(redisKey, value, { EX: ttl });
            } else {
                await redis.set(redisKey, value);
            }
        },

        async delete(key) {
            await redis.del(`${REDIS_PREFIX}${key}`);
        },

        async increment(key, ttl) {
            if (!Number.isInteger(ttl) || ttl <= 0) {
                throw new TypeError('Redis TTL must be a positive integer');
            }

            const [value] = await redis
                .multi()
                .incr(`${REDIS_PREFIX}${key}`)
                .expire(`${REDIS_PREFIX}${key}`, ttl, 'NX')
                .execTyped();

            return value;
        }
    }

    return betterAuth({
        appName: 'Org.Flow',
        baseURL,
        secret,

        database: prismaAdapter(db),

        advanced: {
            database: {
                generateId: 'uuid',
            },
        },

        user: {
            fields: {
                name: 'displayname',
            },

            additionalFields: {
                firstname: {
                    type: 'string',
                    required: true,
                },

                lastname: {
                    type: 'string',
                    required: false,
                },

                username: {
                    type: 'string',
                    required: false,
                },
            },
        },

        emailAndPassword: {
            enabled: true,
            minPasswordLength: 8,
            maxPasswordLength: 128,
        },

        emailVerification: {
            sendOnSignUp: true
        },

        session: {
            storeSessionInDatabase: true,
        },

        verification: {
            storeInDatabase: true,
        },

        secondaryStorage,

        plugins: [
            emailOTP({
                overrideDefaultEmailVerification: true,
                otpLength: 6,
                expiresIn: 300,
                sendVerificationOnSignUp: true,

                async sendVerificationOTP({ email, otp, type }) {
                    const subject = type === 'email-verification' ? 'Verify your Org.Flow email' : type === 'sign-in' ? 'Your Org.Flow sign-in code' : 'Reset your Org.Flow password';

                    try {
                        const result = await emailService.sendMail({
                            to: email,
                            subject,
                            html: `
                                 <div style="font-family: Arial, sans-serif;">
                                    <h2>Org.Flow</h2>
                                    <p>Your verification code is:</p>
                                    <h1 style="letter-spacing: 8px;">${otp}</h1>
                                    <p>This code expires in 5 minutes.</p>
                                    <p>If you didn't request this code, ignore this email.</p>
                                </div>
                            `,
                            text: `Your Org.Flow verification code is ${otp}. It expires is 5 minutes.`
                        })

                        console.log('[EmailService] OTP email sent:', result.messageId);
                    } catch (error) {
                        console.error('[EmailService] OTP delivery failed:', error);
                        throw new Error('Unable to send verification email');
                    }
                }
            })
        ]
    });
}