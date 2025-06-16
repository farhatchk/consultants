import { Module } from '@nestjs/common';
import { MessageService } from './message.service';
import { MessageResolver } from './message.resolver';
import { PrismaService } from '../prisma/prisma.service';
import { FileService } from '../file/file.service';
import { AwsService } from 'src/aws/aws.service';
import { PubSubService } from 'src/pubsub/pubsub.service';

@Module({
  providers: [
    MessageService,
    MessageResolver,
    PrismaService,
    FileService,
    AwsService,
    PubSubService,
  ],
})
export class MessageModule {}
