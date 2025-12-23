import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    // Connect RabbitMQ Microservice
    app.connectMicroservice<MicroserviceOptions>({
        transport: Transport.RMQ,
        options: {
            urls: [process.env.RABBITMQ_URI || 'amqp://user:password@localhost:5672'],
            queue: 'orders_queue',
            queueOptions: {
                durable: false
            },
        },
    });

    await app.startAllMicroservices();

    app.enableCors();
    await app.listen(3003);
    console.log(`Order Service is running on: ${await app.getUrl()}`);
}
bootstrap();
