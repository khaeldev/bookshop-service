import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Book } from './book.model'; // Importamos el modelo de libro

// @ObjectType() le dice a NestJS que esta clase es un tipo de GraphQL.
@ObjectType()
export class Author {
  @Field(() => Int) // @Field() define los campos del tipo. Especificamos el tipo de dato GraphQL.
  id: number;

  @Field()
  name: string;

  // Un autor puede tener muchos libros. Este campo se resolverá por separado.
  @Field(() => [Book], { nullable: 'items' })
  books: Book[];
}
