import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PubSubService } from './pubsub.service';
import { Reflector } from '@nestjs/core';
import { PUBSUB_EVENT_KEY } from './pubsub.decorator';
import { PubSubEvent, PubSubEventMap, PubSubPayload } from './pubsub.types';

@Injectable()
export class PubSubInterceptor implements NestInterceptor {
  constructor(
    private readonly pubSubService: PubSubService,
    private readonly reflector: Reflector,
  ) {}

  private formatPayload<T extends PubSubEvent>(
    event: T,
    result: any,
  ): PubSubEventMap[T] {
    switch (event) {
      case 'messageAdded':
        return {
          messageAdded: {
            id: result.id,
            content: result.content,
            createdAt: result.createdAt,
            senderId: result.senderId,
            sender: result.sender,
            files: result.files,
            inboxId: result.inboxId,
            receivers: result.inbox.members.map((m) => m.id),
          },
        } as PubSubEventMap[T];
      case 'inboxUpdated':
        // Handle both cases: direct inbox result or inbox inside message
        const inbox = result.inbox || result;
        return {
          inboxUpdated: {
            ...inbox,
            receivers: inbox.members.map((m) => m.id),
          },
        } as PubSubEventMap[T];
      case 'messageRemoved':
        return {
          messageRemoved: result,
        } as PubSubEventMap[T];
      default:
        throw new Error(`Unhandled event type: ${event}`);
    }
  }

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      tap(async (result) => {
        const metadata = this.reflector.get<{ events: PubSubEvent[] }>(
          PUBSUB_EVENT_KEY,
          context.getHandler(),
        );

        if (metadata?.events) {
          for (const event of metadata.events) {
            const payload = this.formatPayload(event, result);
            await this.pubSubService.publish(event, payload);
          }
        }
      }),
    );
  }
}
