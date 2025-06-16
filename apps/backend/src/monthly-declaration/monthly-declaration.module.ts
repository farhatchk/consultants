import { Module } from '@nestjs/common';
import { MonthlyDeclarationService } from './monthly-declaration.service';
import { MonthlyDeclarationResolver } from './monthly-declaration.resolver';
import { PrismaService } from 'src/prisma/prisma.service';
import { LogsModule } from 'src/logs/logs.module';

@Module({
  providers: [
    MonthlyDeclarationService,
    MonthlyDeclarationResolver,
    PrismaService,
  ],
  imports: [LogsModule],
})
export class MonthlyDeclarationModule {}
