import { Module } from '@nestjs/common';
import { SubtaskService } from './subtask.service';
import { SubtaskResolver } from './subtask.resolver';
import { PrismaService } from 'src/prisma/prisma.service';
import { LogsModule } from 'src/logs/logs.module';
import { FileModule } from 'src/file/file.module';

@Module({
  providers: [SubtaskService, SubtaskResolver, PrismaService],
  imports: [LogsModule, FileModule],
})
export class SubtaskModule {}
