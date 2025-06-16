import { ExecutionContext, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { PrismaService } from './prisma/prisma.service';
import { ConfigModule } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import { join } from 'path';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { AwsService } from './aws/aws.service';
import { FileResolver } from './file/file.resolver';
import { FileService } from './file/file.service';
import { FileModule } from './file/file.module';
import { AwsModule } from './aws/aws.module';
import { PubSubService } from './pubsub/pubsub.service';
import { PubsubModule } from './pubsub/pubsub.module';
import { JwtService } from '@nestjs/jwt';
import { MonthlyDeclarationModule } from './monthly-declaration/monthly-declaration.module';
import { MissionModule } from './mission/mission.module';
import { ClientModule } from './client/client.module';
import { StaffModule } from './staff/staff.module';
import { RoleModule } from './role/role.module';
import { TaskModule } from './task/task.module';
import { EventModule } from './event/event.module';
import { DemandModule } from './demand/demand.module';
import { LogsModule } from './logs/logs.module';
import { ValidationRequestModule } from './validation-request/validation-request.module';
import { SubtaskModule } from './subtask/subtask.module';
import { DevisModule } from './devis/devis.module';
import { BdcModule } from './bdc/bdc.module';
import { PdfModule } from './pdf/pdf.module';
import { MessageModule } from './message/message.module';
import { InboxModule } from './inbox/inbox.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      csrfPrevention: false,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      subscriptions: {
        'graphql-ws': {
          path: '/graphql',
        },
      },
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    AuthModule,
    UserModule,
    FileModule,
    AwsModule,
    PubsubModule,
    MonthlyDeclarationModule,
    MissionModule,
    ClientModule,
    StaffModule,
    RoleModule,
    EventModule,
    TaskModule,
    DemandModule,
    LogsModule,
    ValidationRequestModule,
    SubtaskModule,
    DevisModule,
    BdcModule,
    PdfModule,
    MessageModule,
    InboxModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    PrismaService,
    AwsService,
    FileResolver,
    FileService,
    PubSubService,
  ],
  exports: [PrismaService, AwsService],
})
export class AppModule {}
