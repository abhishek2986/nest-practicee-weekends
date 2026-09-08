import { Module } from '@nestjs/common';
import { UserService } from '../user/user.service.js';
import { PassportLocalStrategy } from './passport.local.stretegy.js';
import { UserModule } from '../user/user.module.js';
import { AuthController } from './auth.controller.js';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './passport.jwt.strrtrgy.js';

@Module({
  imports: [ PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secretOrPrivateKey: 'secretKey',
      signOptions: {
        expiresIn: 3600,
      },
    }),UserModule],
  controllers: [AuthController],
  providers: [PassportLocalStrategy],
})
export class AuthModule {}
