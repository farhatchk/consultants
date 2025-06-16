import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRoleInput, UpdateRoleInput } from './dto/create-role.input';

@Injectable()
export class RoleService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateRoleInput, createdById: string) {
    return this.prisma.role.create({
      data: {
        ...data,
        createdById,
      },
    });
  }

  async findAll() {
    return this.prisma.role.findMany({
      include: {
        createdBy: true,
        staff: true,
      },
    });
  }

  async findOne(id: string) {
    const role = await this.prisma.role.findUnique({
      where: { id },
      include: {
        createdBy: true,
        staff: true,
      },
    });

    if (!role) {
      throw new NotFoundException(`Role with ID ${id} not found`);
    }

    return role;
  }

  async update(id: string, data: UpdateRoleInput) {
    return this.prisma.role.update({
      where: { id },
      data,
      include: {
        createdBy: true,
        staff: true,
      },
    });
  }

  async remove(id: string) {
    return this.prisma.role.delete({
      where: { id },
    });
  }
}
