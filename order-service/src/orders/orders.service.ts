import { Injectable, Inject, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ClientProxy } from '@nestjs/microservices';
import { Order, OrderDocument, OrderStatus } from './schemas/order.schema';
import { CartService } from '../cart/cart.service';

@Injectable()
export class OrdersService {
    constructor(
        @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
        @Inject('EVENT_BUS') private client: ClientProxy,
        private cartService: CartService,
    ) { }

    async create(userId: string) {
        const cart = await this.cartService.getCart(userId);
        if (!cart || cart.items.length === 0) {
            throw new BadRequestException('Cart is empty');
        }

        const orderId = `ORD-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

        const newOrder = await this.orderModel.create({
            orderId,
            userId,
            restaurantId: cart.restaurantId,
            items: cart.items,
            totalAmount: cart.totalAmount,
            status: OrderStatus.PENDING,
        });

        // Clear Cart after successful order creation
        await this.cartService.clearCart(userId);

        // Emit Event
        this.client.emit('order.created', newOrder);

        return newOrder;
    }

    async findAll() {
        return this.orderModel.find().sort({ createdAt: -1 }).exec();
    }

    async findOne(id: string) {
        return this.orderModel.findById(id).exec();
    }

    async findByUser(userId: string) {
        return this.orderModel.find({ userId }).sort({ createdAt: -1 }).exec();
    }

    async updateStatus(orderIdStr: string, status: OrderStatus) {
        // Try to find by _id first, then by orderId (string)
        let order = await this.orderModel.findById(orderIdStr);
        if (!order) {
            order = await this.orderModel.findOne({ orderId: orderIdStr });
        }

        if (!order) throw new Error('Order not found');

        order.status = status;
        await order.save();

        this.client.emit('order.status.updated', { id: order._id, orderId: order.orderId, status });
        return order;
    }

    async updateStatusInDbOnly(id: string, status: OrderStatus) {
        return this.orderModel.findByIdAndUpdate(id, { status }, { new: true });
    }
}
