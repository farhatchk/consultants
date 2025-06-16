import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { LogsService } from './logs.service';
import { LogAction } from './enums/log-action.enum';
import { GqlExecutionContext } from '@nestjs/graphql';
import { Reflector } from '@nestjs/core';
import { LOG_ACTION_KEY } from './log-action.decorator';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(
    private readonly logsService: LogsService,
    private readonly reflector: Reflector,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const ctx = GqlExecutionContext.create(context);
    const { req } = ctx.getContext();
    const user = req.user;
    const args = ctx.getArgs();

    const action = this.reflector.get<LogAction>(
      LOG_ACTION_KEY,
      context.getHandler(),
    );

    if (!action) {
      return next.handle();
    }

    return next.handle().pipe(
      tap(async (response) => {
        try {
          const message = this.generateLogMessage(action, args, response);
          const targetIds = this.getTargetIds(action, args, response);
          await this.logsService.createLog(
            action,
            message,
            user.id,
            targetIds,
            {
              args,
              response,
            },
          );
        } catch (error) {
          console.error('Error creating log:', error);
        }
      }),
    );
  }

  private generateLogMessage(
    action: LogAction,
    args: any,
    response: any,
  ): string {
    switch (action) {
      case LogAction.CREATE_TASK:
        return `Created task: ${args.input.title}`;
      case LogAction.UPDATE_TASK:
        return `Updated task: ${args.id}`;
      case LogAction.DELETE_TASK:
        return `Deleted task: ${args.id}`;
      case LogAction.COMPLETE_TASK:
        return `Completed task: ${args.id}`;
      case LogAction.UNCOMPLETE_TASK:
        return `Uncompleted task: ${args.id}`;
      default:
        return `${action}`;
    }
  }

  private getTargetIds(
    action: LogAction,
    args: any,
    response: any,
  ): string[] | undefined {
    switch (action) {
      case LogAction.CREATE_TASK:
        return [args.input.assignedUserId, args.input.clientId].filter(Boolean);
      case LogAction.UPDATE_TASK:
      case LogAction.DELETE_TASK:
      case LogAction.COMPLETE_TASK:
      case LogAction.UNCOMPLETE_TASK:
        return [response?.assignedUsers?.[0]?.id, response?.clientId].filter(
          Boolean,
        );
      default:
        return undefined;
    }
  }
}
