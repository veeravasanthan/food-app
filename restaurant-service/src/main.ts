import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    // Enable CORS
    app.enableCors();
    await app.listen(3002);
    console.log(`Restaurant Service is running on: ${await app.getUrl()}`);
}
bootstrap();
