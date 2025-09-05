import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './tasks.entity';
import { CreateTaskDto, UpdateTaskDto } from './dto/task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
  ) {}

  /**
   * Create a new task
   */
  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    try {
      const task = this.tasksRepository.create(createTaskDto);
      return await this.tasksRepository.save(task);
    } catch (error) {
      throw new BadRequestException('Failed to create task');
    }
  }

  /**
   * Find all tasks with optional filtering
   */
  async findAll(isDone?: boolean): Promise<Task[]> {
    const whereCondition = isDone !== undefined ? { isDone } : {};
    return await this.tasksRepository.find({
      where: whereCondition,
      order: { createdAt: 'DESC' },
    });
  }

  /**
   * Find a specific task by ID
   */
  async findOne(id: number): Promise<Task> {
    const task = await this.tasksRepository.findOne({ where: { id } });
    
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    
    return task;
  }

  /**
   * Update a task
   */
  async update(id: number, updateTaskDto: UpdateTaskDto): Promise<Task> {
    const task = await this.findOne(id); // This will throw NotFoundException if not found
    
    try {
      // Update the task properties
      Object.assign(task, updateTaskDto);
      return await this.tasksRepository.save(task);
    } catch (error) {
      throw new BadRequestException('Failed to update task');
    }
  }

  /**
   * Delete a task
   */
  async remove(id: number): Promise<void> {
    const task = await this.findOne(id); // This will throw NotFoundException if not found
    
    try {
      await this.tasksRepository.remove(task);
    } catch (error) {
      throw new BadRequestException('Failed to delete task');
    }
  }

  /**
   * Get task statistics
   */
  async getStats(): Promise<{ total: number; completed: number; pending: number }> {
    const total = await this.tasksRepository.count();
    const completed = await this.tasksRepository.count({ where: { isDone: true } });
    const pending = total - completed;

    return {
      total,
      completed,
      pending,
    };
  }

  /**
   * Mark a task as completed
   */
  async markAsCompleted(id: number): Promise<Task> {
    return await this.update(id, { isDone: true });
  }

  /**
   * Mark a task as pending
   */
  async markAsPending(id: number): Promise<Task> {
    return await this.update(id, { isDone: false });
  }
}
