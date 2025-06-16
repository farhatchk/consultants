import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateValidationRequestInput } from './dto/create-validation-request.input';
import { UpdateValidationRequestInput } from './dto/update-validation-request.input';

@Injectable()
export class ValidationRequestService {
  constructor(private prisma: PrismaService) {}

  private readonly validationRequestInclude = {
    requester: true,
    supervisor: true,
    task: true,
    subTask: true,
  };

  async create(
    createValidationRequestInput: CreateValidationRequestInput,
    requesterId: string,
  ) {
    const { taskId, subTaskId, supervisorId, ...data } =
      createValidationRequestInput;

    if (taskId) {
      const task = await this.prisma.task.findUnique({ where: { id: taskId } });
      if (!task) throw new NotFoundException('Task not found');
    }

    if (subTaskId) {
      const subtask = await this.prisma.subtask.findUnique({
        where: { id: subTaskId },
      });
      if (!subtask) throw new NotFoundException('Subtask not found');
    }

    const requester = await this.prisma.staff.findUnique({
      where: { userId: requesterId },
    });

    if (!requester) throw new NotFoundException('Requester not found');

    const finalSupervisorId =
      supervisorId || requester.managerId || requester.createdById;

    if (!finalSupervisorId) {
      throw new BadRequestException(
        'No valid supervisor found for the requester.',
      );
    }

    return this.prisma.validationRequest.create({
      data: {
        ...data,
        requester: { connect: { id: requesterId } },
        supervisor: { connect: { id: finalSupervisorId } },
        task: taskId ? { connect: { id: taskId } } : undefined,
        subTask: subTaskId ? { connect: { id: subTaskId } } : undefined,
      },
      include: this.validationRequestInclude,
    });
  }

  async findAll() {
    return this.prisma.validationRequest.findMany({
      include: this.validationRequestInclude,
    });
  }

  async findOne(id: string) {
    return this.prisma.validationRequest.findUnique({
      where: { id },
      include: this.validationRequestInclude,
    });
  }

  async findByRequesterId(requesterId: string) {
    return this.prisma.validationRequest.findMany({
      where: { requesterId },
      include: this.validationRequestInclude,
    });
  }

  async findBySupervisorId(supervisorId: string) {
    return this.prisma.validationRequest.findMany({
      where: { supervisorId },
      include: this.validationRequestInclude,
    });
  }

  async update(
    id: string,
    updateValidationRequestInput: UpdateValidationRequestInput,
  ) {
    const { status, reason, validationDate } = updateValidationRequestInput;

    const validationRequest = await this.prisma.validationRequest.findUnique({
      where: { id },
      include: { task: true, subTask: true },
    });

    if (!validationRequest)
      throw new NotFoundException('Validation request not found');

    // Update the validation request
    const updatedRequest = await this.prisma.validationRequest.update({
      where: { id },
      data: {
        status,
        reason,
        validationDate,
      },
      include: this.validationRequestInclude,
    });

    if (status === 'approved') {
      if (validationRequest.taskId) {
        await this.prisma.task.update({
          where: { id: validationRequest.taskId },
          data: {
            isValidated: true,
            validationDate: validationDate || new Date(),
          },
        });
      } else if (validationRequest.subTaskId) {
        await this.prisma.subtask.update({
          where: { id: validationRequest.subTaskId },
          data: {
            isValidated: true,
            completed: true,
            validationDate: validationDate || new Date(),
          },
        });
      }
    }

    if (status === 'rejected') {
      if (validationRequest.taskId) {
        await this.prisma.task.update({
          where: { id: validationRequest.taskId },
          data: {
            isValidated: false,
            validationDate: validationDate || new Date(),
          },
        });
      } else if (validationRequest.subTaskId) {
        await this.prisma.subtask.update({
          where: { id: validationRequest.subTaskId },
          data: {
            isValidated: false,
            completed: false,
            validationDate: null,
          },
        });
      }
    }

    return updatedRequest;
  }

  async remove(id: string) {
    return this.prisma.validationRequest.delete({
      where: { id },
      include: this.validationRequestInclude,
    });
  }
}
