import { Module } from '@nestjs/common';
import { InboxService } from './inbox.service';
import { InboxResolver } from './inbox.resolver';
import { PrismaService } from 'src/prisma/prisma.service';
import { FileService } from 'src/file/file.service';
import { AwsService } from 'src/aws/aws.service';
import { PubSubService } from 'src/pubsub/pubsub.service';

@Module({
  providers: [
    InboxService,
    InboxResolver,
    PrismaService,
    FileService,
    AwsService,
    PubSubService,
  ],
  exports: [InboxService],
})
export class InboxModule {}
