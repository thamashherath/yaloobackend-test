import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  app.enableCors();
  app.useGlobalPipes(new ValidationPipe());

  const microservice = app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: {
      host: configService.get<string>('COMPLAINT_SERVICE_HOST') || 'localhost',
      port: configService.get<number>('TCP_PORT') || 8085,
    },
  });
  await microservice.listen();

  await app.listen(process.env.PORT ?? 3008, '0.0.0.0');
  
  console.log(`Complaint Service is running on port ${process.env.PORT ?? 3008}`);
  console.log(`Complaint Microservice is running on TCP port ${configService.get<number>('TCP_PORT') || 8085}`);
}
bootstrap();
