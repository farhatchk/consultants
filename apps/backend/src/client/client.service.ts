import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateClientInput } from './dto/create-client.input';
import { UserService } from '../user/user.service';
import { Prisma } from '@prisma/client';
import { FileService } from 'src/file/file.service';
import { FileUpload } from 'graphql-upload';
import { FilterClientsInput } from './dto/filter-clients.input';

@Injectable()
export class ClientService {
  constructor(
    private prisma: PrismaService,
    private userService: UserService,
    private fileService: FileService,
  ) {}

  async findAll() {
    return this.prisma.client.findMany({
      include: {
        collaborator: true,
        user: {
          include: {
            consultant: true,
          },
        },
      },
    });
  }

  private parseOtherInfo(client: any) {
    if (client.otherInfo) {
      return {
        ...client,
        otherInfo: client.otherInfo.map((item: string) => JSON.parse(item)),
      };
    }
    return client;
  }

  async findOne(id: string) {
    const client = await this.prisma.client.findUnique({
      where: { id },
      include: {
        collaborator: true,
        user: {
          include: {
            consultant: true,
          },
        },
      },
    });
    return this.parseOtherInfo(client);
  }

  async getDocumentLinks(documentsAssocies: FileUpload[]) {
    let documents = [];
    if (documentsAssocies) {
      documents = await Promise.all(
        documentsAssocies.map(async (image) => {
          const uploadedPicture = await this.fileService.uploadFile(image);
          return `${process.env.MINIO_ENDPOINT}/${uploadedPicture}`;
        }),
      );
    }
    return documents;
  }
  async create(createClientInput: CreateClientInput, consultantId: string) {
    const {
      firstname,
      lastname,
      email,
      password,
      documentsAssocies,
      otherInfo,
      collaboratorId,
      ...clientData
    } = createClientInput;

    return this.prisma.$transaction(async (tx) => {
      const user = await this.userService.createUser({
        email,
        password,
        firstname,
        lastname,
        role: 'client',
        consultantId,
      });
      const documents = await this.getDocumentLinks(documentsAssocies);

      return tx.client.create({
        data: {
          ...clientData,
          name: `${firstname} ${lastname}`,
          userId: user.id,
          documentsAssocies: documents,
          otherInfo: otherInfo?.map((item) => JSON.stringify(item)) || [],
          collaboratorId: collaboratorId,
        },
        include: {
          collaborator: true,
          user: {
            include: {
              consultant: true,
            },
          },
        },
      });
    });
  }

  async update(id: string, updateClientInput: Partial<CreateClientInput>) {
    const {
      firstname,
      lastname,
      email,
      password,
      documentsAssocies,
      otherInfo,
      collaboratorId,
      ...clientData
    } = updateClientInput;

    return this.prisma.$transaction(async (tx) => {
      const client = await tx.client.findUnique({
        where: { id },
        include: { user: true },
      });

      if (!client) {
        throw new Error('Client not found');
      }

      if (firstname || lastname || email || password) {
        await this.userService.updateUser(client.userId, {
          firstname,
          lastname,
          email,
          password,
        });
      }

      const documents = await this.getDocumentLinks(documentsAssocies);

      return tx.client.update({
        where: { id },
        data: {
          ...clientData,
          ...(firstname && lastname && { name: `${firstname} ${lastname}` }),
          documentsAssocies: documents,
          collaboratorId: collaboratorId,
          otherInfo:
            otherInfo?.map((item) => JSON.stringify(item)) || undefined,
        },
        include: {
          collaborator: true,
          user: {
            include: {
              consultant: true,
            },
          },
        },
      });
    });
  }

  async findByUserId(userId: string) {
    const client = await this.prisma.client.findUnique({
      where: { userId },
      include: {
        collaborator: true,
        user: {
          include: {
            consultant: true,
          },
        },
      },
    });
    return this.parseOtherInfo(client);
  }

  async findByConsultantId(consultantId: string) {
    const clients = await this.prisma.client.findMany({
      where: {
        OR: [
          {
            user: {
              consultantId,
            },
          },
          { collaborator: { id: consultantId } },
        ],
      },
      include: {
        collaborator: true,
        user: {
          include: {
            consultant: true,
          },
        },
      },
    });
    return clients.map(this.parseOtherInfo);
  }

  async filterClients(filter: FilterClientsInput, staffId: string) {
    const where: any = {};

    if (filter?.search) {
      where.OR = [
        { name: { contains: filter.search, mode: 'insensitive' } },
        {
          user: { firstname: { contains: filter.search, mode: 'insensitive' } },
        },
        {
          user: { lastname: { contains: filter.search, mode: 'insensitive' } },
        },
      ];
    }

    if (!!staffId) {
      where.collaborators = {
        some: {
          id: staffId,
        },
      };
    }

    return this.prisma.client.findMany({
      where,
      include: {
        collaborator: true,
        user: {
          include: {
            consultant: true,
          },
        },
      },
    });
  }
}
