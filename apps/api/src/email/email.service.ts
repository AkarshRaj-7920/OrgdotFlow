import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer, {type Transporter} from 'nodemailer'

@Injectable()
export class EmailService implements OnModuleInit {
    private transporter: Transporter;

    constructor(private readonly configService: ConfigService) {
        const host = this.configService.get<string>('SMTP_HOST');
        const port = Number(this.configService.get<string>('SMTP_PORT'));
        const user = this.configService.get<string>('SMTP_USER');
        const password = this.configService.get<string>('SMTP_PASSWORD');

        if (!host || !port || !user || !password) {
            throw new Error('SMTP configuration is incomplete');
        }

        this.transporter = nodemailer.createTransport({
            host,
            port,
            secure: port === 465,
            auth: {
                user,
                pass: password,
            },
        });
    }
    
    async onModuleInit() {
        try {
            await this.transporter.verify();
            console.log('[EmailService SMTP connection established]');
        } catch (error) {
            console.error('[EmailService] SMTP connection failed:', error);
            throw error;
        }
    }

    async sendMail(options: {
        to: string;
        subject: string;
        html: string;
        text: string;
    }) {
        const from = this.configService.get<string>('EMAIL_FROM');

        if (!from) {
            throw new Error('EMAIL_FROM is missing');
        }

        return this.transporter.sendMail({
            from,
            ...options,
        });
    }
}
