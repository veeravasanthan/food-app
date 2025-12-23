import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { DeliveryController } from './delivery.controller';
import { DeliveryService } from './delivery.service';
import { Delivery, DeliverySchema } from './schemas/delivery.schema';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: Delivery.name, schema: DeliverySchema }]),
        ClientsModule.register([
            {
                name: 'EVENT_BUS',
                transport: Transport.RMQ,
                options: {
                    urls: [process.env.RABBITMQ_URI || 'amqp://user:password@localhost:5672'],
                    queue: 'food_events_queue',
                    queueOptions: {
                        durable: false,
                    },
                },
            },
        ]),
    ],
    controllers: [DeliveryController],
    providers: [DeliveryService],
})
export class DeliveryModule { }
