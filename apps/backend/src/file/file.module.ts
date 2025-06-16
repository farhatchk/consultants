import { Module } from '@nestjs/common';
import { FileService } from './file.service';
import { AwsModule } from 'src/aws/aws.module';

@Module({
  providers: [FileService],
  exports: [FileService],
  imports: [AwsModule],
})
export class FileModule {}
