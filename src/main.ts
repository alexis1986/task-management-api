import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  
  // Configure view engine
  app.setViewEngine('hbs');
  app.setBaseViewsDir(join(__dirname, '..', 'views'));
  
  // Enable CORS for frontend integration
  app.enableCors();
  
  // Enable global validation pipes
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // Set global prefix for API routes only
  app.setGlobalPrefix('api', {
    exclude: ['/', '/tasks*', '/about', '/health'],
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);
  
  console.log(`🚀 Task Management Application is running on port ${port}`);
  console.log(`📱 Frontend: http://localhost:${port}`);
  console.log(`🔗 API: http://localhost:${port}/api`);
}

bootstrap();
