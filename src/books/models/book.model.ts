import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Author } from './author.model';

@ObjectType()
export class Book {
  @Field(() => Int)
  id: number;

  @Field()
  title: string;

  // Cada libro tiene un autor. La relación es clave en GraphQL.
  @Field(() => Author)
  author: Author;
}
