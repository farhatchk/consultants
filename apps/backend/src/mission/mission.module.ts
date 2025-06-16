import { Module } from '@nestjs/common';
import { MissionService } from './mission.service';
import { MissionResolver } from './mission.resolver';
import { PrismaService } from 'src/prisma/prisma.service';
import { FileModule } from 'src/file/file.module';
import { LogsModule } from 'src/logs/logs.module';

@Module({
  providers: [MissionService, MissionResolver, PrismaService],
  imports: [FileModule, LogsModule],
})
export class MissionModule {}
