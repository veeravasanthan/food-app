import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type OrderDocument = HydratedDocument<Order>;

export enum OrderStatus {
    PENDING = 'PENDING',
    ACCEPTED = 'ACCEPTED',
    PREPARING = 'PREPARING',
    DELIVERED = 'DELIVERED',
    CANCELLED = 'CANCELLED',
}

@Schema()
export class OrderItem {
    @Prop({ required: true })
    menuId: string;

    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    price: number;

    @Prop({ required: true })
    quantity: number;
}

const OrderItemSchema = SchemaFactory.createForClass(OrderItem);

@Schema({ timestamps: true })
export class Order {
    @Prop({ required: true, unique: true })
    orderId: string; // E.g., ORD-2025-000123

    @Prop({ required: true })
    userId: string;

    @Prop({ required: true })
    restaurantId: string;

    @Prop({ type: [OrderItemSchema], required: true })
    items: OrderItem[];

    @Prop({ required: true })
    totalAmount: number;

    @Prop({ required: true, enum: OrderStatus, default: OrderStatus.PENDING })
    status: OrderStatus;

    @Prop()
    deliveryId: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
