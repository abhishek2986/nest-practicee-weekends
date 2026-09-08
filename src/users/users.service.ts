import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import bcrypt from 'bcrypt';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity.js';
import { Repository } from 'typeorm';
import { JwtPayload } from '../auth/jwt-payload.interface.js';
const saltOrRounds = 10;
@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private userrepository:Repository<User>){}
 async create(createUserDto: CreateUserDto) {
    const hashpassowrd=await bcrypt.hash(createUserDto.password,saltOrRounds)
    return this.userrepository.save({...createUserDto,password:hashpassowrd});
  }

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }

  validateUser(payload: JwtPayload){

  }
}
