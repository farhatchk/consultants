import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { FileService } from '../file/file.service';
import { CreateInboxInput, UpdateInboxInput } from './dto/create-inbox.input';
import { SearchInboxInput } from './dto/search-inbox.input';
import { PaginatedInboxes } from './inbox.type';

@Injectable()
export class InboxService {
  private readonly inboxInclude = {
    creator: true,
    members: true,
    lastMessageSender: true,
    messages: {
      include: {
        sender: true,
      },
    },
    adminUsers: true,
  };

  constructor(
    private readonly prisma: PrismaService,
    private readonly fileService: FileService,
  ) {}

  async getUserInboxes(
    userId: string,
    page?: number,
    limit?: number,
  ): Promise<PaginatedInboxes> {
    const [inboxes, count] = await Promise.all([
      this.prisma.inbox.findMany({
        where: {
          OR: [
            {
              members: {
                some: { id: userId },
              },
            },
            { creatorId: userId },
          ],
        },
        orderBy: { lastMessageDate: 'desc' },
        include: this.inboxInclude,
        skip: page && limit ? (page - 1) * limit : undefined,
        take: limit,
      }),
      this.prisma.inbox.count({
        where: {
          members: {
            some: { id: userId },
          },
        },
      }),
    ]);

    return { result: inboxes, count };
  }

  async createGroupInbox(createInboxInput: CreateInboxInput, userId: string) {
    const { isGroup, title, isPublic, image, members } = createInboxInput;
    let imageUrl: string;

    if (typeof image === 'string') {
      imageUrl = image;
    } else if (image) {
      imageUrl = await this.fileService.getFileUrl(image);
    }

    // Ensure creator is in members list
    const membersWithCreator = [...new Set([...members, userId])];

    const inbox = await this.prisma.inbox.create({
      data: {
        isGroup,
        creatorId: userId,
        title,
        isPublic,
        image: imageUrl || '',
        members: {
          connect: membersWithCreator.map((id) => ({ id })),
        },
      },
      include: this.inboxInclude,
    });

    return inbox;
  }

  async updateInbox(inboxId: string, input: UpdateInboxInput) {
    const { title, image } = input;
    let imageUrl: string;
    if (typeof image === 'string') {
      imageUrl = image;
    } else if (image) {
      imageUrl = await this.fileService.getFileUrl(image);
    }
    return await this.prisma.inbox.update({
      where: { id: inboxId },
      data: {
        title,
        image: imageUrl || '',
      },
      include: this.inboxInclude,
    });
  }

  async deleteUserFromInbox(inboxId: string, userId: string) {
    const inbox = await this.prisma.inbox.update({
      where: { id: inboxId },
      data: {
        members: {
          disconnect: { id: userId },
        },
      },
      include: { members: true },
    });

    return inbox;
  }

  async inboxes(page?: number, limit?: number): Promise<PaginatedInboxes> {
    const [result, count] = await Promise.all([
      this.prisma.inbox.findMany({
        include: this.inboxInclude,
        orderBy: [
          { updatedAt: 'desc' },
          { lastMessageDate: 'desc' },
          { createdAt: 'desc' },
        ],
        skip: page && limit ? (page - 1) * limit : undefined,
        take: limit,
      }),
      this.prisma.inbox.count(),
    ]);

    return { result, count };
  }

  async deleteInbox(inboxId: string, userId: string) {
    // Check if this is a consultant group chat
    const inbox = await this.prisma.inbox.findUnique({
      where: { id: inboxId },
    });

    if (inbox?.isConsultantGroup) {
      throw new ForbiddenException('Cannot delete consultant group chat');
    }

    return await this.prisma.inbox.update({
      where: { id: inboxId },
      data: {
        members: {
          disconnect: { id: userId },
        },
      },
    });
  }

  async removeInbox(inboxId) {
    return await this.prisma.inbox.delete({
      where: { id: inboxId },
    });
  }

  async privateInboxes(
    userId: string,
    page?: number,
    limit?: number,
  ): Promise<PaginatedInboxes> {
    const [result, count] = await Promise.all([
      this.prisma.inbox.findMany({
        where: {
          isPublic: false,
          isGroup: false,
          members: { some: { id: userId } },
        },
        include: this.inboxInclude,
        orderBy: [{ lastMessageDate: 'desc' }, { updatedAt: 'desc' }],
        skip: page && limit ? (page - 1) * limit : undefined,
        take: limit,
      }),
      this.prisma.inbox.count({
        where: {
          isPublic: false,
          isGroup: false,
          members: { some: { id: userId } },
        },
      }),
    ]);

    return { result, count };
  }

  async ourConversation(userId: string, receiverId: string) {
    return await this.prisma.inbox.findFirst({
      where: {
        isGroup: false,
        isPublic: false,
        creatorId: userId,
        members: {
          every: {
            id: {
              in: [userId, receiverId],
            },
          },
        },
      },
      include: this.inboxInclude,
    });
  }

  async joinInbox(inboxId: string, userId: string) {
    return await this.prisma.inbox.update({
      where: { id: inboxId },
      data: {
        members: {
          connect: { id: userId },
        },
      },
      include: this.inboxInclude,
    });
  }

  async searchInboxByTitle(
    title: string,
    userId: string,
    page?: number,
    limit?: number,
  ): Promise<PaginatedInboxes> {
    const [result, count] = await Promise.all([
      this.prisma.inbox.findMany({
        where: {
          title: {
            contains: title,
          },
        },
        include: this.inboxInclude,
        orderBy: [{ lastMessageDate: 'desc' }, { updatedAt: 'desc' }],
        skip: page && limit ? (page - 1) * limit : undefined,
        take: limit,
      }),
      this.prisma.inbox.count({
        where: {
          title: {
            contains: title,
          },
        },
      }),
    ]);

    return { result, count };
  }

  async searchInbox(userId: string, input: SearchInboxInput) {
    const { receiverId } = input;
    if (receiverId) {
      return await this.prisma.inbox.findFirst({
        where: {
          isGroup: false,
          isPublic: false,
          creatorId: userId,
          members: {
            every: {
              id: {
                in: [userId, receiverId],
              },
            },
          },
        },
        include: this.inboxInclude,
      });
    }
    return await this.prisma.inbox.findFirst({
      where: {
        isPublic: false,
        creatorId: userId,
      },
      include: this.inboxInclude,
    });
  }

  async inboxById(inboxId: string) {
    return await this.prisma.inbox.findUnique({
      where: { id: inboxId },
      include: this.inboxInclude,
    });
  }

  async getInboxes(page: number, limit: number) {
    const [result, count] = await Promise.all([
      this.prisma.inbox.findMany({
        skip: (page - 1) * limit,
        take: limit,
        where: { isPublic: true },
        include: this.inboxInclude,
        orderBy: [{ lastMessageDate: 'desc' }, { updatedAt: 'desc' }],
      }),
      this.prisma.inbox.count(),
    ]);
    return { result, count };
  }

  async createConsultantGroupChat(consultantId: string) {
    const consultant = await this.prisma.user.findUnique({
      where: { id: consultantId },
      include: { staffProfile: true },
    });

    if (!consultant) {
      throw new Error('Consultant not found');
    }

    // Create the consultant group chat
    const inbox = await this.prisma.inbox.create({
      data: {
        isGroup: true,
        isConsultantGroup: true,
        title: `${consultant.firstname} ${consultant.lastname}'s Team Chat`,
        creatorId: consultantId,
        members: {
          connect: { id: consultantId },
        },
        adminUsers: {
          connect: { id: consultantId },
        },
      },
      include: this.inboxInclude,
    });

    return inbox;
  }

  async addStaffToConsultantGroup(staffId: string, consultantId: string) {
    // Find the consultant's group chat
    const groupChat = await this.prisma.inbox.findFirst({
      where: {
        creatorId: consultantId,
        isConsultantGroup: true,
      },
    });

    if (!groupChat) {
      throw new Error('Consultant group chat not found');
    }

    // Add the staff member to the group
    return this.prisma.inbox.update({
      where: { id: groupChat.id },
      data: {
        members: {
          connect: { id: staffId },
        },
      },
      include: this.inboxInclude,
    });
  }

  async removeStaffFromConsultantGroup(staffId: string, consultantId: string) {
    // Find the consultant's group chat
    const groupChat = await this.prisma.inbox.findFirst({
      where: {
        creatorId: consultantId,
        isConsultantGroup: true,
      },
    });

    if (!groupChat) {
      throw new Error('Consultant group chat not found');
    }

    // Remove the staff member from the group
    return this.prisma.inbox.update({
      where: { id: groupChat.id },
      data: {
        members: {
          disconnect: { id: staffId },
        },
      },
      include: this.inboxInclude,
    });
  }
}
