import { Module } from '@nestjs/common';
import { EventService } from './event.service';
import { EventResolver } from './event.resolver';
import { PrismaService } from 'src/prisma/prisma.service';
import { LogsModule } from 'src/logs/logs.module';

@Module({
  providers: [EventService, EventResolver, PrismaService],
  imports: [LogsModule],
})
export class EventModule {}
