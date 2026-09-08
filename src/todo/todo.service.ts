import { Injectable } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo } from './entities/todo.entity.js';

@Injectable()
export class TodoService {
  constructor(@InjectRepository(Todo) private todorepository:Repository<Todo>){}
  
  create(createTodoDto: CreateTodoDto) {
    return this.todorepository.save(createTodoDto);
  }

  findAll() {
    return this.todorepository.find({order:{
    id: 'DESC',
    }});
  }

  findOne(id: number) {
    return this.todorepository.findOne({where:{
      id:id
    }});
  }

  updatep(updateTodoDto:UpdateTodoDto){
    return this.todorepository.update(updateTodoDto.id,updateTodoDto)
  }

  update(id: number, updateTodoDto: UpdateTodoDto) {
    return this.todorepository.update(id,updateTodoDto);
  }

  remove(id: number) {
    return this.todorepository.delete(id);
  }
}
