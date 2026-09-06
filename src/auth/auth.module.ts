import { Module } from '@nestjs/common';
import { UserService } from '../user/user.service.js';
import { PassportLocalStrategy } from './passport.local.stretegy.js';
import { UserModule } from '../user/user.module.js';

@Module({
  imports: [UserModule],
  controllers: [],
  providers: [PassportLocalStrategy],
})
export class AuthModule {}
