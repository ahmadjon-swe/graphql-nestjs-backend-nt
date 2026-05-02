import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class DeleteBookOutput {
  @Field(() => Int)
  deleteCount!: number;
}