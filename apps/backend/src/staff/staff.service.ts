import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStaffInput, UpdateStaffInput } from './dto/create-staff.input';
import { UserService } from '../user/user.service';
import { InboxService } from '../inbox/inbox.service';

@Injectable()
export class StaffService {
  constructor(
    private prisma: PrismaService,
    private userService: UserService,
    private inboxService: InboxService,
  ) {}

  async findByOwnerId(userId: string) {
    return this.prisma.staff.findMany({
      where: { createdById: userId },
      include: {
        user: true,
        manager: true,
        role: true,
      },
    });
  }

  async findAll() {
    return this.prisma.staff.findMany({
      include: {
        user: true,
        manager: true,
        role: true,
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.staff.findUnique({
      where: { id },
      include: {
        user: true,
        manager: true,
        role: true,
      },
    });
  }

  async create(createStaffInput: CreateStaffInput, creatorId: string) {
    const {
      firstname,
      lastname,
      email,
      password,
      managerId,
      roleId,
      isEnabled,
      ...staffData
    } = createStaffInput;

    return this.prisma.$transaction(async (tx) => {
      // First, create the associated User
      const user = await this.userService.createUser({
        email,
        password,
        firstname,
        lastname,
        role: 'staff',
      });

      // Then, create the Staff entry linked to the User
      const staff = await tx.staff.create({
        data: {
          user: {
            connect: { id: user.id },
          },
          ...(creatorId && {
            creator: {
              connect: { id: creatorId },
            },
          }),
          ...(roleId && {
            role: {
              connect: { id: roleId },
            },
          }),
          ...(managerId && {
            manager: {
              connect: { id: managerId },
            },
          }),
          ...staffData,
          isEnabled: isEnabled ?? true,
        },
        include: {
          user: true,
          manager: true,
          role: true,
        },
      });

      // If this staff member has a manager, add them to the manager's team group chat
      if (creatorId) {
        const teamChat = await this.prisma.inbox.findFirst({
          where: {
            creatorId: creatorId,
            isConsultantGroup: true,
          },
        });

        if (teamChat) {
          await this.prisma.inbox.update({
            where: { id: teamChat.id },
            data: {
              members: {
                connect: { id: user.id },
              },
            },
          });
        }
      }

      return staff;
    });
  }

  async update(id: string, updateStaffInput: Partial<UpdateStaffInput>) {
    const {
      firstname,
      lastname,
      email,
      password,
      roleId,
      managerId,
      isEnabled,
    } = updateStaffInput;

    // Get the current staff member to check for manager changes
    const currentStaff = await this.prisma.staff.findUnique({
      where: { id },
      include: { user: true },
    });

    if (!currentStaff) {
      throw new Error('Staff not found');
    }

    // Update user data if provided
    if (firstname || lastname || email || password) {
      await this.userService.updateUser(currentStaff.user.id, {
        firstname,
        lastname,
        email,
        password,
      });
    }

    // Handle manager changes
    if (managerId !== undefined) {
      // If manager is being removed
      if (!managerId && currentStaff.managerId) {
        await this.inboxService.removeStaffFromConsultantGroup(
          currentStaff.userId,
          currentStaff.managerId,
        );
      }
      // If manager is being changed
      else if (managerId && managerId !== currentStaff.managerId) {
        // Remove from old manager's group if exists
        if (currentStaff.managerId) {
          await this.inboxService.removeStaffFromConsultantGroup(
            currentStaff.userId,
            currentStaff.managerId,
          );
        }
        // Add to new manager's group
        const groupChat = await this.prisma.inbox.findFirst({
          where: {
            creatorId: managerId,
            isConsultantGroup: true,
          },
        });

        if (!groupChat) {
          await this.inboxService.createConsultantGroupChat(managerId);
        }

        await this.inboxService.addStaffToConsultantGroup(
          currentStaff.userId,
          managerId,
        );
      }
    }

    // Update staff data
    return this.prisma.staff.update({
      where: { id },
      data: {
        ...(roleId && {
          role: {
            connect: { id: roleId },
          },
        }),
        ...(managerId && {
          manager: {
            connect: { id: managerId },
          },
        }),
        ...(typeof isEnabled === 'boolean' && { isEnabled }),
      },
      include: {
        user: true,
        manager: true,
        role: true,
      },
    });
  }

  async findByUserId(userId: string) {
    return this.prisma.staff.findUnique({
      where: { userId },
      include: {
        user: true,
        manager: true,
        role: true,
      },
    });
  }

  async findByManagerId(managerId: string) {
    return this.prisma.staff.findMany({
      where: { managerId },
      include: {
        user: true,
        manager: true,
        role: true,
      },
    });
  }

  async remove(id: string) {
    const staff = await this.prisma.staff.findUnique({
      where: { id },
      include: { user: true, manager: true },
    });

    if (!staff) {
      throw new Error(`Staff with ID ${id} not found`);
    }

    // If staff has a manager, remove them from the consultant's group chat
    if (staff.managerId) {
      await this.inboxService.removeStaffFromConsultantGroup(
        staff.userId,
        staff.managerId,
      );
    }

    return this.prisma.$transaction(async (tx) => {
      // Delete staff first (due to foreign key constraints)
      await tx.staff.delete({
        where: { id },
      });

      // Delete associated user
      await tx.user.delete({
        where: { id: staff.user.id },
      });

      return staff;
    });
  }
}
