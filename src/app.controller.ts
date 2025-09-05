import { Controller, Get, Render, Param, Res } from '@nestjs/common';
import { TasksService } from './tasks/tasks.service';
import { Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly tasksService: TasksService) {}

  /**
   * Render the main dashboard page
   */
  @Get()
  @Render('index')
  async getIndex() {
    const stats = await this.tasksService.getStats();
    const tasks = await this.tasksService.findAll();
    
    return {
      title: 'Task Management Dashboard',
      stats,
      tasks,
      hasStats: true,
      hasTasks: tasks.length > 0
    };
  }

  /**
   * Render tasks page with filtering
   */
  @Get('tasks')
  @Render('tasks')
  async getTasks() {
    const tasks = await this.tasksService.findAll();
    const stats = await this.tasksService.getStats();
    
    return {
      title: 'All Tasks',
      tasks,
      stats,
      showAll: true,
      hasTasks: tasks.length > 0
    };
  }

  /**
   * Render completed tasks
   */
  @Get('tasks/completed')
  @Render('tasks')
  async getCompletedTasks() {
    const tasks = await this.tasksService.findAll(true);
    const stats = await this.tasksService.getStats();
    
    return {
      title: 'Completed Tasks',
      tasks,
      stats,
      showCompleted: true,
      hasTasks: tasks.length > 0
    };
  }

  /**
   * Render pending tasks
   */
  @Get('tasks/pending')
  @Render('tasks')
  async getPendingTasks() {
    const tasks = await this.tasksService.findAll(false);
    const stats = await this.tasksService.getStats();
    
    return {
      title: 'Pending Tasks',
      tasks,
      stats,
      showPending: true,
      hasTasks: tasks.length > 0
    };
  }

  /**
   * Render about page
   */
  @Get('about')
  @Render('about')
  getAbout() {
    return {
      title: 'About Task Management API',
      showAbout: true
    };
  }

  /**
   * Health check for the application
   */
  @Get('health')
  async getHealth(@Res() res: Response) {
    const stats = await this.tasksService.getStats();
    return res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      stats,
      message: 'Task Management API is running successfully!'
    });
  }
}
