import { Injectable } from '@nestjs/common';
import { CreateMissionInput } from './dto/create-mission.input';
import { FileService } from 'src/file/file.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class MissionService {
  constructor(
    private readonly prisma: PrismaService,
    private fileService: FileService,
  ) {}

  async uploadFiles(input: CreateMissionInput) {
    const { files, demandId, clientId, ...rest } = input;
    let uploadedFiles = [];
    if (files) {
      uploadedFiles = await Promise.all(
        files.map(async (image) => {
          const uploadedPicture = await this.fileService.uploadFile(image);
          return `${process.env.MINIO_ENDPOINT}/${uploadedPicture}`;
        }),
      );
    }
    return { ...rest, files: uploadedFiles };
  }

  async createMission(input: CreateMissionInput, userId: string) {
    const data = await this.uploadFiles(input);

    const mission = await this.prisma.mission.create({
      data: {
        ...data,
        user: {
          connect: { id: userId },
        },
        demand: {
          connect: { id: input.demandId },
        },
        client: {
          connect: { id: input.clientId },
        },
      },
      include: {
        user: true,
        demand: true,
        client: true,
        tasks: true,
      },
    });

    return mission;
  }

  async updateMission(input: CreateMissionInput, missionId: string) {
    const data = await this.uploadFiles(input);

    const updatedMission = await this.prisma.mission.update({
      where: { id: missionId },
      data: {
        ...data,
        demand: input.demandId
          ? {
              connect: { id: input.demandId },
            }
          : undefined,
        client: input.clientId
          ? {
              connect: { id: input.clientId },
            }
          : undefined,
      },
      include: {
        user: true,
        demand: true,
        client: true,
        tasks: true,
      },
    });

    return updatedMission;
  }

  async getMissionsByUser(userId: string) {
    const missions = await this.prisma.mission.findMany({
      where: { userId },
      include: {
        user: true,
        demand: true,
        client: true,
        tasks: true,
      },
    });

    return missions;
  }

  async getMissionById(id: string) {
    const mission = await this.prisma.mission.findUnique({
      where: { id },
      include: {
        user: true,
        demand: true,
        client: true,
        tasks: true,
      },
    });

    if (!mission) {
      throw new Error('Mission not found');
    }

    return mission;
  }
}
