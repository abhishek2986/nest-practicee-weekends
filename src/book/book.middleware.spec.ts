import { BookMiddleware } from './book.middleware.js';

describe('BookMiddleware', () => {
  it('should be defined', () => {
    expect(new BookMiddleware()).toBeDefined();
  });
});
