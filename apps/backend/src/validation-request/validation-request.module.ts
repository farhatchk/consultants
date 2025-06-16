import { Module } from '@nestjs/common';
import { ValidationRequestService } from './validation-request.service';
import { ValidationRequestResolver } from './validation-request.resolver';
import { PrismaService } from '../prisma/prisma.service';
import { LogsModule } from 'src/logs/logs.module';

@Module({
  providers: [
    ValidationRequestService,
    ValidationRequestResolver,
    PrismaService,
  ],
  imports: [LogsModule],
  exports: [ValidationRequestService],
})
export class ValidationRequestModule {}
