import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { graphqlUploadExpress } from 'graphql-upload';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: true,
    credentials: true,
    maxAge: 3600,
  });

  app.use(graphqlUploadExpress({ maxFileSize: 100000000, maxFiles: 10 }));
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
