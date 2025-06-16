import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDemandInput } from './dto/create-demand.input';
import { FileService } from '../file/file.service';

@Injectable()
export class DemandService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly fileService: FileService,
  ) {}

  async uploadFiles(input: CreateDemandInput) {
    const { files, receiverId, ...rest } = input;
    let uploadedFiles = [];
    if (files) {
      uploadedFiles = await Promise.all(
        files.map(async (file) => {
          const uploadedFile = await this.fileService.uploadFile(file);
          return `${process.env.MINIO_ENDPOINT}/${uploadedFile}`;
        }),
      );
    }
    return { ...rest, files: uploadedFiles };
  }

  async create(input: CreateDemandInput, creatorId: string) {
    const data = await this.uploadFiles(input);

    return this.prisma.demand.create({
      data: {
        ...data,
        creator: {
          connect: { id: creatorId },
        },
        receiver: {
          connect: { id: input.receiverId },
        },
      },
      include: {
        creator: true,
        receiver: true,
        missions: true,
      },
    });
  }

  async findAll() {
    return this.prisma.demand.findMany({
      include: {
        creator: true,
        receiver: true,
        missions: true,
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.demand.findUnique({
      where: { id },
      include: {
        creator: true,
        receiver: true,
        missions: true,
      },
    });
  }

  async findByCreatorId(creatorId: string) {
    return this.prisma.demand.findMany({
      where: { creatorId },
      include: {
        creator: true,
        receiver: true,
        missions: true,
      },
    });
  }

  async findByReceiverId(receiverId: string) {
    return this.prisma.demand.findMany({
      where: { receiverId },
      include: {
        creator: true,
        receiver: true,
        missions: true,
      },
    });
  }

  async update(id: string, input: CreateDemandInput) {
    const data = await this.uploadFiles(input);

    return this.prisma.demand.update({
      where: { id },
      data: {
        ...data,
        receiver: {
          connect: { id: input.receiverId },
        },
      },
      include: {
        creator: true,
        receiver: true,
        missions: true,
      },
    });
  }

  async remove(id: string) {
    return this.prisma.demand.delete({
      where: { id },
      include: {
        creator: true,
        receiver: true,
        missions: true,
      },
    });
  }
}
