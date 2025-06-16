import { Module } from '@nestjs/common';
import { DemandService } from './demand.service';
import { DemandResolver } from './demand.resolver';
import { FileModule } from '../file/file.module';
import { PrismaService } from '../prisma/prisma.service';
import { LogsModule } from 'src/logs/logs.module';
@Module({
  imports: [FileModule, LogsModule],
  providers: [DemandResolver, DemandService, PrismaService],
  exports: [DemandService],
})
export class DemandModule {}
