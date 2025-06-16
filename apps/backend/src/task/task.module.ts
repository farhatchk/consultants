import { Module } from '@nestjs/common';
import { TaskService } from './task.service';
import { TaskResolver } from './task.resolver';
import { PrismaService } from '../prisma/prisma.service';
import { LogsModule } from '../logs/logs.module';
import { FileModule } from 'src/file/file.module';

@Module({
  imports: [LogsModule, FileModule],
  providers: [TaskService, TaskResolver, PrismaService],
  exports: [TaskService],
})
export class TaskModule {}
