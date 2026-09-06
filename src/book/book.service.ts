import { Injectable } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
import { book } from './book.interface.js';

@Injectable()
export class BookService {
  private books: book[] = [
    {
      id: 1,
      title: 'Book 1',
    },
    {
      id: 2,
      title: 'Book 2',
    },
    {
      id: 3,
      title: 'Book 3',
    },
  ];
  create(createBookDto: CreateBookDto) {
    return 'This action adds a new book';
  }

  findAll() {
    return this.books;
  }

  findOne(id: number) {
    return this.books.find((book) => book.id === id);
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    let bookIndex = this.books.findIndex((book) => book.id === id);
    this.books[bookIndex] = { ...this.books[bookIndex], ...updateBookDto };
    return `This action updates a #${id} book`;
  }

  remove(id: number) {
    this.books = this.books.filter((book) => book.id !== id);
    return `This action removes a #${id} book`;
  }
}
