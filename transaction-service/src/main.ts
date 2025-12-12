import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  app.enableCors();
  app.useGlobalPipes(new ValidationPipe());

  const microservice = app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: {
      host: configService.get<string>('TRANSACTION_SERVICE_HOST') || 'localhost',
      port: configService.get<number>('TCP_PORT') || 8084,
    },
  });
  await microservice.listen();

  await app.listen(configService.get<number>('HTTP_PORT') || 3004, '0.0.0.0');
}
bootstrap();
