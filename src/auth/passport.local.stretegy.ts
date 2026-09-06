import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service.js';
import { Usert } from './user.entity.js';

@Injectable()
export class PassportLocalStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly userService: UserService) {
    super();
  }
  validate(username: string, password: string): Usert {
    const user = this.userService.finduser(username, password);
    if (!user) {
      throw new UnauthorizedException();
    }
    if (user.password === password) {
      return user;
    } else {
      throw new UnauthorizedException();
    }
  }
}
