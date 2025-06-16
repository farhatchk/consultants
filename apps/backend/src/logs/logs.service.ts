import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { LogAction } from './enums/log-action.enum';

@Injectable()
export class LogsService {
  constructor(private prisma: PrismaService) {}

  async createLog(
    action: LogAction,
    message: string,
    actorId: string,
    targetIds?: string[],
    metadata?: any,
  ) {
    return this.prisma.log.create({
      data: {
        action,
        message,
        actorId,
        metadata,
        targets: targetIds
          ? {
              connect: targetIds.map((id) => ({ id })),
            }
          : undefined,
      },
      include: {
        actor: {
          select: {
            id: true,
            firstname: true,
            lastname: true,
          },
        },
        targets: {
          select: {
            id: true,
            firstname: true,
            lastname: true,
          },
        },
      },
    });
  }

  async getUserLogs(userId: string) {
    return this.prisma.log.findMany({
      where: {
        OR: [
          { targets: { some: { id: userId } } },
          { targets: { none: {} } }, // Public logs
          { actorId: userId },
        ],
      },
      include: {
        actor: {
          select: {
            id: true,
            firstname: true,
            lastname: true,
          },
        },
        targets: {
          select: {
            id: true,
            firstname: true,
            lastname: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async getStaffLogs(managerId: string) {
    // Get all staff members managed by this user
    const staffMembers = await this.prisma.staff.findMany({
      where: { managerId },
      select: { userId: true },
    });

    const staffUserIds = staffMembers.map((staff) => staff.userId);

    return this.prisma.log.findMany({
      where: {
        OR: [
          { targets: { some: { id: { in: staffUserIds } } } },
          { actorId: { in: staffUserIds } },
        ],
      },
      include: {
        actor: {
          select: {
            id: true,
            firstname: true,
            lastname: true,
          },
        },
        targets: {
          select: {
            id: true,
            firstname: true,
            lastname: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async getClientLogs(consultantId: string) {
    // Get all clients of this consultant
    const clients = await this.prisma.user.findMany({
      where: { consultantId },
      select: { id: true },
    });

    const clientIds = clients.map((client) => client.id);

    return this.prisma.log.findMany({
      where: {
        OR: [
          { targets: { some: { id: { in: clientIds } } } },
          { actorId: { in: clientIds } },
        ],
      },
      include: {
        actor: {
          select: {
            id: true,
            firstname: true,
            lastname: true,
          },
        },
        targets: {
          select: {
            id: true,
            firstname: true,
            lastname: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
