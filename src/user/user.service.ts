import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  private users = [
    {
      username: 'abhishek',
      password: '1234',
      role:"androiddeveloper"
    },
    {
      username: 'rahul',
      password: '1234',
      role:"webdeveloper"
    },
    {
      username: 'rohit',
      password: '1234',
      role:"webdeveloper"
    },
  ];
  finduser(username: string, password: string) {
    const user = this.users.find((user) => user.username === username);
    return user;
  }
}
