import { Injectable } from '@nestjs/common';
import { FileUpload } from 'graphql-upload';
import { FileService } from 'src/file/file.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class SubtaskService {
  constructor(
    private readonly prisma: PrismaService,
    private fileService: FileService,
  ) {}

  async addFileToSubtask(subtaskId: string, files: FileUpload[]) {
    if (files && files.length > 0) {
      const uploadedPicture = await this.fileService.uploadFiles(files);
      console.log('uploadedPicture', subtaskId, uploadedPicture);
      return this.prisma.subtask.update({
        where: { id: subtaskId },
        data: {
          files: {
            push: uploadedPicture,
          },
        },
      });
    }
  }
  async removeFileFromSubtask(subtaskId: string, fileUrl: string) {
    const subtask = await this.prisma.subtask.findUnique({
      where: { id: subtaskId },
      select: {
        files: true,
      },
    });
    if (subtask) {
      const updatedFiles = subtask.files.filter((file) => file !== fileUrl);
      await this.fileService.removeFile(fileUrl);
      return await this.prisma.subtask.update({
        where: { id: subtaskId },
        data: {
          files: updatedFiles,
        },
      });
    }
  }
}
