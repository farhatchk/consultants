import { Module } from '@nestjs/common';
import { DevisService } from './devis.service';
import { DevisResolver } from './devis.resolver';
import { PrismaService } from 'src/prisma/prisma.service';
import { FileModule } from 'src/file/file.module';
import { LogsModule } from 'src/logs/logs.module';
import { PdfModule } from 'src/pdf/pdf.module';

@Module({
  providers: [DevisService, DevisResolver, PrismaService],
  exports: [DevisService],
  imports: [FileModule, LogsModule, PdfModule],
})
export class DevisModule {}
