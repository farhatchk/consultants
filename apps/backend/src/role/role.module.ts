import { Module } from '@nestjs/common';
import { RoleResolver } from './role.resolver';
import { RoleService } from './role.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  providers: [RoleResolver, RoleService, PrismaService],
})
export class RoleModule {}
