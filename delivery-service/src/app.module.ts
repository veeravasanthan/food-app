import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { DeliveryModule } from './delivery/delivery.module';

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/food-delivery-db'),
        DeliveryModule,
    ],
})
export class AppModule { }
