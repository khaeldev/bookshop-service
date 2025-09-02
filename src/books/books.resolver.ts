import {
  Resolver,
  Query,
  Mutation,
  Args,
  Int,
  // Parent,
  // ResolveField,
} from '@nestjs/graphql';
import { Book } from './models/book.model';
import { Author } from './models/author.model';
import { BooksService } from './books.service';

// @Resolver(of => Book) indica que este resolver se encarga de las operaciones para el tipo Book.
@Resolver(() => Book)
export class BooksResolver {
  constructor(private booksService: BooksService) {}

  // --- QUERIES ---

  @Query(() => Book, { name: 'book', nullable: true })
  // @Args() para recibir los argumentos de la consulta.
  async getBook(@Args('id', { type: () => Int }) id: number): Promise<Book> {
    return await this.booksService.findBookById(id);
  }

  @Query(() => [Book], { name: 'books' })
  async getBooks(): Promise<Book[]> {
    return this.booksService.findAllBooks();
  }

  @Query(() => [Author], { name: 'authors' })
  async getAuthors(): Promise<Author[]> {
    return await this.booksService.findAllAuthors();
  }

  // --- MUTATIONS ---

  @Mutation(() => Book)
  async createBook(
    @Args('title', { type: () => String }) title: string,
    @Args('authorId', { type: () => Int }) authorId: number,
  ): Promise<Book> {
    return await this.booksService.createBook(title, authorId);
  }

  // --- RESOLVER DE CAMPOS (Field Resolver) ---
  // A pesar de que nuestro servicio ya anida el autor, este es un ejemplo
  // de cómo GraphQL puede resolver campos complejos de forma eficiente.
  // Si `author` no estuviera cargado, esta función se llamaría para obtenerlo.
  // @ResolveField('author', () => Author)
  // async getAuthor(@Parent() book: Book): Promise<Author> {
  //   // En un caso real, aquí harías una llamada a la base de datos, por ejemplo:
  //   // return this.authorsService.findById(book.authorId);
  //   return book.author; // Como ya lo tenemos, lo devolvemos directamente.
  // }
}
