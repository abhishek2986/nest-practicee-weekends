import { Module } from '@nestjs/common';
import { UserService } from './user.service.js';
import { Userentity } from './user.entityy.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Userentity])],
  controllers: [],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
