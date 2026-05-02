import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 4001);
  console.log("Running at: http://localhost:4001/graphql");
  
}
bootstrap();
