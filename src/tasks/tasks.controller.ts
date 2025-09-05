import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  ParseBoolPipe,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto, UpdateTaskDto } from './dto/task.dto';
import { Task } from './tasks.entity';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  /**
   * Create a new task
   * POST /api/tasks
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createTaskDto: CreateTaskDto): Promise<Task> {
    return await this.tasksService.create(createTaskDto);
  }

  /**
   * Get all tasks with optional filtering
   * GET /api/tasks?isDone=true|false
   */
  @Get()
  async findAll(@Query('isDone', new ParseBoolPipe({ optional: true })) isDone?: boolean): Promise<Task[]> {
    return await this.tasksService.findAll(isDone);
  }

  /**
   * Get task statistics
   * GET /api/tasks/stats
   */
  @Get('stats')
  async getStats(): Promise<{ total: number; completed: number; pending: number }> {
    return await this.tasksService.getStats();
  }

  /**
   * Get a specific task by ID
   * GET /api/tasks/:id
   */
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Task> {
    return await this.tasksService.findOne(id);
  }

  /**
   * Update a task
   * PATCH /api/tasks/:id
   */
  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: UpdateTaskDto,
  ): Promise<Task> {
    return await this.tasksService.update(id, updateTaskDto);
  }

  /**
   * Mark a task as completed
   * PATCH /api/tasks/:id/complete
   */
  @Patch(':id/complete')
  async markAsCompleted(@Param('id', ParseIntPipe) id: number): Promise<Task> {
    return await this.tasksService.markAsCompleted(id);
  }

  /**
   * Mark a task as pending
   * PATCH /api/tasks/:id/pending
   */
  @Patch(':id/pending')
  async markAsPending(@Param('id', ParseIntPipe) id: number): Promise<Task> {
    return await this.tasksService.markAsPending(id);
  }

  /**
   * Delete a task
   * DELETE /api/tasks/:id
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return await this.tasksService.remove(id);
  }
}
