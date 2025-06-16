import { Module } from '@nestjs/common';
import { LogsService } from './logs.service';
import { LoggingInterceptor } from './logging.interceptor';
import { PrismaService } from '../prisma/prisma.service';
import { LogsResolver } from './logs.resolver';

@Module({
  providers: [LogsService, PrismaService, LoggingInterceptor, LogsResolver],
  exports: [LogsService, LoggingInterceptor],
})
export class LogsModule {}
