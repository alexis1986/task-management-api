import { IsString, IsNotEmpty, IsBoolean, IsOptional, MaxLength } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty({ message: 'Title is required' })
  @MaxLength(255, { message: 'Title must be less than 255 characters' })
  title: string;

  @IsOptional()
  @IsBoolean()
  isDone?: boolean = false;
}

export class UpdateTaskDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty({ message: 'Title cannot be empty' })
  @MaxLength(255, { message: 'Title must be less than 255 characters' })
  title?: string;

  @IsOptional()
  @IsBoolean()
  isDone?: boolean;
}
