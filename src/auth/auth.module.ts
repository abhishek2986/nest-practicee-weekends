
import { Module } from '@nestjs/common';
import { UserService } from '../user/user.service.js';
import { PassportLocalStrategy } from './passport.local.stretegy.js';
import { UserModule } from '../user/user.module.js';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './authService.js';
import { JwtStrategy } from './passport.jwt.strrtrgy.js';
@Module({
  imports: [
    UserModule,
    PassportModule,
    JwtModule.register({ secret: 'key', signOptions: { expiresIn: '1h' } }),
  ],
  controllers: [],
  providers: [PassportLocalStrategy, AuthService, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}
