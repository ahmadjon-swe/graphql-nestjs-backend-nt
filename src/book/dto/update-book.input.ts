import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateBookInput{
  @Field(() => String)
  title?: string;

  @Field(() => String)
  author?: string;
}
