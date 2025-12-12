import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  const microservice = app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: {
      host: configService.get<string>('LOG_SERVICE_HOST') || 'localhost',
      port: configService.get<number>('TCP_PORT') || 8080,
    },
  });
  await microservice.listen();

  await app.listen(configService.get<number>('HTTP_PORT') || 3000, '0.0.0.0');
}

bootstrap(); 
