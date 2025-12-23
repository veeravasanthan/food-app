import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type DeliveryDocument = HydratedDocument<Delivery>;

@Schema({ timestamps: true })
export class Delivery {
    @Prop({ required: true })
    orderId: string;

    @Prop()
    driverName: string;

    @Prop({ default: 'ASSIGNED' })
    status: string;

    @Prop()
    estimatedTime: number; // minutes
}

export const DeliverySchema = SchemaFactory.createForClass(Delivery);
