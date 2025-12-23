import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type RestaurantDocument = HydratedDocument<Restaurant>;

@Schema({ timestamps: true })
export class Restaurant {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    address: string;

    @Prop()
    description: string;

    @Prop()
    image: string;

    @Prop({ default: 0 })
    rating: number;
}

export const RestaurantSchema = SchemaFactory.createForClass(Restaurant);
