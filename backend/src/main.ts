import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,              // Removes extra properties
      forbidNonWhitelisted: true,   // Rejects unknown properties
      transform: true,              // Automatically transforms DTO types
    }),
  );

  // Enable CORS for React Frontend
 app.enableCors({
  origin: 'http://localhost:3000',
  credentials: true,
});

await app.listen(5001);

console.log('🚀 Govind ERP Backend Running');
console.log('🌐 http://localhost:5001');
}

bootstrap();