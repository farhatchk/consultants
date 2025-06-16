import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserInput } from './dto/create-user.input';
import * as bcrypt from 'bcrypt';
import { FileService } from 'src/file/file.service';
import { UpdateUserInput } from './dto/update-user.input';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaService,
    private fileService: FileService,
  ) {}

  async createUser(createUserInput: CreateUserInput) {
    const { password, picture, location, consultantId, ...rest } =
      createUserInput || {};

    let pictureUrl: string | undefined;
    if (picture) {
      const uploadedPicture = await this.fileService.uploadFile(picture);
      pictureUrl = `${process.env.MINIO_ENDPOINT}/${uploadedPicture}`;
    }

    const hashedPassword = await this.hashPassword(password);

    const prismaData: any = {
      ...rest,
      password: hashedPassword,
      picture: pictureUrl,
      consultantId: consultantId || null,
    };

    if (location) {
      prismaData.location = {
        create: location,
      };
    }

    try {
      const user = await this.prisma.user.create({
        data: prismaData,
      });

      // Create default team group chat for users
      if (user.role === 'user') {
        await this.prisma.inbox.create({
          data: {
            title: `${user.firstname} ${user.lastname}'s Team Chat`,
            isGroup: true,
            isPublic: false,
            isConsultantGroup: true,
            creatorId: user.id,
            members: {
              connect: { id: user.id },
            },
            adminUsers: {
              connect: { id: user.id },
            },
          },
        });
      }

      return user;
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Email is already in use.');
      }
      throw error;
    }
  }

  async hashPassword(password: string): Promise<string> {
    if (!password) throw new Error('Password is required');
    return await bcrypt.hash(password, 10);
  }

  async findUserByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }
  async findAll() {
    return this.prisma.user.findMany({
      include: {
        clients: true,
        consultant: true,
      },
    });
  }

  async updateUser(id: string, data: UpdateUserInput) {
    const { picture, location, professionalCareer, password, ...rest } =
      data || {};
    let hashedPassword: string | undefined;
    if (password) {
      console.log('password', password);
      hashedPassword = await this.hashPassword(password);
      console.log('hashedPassword', hashedPassword);
    }

    let pictureUrl: string | undefined;
    if (picture) {
      const uploadedPicture = await this.fileService.uploadFile(picture);
      pictureUrl = `${process.env.MINIO_ENDPOINT}/${uploadedPicture}`;
    }

    const prismaData: any = {
      ...rest,
      picture: pictureUrl,
      password: hashedPassword,
    };

    if (location) {
      prismaData.location = {
        create: location,
      };
    }

    if (professionalCareer) {
      prismaData.professionalCareer = {
        create: professionalCareer.map((career) => ({
          title: career.title,
          location: career.location,
          fromDate: new Date(career.fromDate),
          toDate: new Date(career.toDate),
        })),
      };
    }

    return this.prisma.user.update({
      where: { id },
      data: prismaData,
    });
  }
  async getUserById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      include: {
        clients: true,
        consultant: true,
      },
    });
  }

  async getClients(consultantId: string) {
    return this.prisma.user.findMany({
      where: {
        consultantId,
      },
    });
  }
}
