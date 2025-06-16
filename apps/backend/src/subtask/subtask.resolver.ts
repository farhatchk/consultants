import { Args, Resolver, Mutation } from '@nestjs/graphql';
import { Subtask } from '../task/subtask.type';
import { UseGuards } from '@nestjs/common';
import { JwtGraphQLAuthGuard } from 'src/auth/jwt-auth.guard';
import { LastConnectionGuard } from 'src/guards/last-connection.guard';
import { SubtaskService } from './subtask.service';
import { LogActionDecorator } from 'src/logs/log-action.decorator';
import { LogAction } from 'src/logs/enums/log-action.enum';
import { FileUpload, GraphQLUpload } from 'graphql-upload';

@Resolver(Subtask)
@UseGuards(JwtGraphQLAuthGuard, LastConnectionGuard)
export class SubtaskResolver {
  constructor(private readonly subtaskService: SubtaskService) {}
  @LogActionDecorator(LogAction.UPLOAD_SUBTASK_FILES)
  @Mutation(() => Subtask)
  async uploadSubtaskFiles(
    @Args('subtaskId') subtaskId: string,
    @Args({ name: 'files', type: () => [GraphQLUpload] }) files: FileUpload[],
  ) {
    return this.subtaskService.addFileToSubtask(subtaskId, files);
  }
  @LogActionDecorator(LogAction.REMOVE_SUBTASK_FILES)
  @Mutation(() => Subtask)
  async removeSubtaskFiles(
    @Args('subtaskId') subtaskId: string,
    @Args('fileUrl') fileUrl: string,
  ) {
    return this.subtaskService.removeFileFromSubtask(subtaskId, fileUrl);
  }
}
