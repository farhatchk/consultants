import { Injectable } from '@nestjs/common';
import { AwsService } from '../aws/aws.service';
import { FileUpload } from 'graphql-upload';
import { randomUUID } from 'crypto';
import * as path from 'path';

@Injectable()
export class FileService {
  constructor(private readonly awsService: AwsService) {}

  private makeUniqueFilename(originalName: string) {
    const ext = path.extname(originalName);
    return `${randomUUID()}${ext}`;
  }

  async uploadFile(file: FileUpload): Promise<string> {
    const { filename, createReadStream, mimetype } = await file;

    const buffer = await new Promise<Buffer>((resolve, reject) => {
      const chunks: Buffer[] = [];
      createReadStream()
        .on('data', (chunk) => chunks.push(chunk))
        .on('end', () => resolve(Buffer.concat(chunks)))
        .on('error', (err) => reject(err));
    });

    const bucketName = process.env.MINIO_BUCKET;
    await this.awsService.ensureBucket(bucketName);

    const uniqueName = this.makeUniqueFilename(filename);
    await this.awsService.uploadFile(bucketName, uniqueName, buffer, mimetype);

    return uniqueName;
  }

  async getFileUrl(file: FileUpload): Promise<string> {
    const uploadedKey = await this.uploadFile(file);
    return `${process.env.MINIO_ENDPOINT}/${process.env.MINIO_BUCKET}/${uploadedKey}`;
  }

  async uploadFiles(files: FileUpload[]): Promise<string[]> {
    const fileUrls = await Promise.all(
      files.map(async (file) => {
        const key = await this.uploadFile(file);
        return `${process.env.MINIO_ENDPOINT}/${process.env.MINIO_BUCKET}/${key}`;
      }),
    );
    return fileUrls;
  }

  async removeFile(filePath: string): Promise<void> {
    const bucketName = process.env.MINIO_BUCKET;
    const key = filePath.replace(
      `${process.env.MINIO_ENDPOINT}/${process.env.MINIO_BUCKET}`,
      '',
    );
    await this.awsService.removeFile(bucketName, key);
  }
}
