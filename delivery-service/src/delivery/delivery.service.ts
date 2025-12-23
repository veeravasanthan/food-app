import { Injectable, Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ClientProxy } from '@nestjs/microservices';
import { Delivery, DeliveryDocument } from './schemas/delivery.schema';

@Injectable()
export class DeliveryService {
    constructor(
        @InjectModel(Delivery.name) private deliveryModel: Model<DeliveryDocument>,
        @Inject('EVENT_BUS') private client: ClientProxy,
    ) { }

    async assignDriver(order: any) {
        const delivery = await this.deliveryModel.create({
            orderId: order._id,
            driverName: 'John Doe (Driver)',
            status: 'ASSIGNED',
            estimatedTime: 30,
        });

        console.log(`Driver assigned to order ${order._id}`);

        // Simulate Lifecycle
        this.simulateDelivery(order._id);
    }

    simulateDelivery(orderId: string) {
        // 1. Preparing
        setTimeout(() => {
            console.log(`Order ${orderId} is PREPARING`);
            this.client.emit('order.status.updated', { id: orderId, status: 'PREPARING' });
        }, 5000);

        // 2. Out for Delivery
        setTimeout(() => {
            console.log(`Order ${orderId} is OUT_FOR_DELIVERY`);
            this.client.emit('order.status.updated', { id: orderId, status: 'OUT_FOR_DELIVERY' });
        }, 15000); // 15s

        // 3. Delivered
        setTimeout(() => {
            console.log(`Order ${orderId} is DELIVERED`);
            this.client.emit('order.status.updated', { id: orderId, status: 'DELIVERED' });
            this.deliveryModel.updateOne({ orderId }, { status: 'DELIVERED' }).exec();
        }, 25000); // 25s
    }

    async findAll() {
        return this.deliveryModel.find().exec();
    }
}
