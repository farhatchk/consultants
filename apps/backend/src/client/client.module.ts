import { Module } from '@nestjs/common';
import { ClientResolver } from './client.resolver';
import { ClientService } from './client.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { UserModule } from 'src/user/user.module';
import { FileModule } from 'src/file/file.module';
import { LogsModule } from 'src/logs/logs.module';

@Module({
  imports: [UserModule, FileModule, LogsModule],
  providers: [ClientService, ClientResolver, PrismaService],
  exports: [ClientService],
})
export class ClientModule {}
