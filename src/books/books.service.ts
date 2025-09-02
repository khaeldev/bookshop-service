import { Injectable } from '@nestjs/common';
import { Book } from './models/book.model';
import { Author } from './models/author.model';

@Injectable()
export class BooksService {
  // --- Simulación de Base de Datos ---
  private authors: Author[] = [
    { id: 1, name: 'J.K. Rowling', books: [] },
    { id: 2, name: 'George R.R. Martin', books: [] },
  ];

  private books: Book[] = [
    {
      id: 1,
      title: "Harry Potter and the Sorcerer's Stone",
      author: this.authors[0],
    },
    { id: 2, title: 'A Game of Thrones', author: this.authors[1] },
  ];

  constructor() {
    // Asignamos los libros a sus autores para completar la relación
    this.authors[0].books.push(this.books[0]);
    this.authors[1].books.push(this.books[1]);
  }

  // --- Métodos del Servicio ---

  async findAllBooks(): Promise<Book[]> {
    return Promise.resolve(this.books);
  }

  async findBookById(id: number): Promise<Book> {
    const books = await Promise.resolve(this.books);
    const book = books.find((book) => book.id === id);

    if (!book) {
      throw new Error(`Book with ID ${id} not found`);
    }
    return book;
  }

  async findAllAuthors(): Promise<Author[]> {
    return Promise.resolve(this.authors);
  }

  async createBook(title: string, authorId: number): Promise<Book> {
    const authors = await Promise.resolve(this.authors);
    const author = authors.find((a) => a.id === authorId);
    if (!author) {
      throw new Error(`Author with ID ${authorId} not found`);
    }

    const newBook: Book = {
      id: this.books.length + 1, // ID simple autoincremental
      title,
      author,
    };

    this.books.push(newBook);
    author.books.push(newBook); // Mantenemos la consistencia
    return newBook;
  }
}
