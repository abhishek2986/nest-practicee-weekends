import { IsString } from 'class-validator';

export class CreateUserDto {
  @IsString()
  id: string;
  title: string;
}
