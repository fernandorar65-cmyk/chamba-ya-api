import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CategoriesModule } from './categories/categories.module.js';
import { CreditsModule } from './credits/credits.module.js';
import { OpportunitiesModule } from './opportunities/opportunities.module.js';
import { ReviewsModule } from './reviews/reviews.module.js';
import { DatabaseModule } from './shared/database/database.module.js';
import { UsersModule } from './users/users.module.js';
import { VerificationsModule } from './verifications/verifications.module.js';
import { SharedModule } from './shared/shared.module.js';
import { WorkersModule } from './workers/workers.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    SharedModule,
    DatabaseModule,
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com
    ObserveModule.forRoot({
      appKey: 'YOUR_APP_KEY',
      appSecret: 'YOUR_APP_SECRET',
      serviceId: 'chamba-ya-api',
    }),
    UsersModule,
    WorkersModule,
    CategoriesModule,
    OpportunitiesModule,
    ReviewsModule,
    VerificationsModule,
    CreditsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
