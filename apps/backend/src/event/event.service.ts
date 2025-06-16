import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateEventInput } from './dto/create-event.input';
import { FilterEventsInput } from './dto/filter-events.input';

@Injectable()
export class EventService {
  constructor(private prisma: PrismaService) {}

  async getEvents() {
    return this.prisma.event.findMany({
      include: {
        participants: true,
      },
    });
  }

  async getEventById(id: string) {
    return this.prisma.event.findUnique({
      where: {
        id,
      },
      include: {
        participants: true,
      },
    });
  }

  async createEvent(data: CreateEventInput, userId: string) {
    const { clientId, ...rest } = data;
    return this.prisma.event.create({
      data: {
        ...rest,
        participants: {
          connect: clientId
            ? [{ id: userId }, { id: clientId }]
            : [{ id: userId }],
        },
      },
      include: {
        participants: true,
      },
    });
  }

  async updateEvent(id: string, data: CreateEventInput, userId: string) {
    const { clientId, ...rest } = data;
    return this.prisma.event.update({
      where: {
        id,
      },
      data: {
        ...rest,
        participants: {
          connect: clientId
            ? [{ id: userId }, { id: clientId }]
            : [{ id: userId }],
        },
      },
      include: {
        participants: true,
      },
    });
  }

  async deleteEvent(id: string) {
    return this.prisma.event.delete({
      where: {
        id,
      },
      include: {
        participants: true,
      },
    });
  }

  async getEventsByUserId(userId: string) {
    return this.prisma.event.findMany({
      where: {
        participants: {
          some: {
            id: userId,
          },
        },
      },
      include: {
        participants: true,
      },
    });
  }

  async filterEvents(filter: FilterEventsInput, userId: string) {
    // Default to the current user (passed as userId parameter)
    let user = userId;

    // If filter.userId is provided, try to get that user's events instead
    if (filter?.userId) {
      const doesUserExist = await this.prisma.staff.findUnique({
        where: { id: filter.userId },
        include: { user: true },
      });

      // If the staff exists and has a user, use that user's ID
      if (doesUserExist?.user?.id) {
        user = doesUserExist.user.id;
      }
      // Otherwise, keep using the current user (userId parameter)
    }

    const where: any = {
      participants: {
        some: {
          id: user,
        },
      },
    };

    if (filter?.search) {
      where.OR = [
        { title: { contains: filter.search, mode: 'insensitive' } },
        { description: { contains: filter.search, mode: 'insensitive' } },
      ];
    }

    if (filter?.status) {
      where.status = filter.status;
    }

    if (filter?.type) {
      where.type = filter.type;
    }

    if (filter?.startDate || filter?.endDate) {
      where.AND = [];

      if (filter?.startDate) {
        where.AND.push({
          start: {
            gte: filter.startDate,
          },
        });
      }

      if (filter?.endDate) {
        where.AND.push({
          end: {
            lte: filter.endDate,
          },
        });
      }
    }

    return this.prisma.event.findMany({
      where,
      include: {
        participants: true,
      },
      orderBy: { start: 'asc' },
    });
  }
}
