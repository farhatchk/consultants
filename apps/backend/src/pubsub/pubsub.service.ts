import { Injectable } from '@nestjs/common';
import { PubSub } from 'graphql-subscriptions';

@Injectable()
export class PubSubService {
  private pubSub: PubSub;

  constructor() {
    this.pubSub = new PubSub();
  }

  publish<T>(eventName: string, payload: T): void {
    this.pubSub.publish(eventName, payload);
  }

  async asyncIterator<T>(eventName: string) {
    return this.pubSub.asyncIterableIterator<T>(eventName);
  }
}
