import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CartDocument = HydratedDocument<Cart>;

@Schema()
export class CartItem {
    @Prop({ required: true })
    menuId: string;

    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    price: number;

    @Prop({ required: true })
    quantity: number;
}

const CartItemSchema = SchemaFactory.createForClass(CartItem);

@Schema({ timestamps: true })
export class Cart {
    @Prop({ required: true, unique: true })
    userId: string;

    @Prop()
    restaurantId: string;

    @Prop({ type: [CartItemSchema], default: [] })
    items: CartItem[];

    @Prop({ required: true, default: 0 })
    totalAmount: number;
}

export const CartSchema = SchemaFactory.createForClass(Cart);
