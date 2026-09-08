import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UsePipes,
  ValidationPipe,
  BadRequestException,
  UseFilters,
  UseGuards,
  ParseIntPipe,
  UseInterceptors,
} from '@nestjs/common';
import { BookService } from './book.service.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
import { CustomPipe } from '../custom/custom.pipe.js';
import { Exceptionclass } from '../customexception/exception.js';
import { ExcepptionFilter } from '../g/excetionfilter.js';
import { BookGuard } from './book.guard.js';
import { BookInterceptor } from './book.interceptor.js';
import { AuthGuard } from '@nestjs/passport';

@Controller('book')
export class BookController {
  constructor(private readonly bookService: BookService) {}

  @Post()
  @UseInterceptors(new BookInterceptor())
  @UsePipes(new ValidationPipe({ whitelist: true }))
  create(@Body(new CustomPipe()) createBookDto: CreateBookDto) {
    return this.bookService.create(createBookDto);
  }

  @Get()
  @UseGuards(AuthGuard('local'))
  @UseFilters(new ExcepptionFilter())
  findAll() {
    // throw new BadRequestException('cd'); //change the message inside built in exception 
    // throw new Exceptionclass();
    return this.bookService.findAll();
  }

  @Get(':id')
  @UseGuards(new BookGuard())
  findOne(@Param('id', ParseIntPipe) id: string) {
    console.log(typeof id);
    return this.bookService.findOne(+id);
  }
  @UsePipes(new ValidationPipe({ whitelist: true }))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBookDto: UpdateBookDto) {
    return this.bookService.update(+id, updateBookDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.bookService.remove(+id);
  }
}
