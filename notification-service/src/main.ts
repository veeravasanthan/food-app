import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    app.connectMicroservice<MicroserviceOptions>({
        transport: Transport.RMQ,
        options: {
            urls: [process.env.RABBITMQ_URI || 'amqp://user:password@localhost:5672'],
            queue: 'food_events_queue',
            queueOptions: {
                durable: false
            },
        },
    });

    await app.startAllMicroservices();
    await app.listen(3005);
    console.log(`Notification Service is running on: ${await app.getUrl()}`);
}
bootstrap();
