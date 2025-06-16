import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { UserResolver } from './user.resolver';
import { FileModule } from 'src/file/file.module';
import { LogsModule } from 'src/logs/logs.module';

@Module({
  providers: [UserService, UserResolver, PrismaService],
  exports: [UserService],
  imports: [FileModule, LogsModule],
})
export class UserModule {}
