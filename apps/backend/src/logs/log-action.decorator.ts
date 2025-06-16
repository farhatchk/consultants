import { applyDecorators, SetMetadata, UseInterceptors } from '@nestjs/common';
import { LogAction } from './enums/log-action.enum';
import { LoggingInterceptor } from './logging.interceptor';

export const LOG_ACTION_KEY = 'logAction';

export function LogActionDecorator(action: LogAction) {
  return applyDecorators(
    SetMetadata(LOG_ACTION_KEY, action),
    UseInterceptors(LoggingInterceptor),
  );
}
