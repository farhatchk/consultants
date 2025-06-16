import { applyDecorators, SetMetadata, UseInterceptors } from '@nestjs/common';
import { PubSubInterceptor } from './pubsub.interceptor';
import { PubSubEvent } from './pubsub.types';

export const PUBSUB_EVENT_KEY = 'pubsubEvent';

export function PubSubEvent(...events: PubSubEvent[]) {
  return applyDecorators(
    SetMetadata(PUBSUB_EVENT_KEY, { events }),
    UseInterceptors(PubSubInterceptor),
  );
}
