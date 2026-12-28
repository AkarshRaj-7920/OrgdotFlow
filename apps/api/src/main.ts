import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express'
import express from 'express'
import { toNodeHandler } from 'better-auth/node'

import { AppModule } from './app.module.js';
import { BETTER_AUTH } from './auth/auth.module.js';
import { createAuth } from './auth/auth.js';


async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(
    AppModule,
    {
      bodyParser: false,
    }
  );

  const auth = app.get<ReturnType<typeof createAuth>>(BETTER_AUTH);

  const expressInstance = app.getHttpAdapter().getInstance();

  // Better Auth must recive requests before body parsing
  expressInstance.all('/api/auth/{*any}', toNodeHandler(auth));

  // Restore body parsing for regular NestJS endpoints.
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.enableShutdownHooks()

  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();
