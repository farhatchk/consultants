import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { FileService } from 'src/file/file.service';
import { CreateMessageInput } from './dto/create-message.input';
import { Message, PaginatedMessage } from './message.type';

@Injectable()
export class MessageService {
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
    private prisma: PrismaService,
    private fileService: FileService,
  ) {}

  private getNotificationMessage(message: Message): string {
    if (message.content) {
      return message.content;
    }

    if (message.files && message.files.length > 0) {
      const fileCount = message.files.length;
      const fileType = this.getFileType(message.files[0]);

      if (fileCount === 1) {
        return `Nouveau ${fileType} envoyé`;
      } else {
        return `${fileCount} ${fileType}s envoyés`;
      }
    }

    return 'Nouveau message';
  }

  private getFileType(fileUrl: string): string {
    const extension = fileUrl.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif':
        return 'photo';
      case 'mp4':
      case 'mov':
      case 'avi':
        return 'vidéo';
      case 'pdf':
        return 'document PDF';
      case 'doc':
      case 'docx':
        return 'document Word';
      case 'xls':
      case 'xlsx':
        return 'document Excel';
      default:
        return 'fichier';
    }
  }

  async sendMessage(data: CreateMessageInput, senderId: string) {
    const fileUrls = data.files
      ? await this.fileService.uploadFiles(data.files)
      : [];

    let inbox = await this.prisma.inbox.findFirst({
      where: {
        id: data.inboxId ?? undefined,
        creatorId: data.inboxId ? undefined : senderId,
        ...(data.receiverId
          ? {
              isPublic: false,
              members: { every: { id: { in: [senderId, data.receiverId] } } },
            }
          : {}),
      },
      include: this.inboxInclude,
    });

    if (!inbox) {
      const [receiver, sender] = await Promise.all([
        data.receiverId
          ? this.prisma.user.findUnique({ where: { id: data.receiverId } })
          : null,

        this.prisma.user.findUnique({ where: { id: senderId } }),
      ]);

      if (data.receiverId && !receiver) throw new Error('Receiver not found');
      inbox = await this.prisma.inbox.create({
        data: {
          isGroup: false,
          isPublic: false,
          title: `${receiver.firstname} ${receiver.lastname}`,
          image: receiver.picture,
          lastMessage:
            data?.content ||
            this.getNotificationMessage({
              ...data,
              files: fileUrls,
            } as Message),
          lastMessageDate: new Date(),
          lastMessageSenderId: senderId,
          creatorId: senderId,
          members: {
            connect: [
              { id: senderId },
              ...(data.receiverId ? [{ id: data.receiverId }] : []),
            ],
          },
        },
        include: this.inboxInclude,
      });
    }

    await this.prisma.inbox.update({
      where: { id: inbox.id },
      data: {
        lastMessage:
          data?.content ||
          this.getNotificationMessage({ ...data, files: fileUrls } as Message),
        lastMessageDate: new Date(),
        lastMessageSenderId: senderId,
      },
      include: this.inboxInclude,
    });

    const message = await this.prisma.message.create({
      data: {
        content: data.content,
        inboxId: inbox.id,
        senderId,
        files: fileUrls,
        createdAt: new Date(),
      },
      include: {
        sender: true,
        inbox: {
          include: {
            members: true,
            creator: true,
          },
        },
      },
    });

    return message;
  }

  async removeMessage(messageId: string) {
    const message = await this.prisma.message.findUnique({
      where: { id: messageId },
    });
    if (!message) throw new Error('Message not found');

    return await this.prisma.message.delete({
      where: { id: messageId },
    });
  }

  async deleteMessage(messageId: string, userId: string): Promise<Message> {
    const message = await this.prisma.message.findUnique({
      where: { id: messageId },
    });

    if (!message || message.senderId !== userId) {
      throw new Error('Message not found or unauthorized');
    }

    const deletedMessage = await this.prisma.message.delete({
      where: { id: messageId },
    });

    return deletedMessage;
  }

  async getMessages(
    inboxId: string,
    page?: number,
    limit?: number,
  ): Promise<PaginatedMessage> {
    const [result, count] = await Promise.all([
      this.prisma.message.findMany({
        where: { inboxId },
        orderBy: { createdAt: 'desc' },
        skip: page && limit ? (page - 1) * limit : undefined,
        take: limit,
        include: {
          sender: true,
        },
      }),
      this.prisma.message.count({
        where: { inboxId },
      }),
    ]);

    return { result, count };
  }
}
