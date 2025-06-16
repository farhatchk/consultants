import { Module } from '@nestjs/common';
import { StaffService } from './staff.service';
import { StaffResolver } from './staff.resolver';
import { PrismaService } from 'src/prisma/prisma.service';
import { UserModule } from 'src/user/user.module';
import { FileModule } from 'src/file/file.module';
import { LogsModule } from 'src/logs/logs.module';
import { InboxModule } from 'src/inbox/inbox.module';

@Module({
  providers: [StaffService, StaffResolver, PrismaService],
  exports: [StaffService],
  imports: [UserModule, FileModule, LogsModule, InboxModule],
})
export class StaffModule {}
