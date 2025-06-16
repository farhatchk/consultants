import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { UserType } from '../user/user.type';
import { Demand } from '../demand/demand.type';
import { Task } from '../task/task.type';

export enum MissionType {
  PONCTUELLE = 'ponctuelle',
  PERMANENTE = 'permanente',
  OTHER = 'other',
}

registerEnumType(MissionType, { name: 'MissionType' });

@ObjectType()
export class Mission {
  @Field(() => ID)
  id: string;

  @Field()
  title: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => MissionType)
  type: MissionType;

  @Field()
  status: string;

  @Field({ nullable: true })
  cost?: number;

  @Field(() => [String])
  files: string[];

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field()
  progress: number;

  @Field(() => UserType)
  user: UserType;

  @Field(() => Demand)
  demand: Demand;

  @Field(() => UserType)
  client: UserType;

  @Field(() => [Task])
  tasks: Task[];
}
