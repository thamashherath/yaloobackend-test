import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Enable CORS for web development
  app.enableCors({
    origin: [
      'http://localhost:53809', // Flutter web dev server
      'http://localhost:3000',  // Common React dev port
      'http://localhost:8080',  // Common dev port
      'http://127.0.0.1:53809',
      'http://127.0.0.1:3000',
      'http://127.0.0.1:8080',
      /^http:\/\/localhost:\d+$/, // Any localhost port
      /^http:\/\/127\.0\.0\.1:\d+$/, // Any 127.0.0.1 port
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
    credentials: true,
  });

  const microservice = app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: {
      host: configService.get<string>('NOTIFICATION_SERVICE_HOST') || 'localhost',
      port: configService.get<number>('TCP_PORT') || 8086,
    },
  });
  
  await microservice.listen();

  await app.listen(configService.get<number>('HTTP_PORT') || 3006);
  console.log(`Notification service is running on port ${configService.get<number>('HTTP_PORT') || 3006}`);
}

bootstrap(); 
