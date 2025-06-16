import { InputType, Field } from '@nestjs/graphql';
import { FileUpload, GraphQLUpload } from 'graphql-upload';
import { MissionType } from '../mission.type';

@InputType()
export class CreateMissionInput {
  @Field()
  title: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => MissionType)
  type: MissionType;

  @Field({ nullable: true })
  status?: string;

  @Field({ nullable: true })
  cost?: number;

  @Field(() => [GraphQLUpload], { nullable: true })
  files?: FileUpload[];

  @Field({ nullable: true })
  progress?: number;

  @Field()
  demandId: string;

  @Field()
  clientId: string;
}
