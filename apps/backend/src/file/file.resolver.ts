import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { AwsService } from '../aws/aws.service';
import { GraphQLUpload, FileUpload } from 'graphql-upload';
import { UseGuards } from '@nestjs/common';
import { JwtGraphQLAuthGuard } from 'src/auth/jwt-auth.guard';
import { LastConnectionGuard } from 'src/guards/last-connection.guard';

@UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
@Resolver()
export class FileResolver {
  constructor(private readonly awsService: AwsService) {}

  @Mutation(() => String)
  async uploadFile(
    @Args({ name: 'file', type: () => GraphQLUpload }) file: FileUpload,
  ): Promise<string> {
    const { filename, createReadStream, mimetype } = file;

    const buffer = await new Promise<Buffer>((resolve, reject) => {
      const chunks: Buffer[] = [];
      createReadStream()
        .on('data', (chunk) => chunks.push(chunk))
        .on('end', () => resolve(Buffer.concat(chunks)))
        .on('error', (err) => reject(err));
    });

    const bucketName = process.env.MINIO_BUCKET;
    await this.awsService.ensureBucket(bucketName);

    return this.awsService.uploadFile(bucketName, filename, buffer, mimetype);
  }
}
