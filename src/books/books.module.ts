// src/books/books.module.ts
import { Module } from '@nestjs/common';
import { BooksResolver } from './books.resolver';
import { BooksService } from './books.service';

@Module({
  // Registramos el servicio y el resolver para que NestJS los pueda inyectar donde se necesiten.
  providers: [BooksService, BooksResolver],
})
export class BooksModule {}
