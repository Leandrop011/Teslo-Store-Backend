import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { AppModule } from './app.module';

// ! SECTION DOCUMENTATION

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.useGlobalPipes( // ? configuracion global pipes
    new ValidationPipe({
      whitelist: true, // * remueve lo inecesario 
      forbidNonWhitelisted: true, // * retorna bad request si no estan todas las propiedades requeridas
    }),
  )
  
  // * PROCESO DE CREACION DE LA DOCUMENTACION 
  // * DE LA API CON SWAGGER, EN 'localhost:3000/api'
  const config = new DocumentBuilder()
    .setTitle('TesloShop RESTFul API')
    .setDescription('API REST de Teslo Shop para gestionar productos, usuarios y autenticación con JWT')
    .setVersion('1.0')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  // * PUERTO QUE CORRE LA APP
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
