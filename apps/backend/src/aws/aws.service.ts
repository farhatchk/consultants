import { Injectable, OnModuleInit } from '@nestjs/common';
import * as AWS from 'aws-sdk';

@Injectable()
export class AwsService implements OnModuleInit {
  private s3: AWS.S3;

  onModuleInit() {
    this.s3 = new AWS.S3({
      endpoint: process.env.MINIO_ENDPOINT,
      accessKeyId: process.env.MINIO_ACCESS_KEY,
      secretAccessKey: process.env.MINIO_SECRET_KEY,
      s3ForcePathStyle: true, // Important for MinIO compatibility
      signatureVersion: 'v4', // MinIO uses this signature version
    });
  }

  async uploadFile(
    bucketName: string,
    key: string,
    fileBuffer: Buffer,
    mimeType: string,
  ): Promise<string> {
    const params = {
      Bucket: bucketName,
      Key: key,
      Body: fileBuffer,
      ContentType: mimeType,
    };

    await this.s3.upload(params).promise();
    return `${bucketName}/${key}`;
  }

  async getFile(bucketName: string, key: string): Promise<Buffer> {
    const params = {
      Bucket: bucketName,
      Key: key,
    };

    const response = await this.s3.getObject(params).promise();
    return response.Body as Buffer;
  }

  async ensureBucket(bucketName: string): Promise<void> {
    try {
      await this.s3.headBucket({ Bucket: bucketName }).promise();
    } catch (err) {
      if (err.code === 'NotFound') {
        await this.s3.createBucket({ Bucket: bucketName }).promise();
      } else {
        throw err;
      }
    }
  }

  async removeFile(bucketName: string, key: string): Promise<void> {
    const params = {
      Bucket: bucketName,
      Key: key,
    };

    await this.s3.deleteObject(params).promise();
  }
}
