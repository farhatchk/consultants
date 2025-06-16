import { Injectable, NotFoundException, UploadedFiles } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskInput } from './dto/create-task.input';
import { FilterTasksInput } from './dto/filter-tasks.input';
import { FileService } from 'src/file/file.service';

type SafeSubtask = {
  title: string;
  description?: string;
  completed?: boolean;
  isValidated?: boolean;
  assignedUserId?: string;
  order?: number;
};

@Injectable()
export class TaskService {
  constructor(
    private prisma: PrismaService,
    private fileService: FileService,
  ) {}

  private readonly taskInclude = {
    mission: true,
    creator: true,
    client: true,
    assignedUsers: true,
    validator: true,
    subtasks: {
      include: {
        assignedUser: true,
        validationRequest: {
          include: {
            requester: true,
            supervisor: true,
          },
        },
      },
    },
    validationRequest: {
      include: {
        requester: true,
        supervisor: true,
      },
    },
  };

  async create(createTaskInput: CreateTaskInput, creatorId: string) {
    const {
      subtasks,
      assignedUserIds,
      missionId,
      clientId,
      validatorId,
      files,
      ...taskData
    } = createTaskInput;

    let taskFiles: string[] = [];
    if (files) {
      const fileUploadPromises = await this.fileService.uploadFiles(files);
      taskFiles = await Promise.all(fileUploadPromises);
    }

    const data = {
      ...taskData,
      creator: { connect: { id: creatorId } },
      client: clientId ? { connect: { id: clientId } } : undefined,
      validator: validatorId ? { connect: { id: validatorId } } : undefined,
      assignedUsers: assignedUserIds?.length
        ? { connect: assignedUserIds.map((id) => ({ id })) }
        : undefined,
      subtasks: {
        create:
          subtasks?.map((subtask) => ({
            title: subtask.title,
            description: subtask.description,
            completed: subtask.completed,
            assignedUser: subtask.assignedUserId
              ? { connect: { id: subtask.assignedUserId } }
              : undefined,
            isValidated: subtask.isValidated || false,
            order: subtask.order,
          })) || [],
      },
      mission: missionId ? { connect: { id: missionId } } : undefined,
      files: taskFiles,
    };

    return this.prisma.task.create({
      data,
      include: this.taskInclude,
    });
  }

  async findAll() {
    return this.prisma.task.findMany({
      include: this.taskInclude,
      orderBy: { status: 'asc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.task.findUnique({
      where: { id },
      include: this.taskInclude,
    });
  }

  async findByCreatorId(creatorId: string) {
    return this.prisma.task.findMany({
      where: { creatorId },
      include: this.taskInclude,
    });
  }

  async findByAssignedUserId(userId: string) {
    return this.prisma.task.findMany({
      where: {
        assignedUsers: {
          some: { id: userId },
        },
      },
      include: this.taskInclude,
    });
  }

  async findByClientId(clientId: string) {
    return this.prisma.task.findMany({
      where: { clientId },
      include: this.taskInclude,
    });
  }

  async findByMissionId(missionId: string) {
    return this.prisma.task.findMany({
      where: { missionId },
      include: this.taskInclude,
    });
  }

  async update(id: string, updateTaskInput: CreateTaskInput) {
    const {
      subtasks,
      assignedUserIds,
      validatorId,
      missionId,
      clientId,
      files,
      ...taskData
    } = updateTaskInput;

    let taskFiles: string[] = [];
    if (files) {
      const fileUploadPromises = await this.fileService.uploadFiles(files);
      taskFiles = await Promise.all(fileUploadPromises);
    }

    const existingTask = await this.prisma.task.findUnique({
      where: { id },
      include: { subtasks: true },
    });

    if (!existingTask) throw new NotFoundException('Task not found');

    const existingSubtasksMap = new Map(
      existingTask.subtasks.map((subtask) => [subtask.order, subtask]),
    );

    const subtaskUpdates = (subtasks || []).map(
      (subtask: SafeSubtask, index) => {
        const existingSubtask: any = existingSubtasksMap.get(subtask.order);
        const subtaskData = {
          title: subtask.title,
          description: subtask.description,
          completed: subtask.completed,
          isValidated: subtask.isValidated,
          order: existingSubtask?.order ?? index,
          assignedUser: subtask.assignedUserId
            ? { connect: { id: subtask.assignedUserId } }
            : undefined,
        };

        return existingSubtask
          ? this.prisma.subtask.update({
              where: { id: existingSubtask.id },
              data: subtaskData,
            })
          : this.prisma.subtask.create({
              data: {
                ...subtaskData,
                task: { connect: { id } },
              },
            });
      },
    );

    const updatedTask = await this.prisma.task.update({
      where: { id },
      data: {
        ...taskData,
        files: taskFiles ? { set: taskFiles } : undefined,
        assignedUsers: {
          set: assignedUserIds?.map((id) => ({ id })) ?? [],
        },
        mission: missionId ? { connect: { id: missionId } } : undefined,
        client: clientId ? { connect: { id: clientId } } : undefined,
      },
      include: this.taskInclude,
    });

    await Promise.all(subtaskUpdates);

    return updatedTask;
  }

  async remove(id: string) {
    return this.prisma.task.delete({
      where: { id },
      include: this.taskInclude,
    });
  }

  async filterTasks(filter: FilterTasksInput, userId: string) {
    const where: any = {
      OR: [
        { creatorId: userId },
        { assignedUsers: { some: { id: userId } } },
        { validatorId: userId },
      ],
    };

    if (filter?.search) {
      where.AND = [
        {
          OR: [
            { title: { contains: filter.search, mode: 'insensitive' } },
            { description: { contains: filter.search, mode: 'insensitive' } },
          ],
        },
      ];
    }

    if (filter?.clientId) where.clientId = filter.clientId;
    if (filter?.priority) where.importance = filter.priority;
    if (filter?.status) where.status = filter.status;
    if (filter?.requiresValidation)
      where.requiresValidation = filter.requiresValidation;
    if (filter?.isValidated !== undefined)
      where.isValidated = filter.isValidated;

    if (filter?.staffId) {
      const staff = await this.prisma.staff.findUnique({
        where: { id: filter.staffId },
        select: { userId: true },
      });
      if (staff?.userId) where.assignedUsers = { some: { id: staff.userId } };
    }

    return this.prisma.task.findMany({
      where,
      include: this.taskInclude,
      orderBy: { status: 'asc' },
    });
  }

  async createCalendarEvent(taskId: string, eventId: string) {
    return this.prisma.task.update({
      where: { id: taskId },
      data: {
        isCalendarEvent: true,
        calendarEventId: eventId,
      },
      include: this.taskInclude,
    });
  }
}
