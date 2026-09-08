import { HttpException, HttpStatus } from '@nestjs/common';

export class Exceptionclass extends HttpException {
  constructor() {
    super('HELLP ERROR', HttpStatus.BAD_REQUEST);
  }
}
