import { Model } from 'mongoose';
import { ClientProxy } from '@nestjs/microservices';
import { Delivery, DeliveryDocument } from './schemas/delivery.schema';
export declare class DeliveryService {
    private deliveryModel;
    private client;
    constructor(deliveryModel: Model<DeliveryDocument>, client: ClientProxy);
    assignDriver(order: any): Promise<void>;
    simulateDelivery(orderId: string): void;
    findAll(): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Delivery, {}, {}> & Delivery & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Delivery, {}, {}> & Delivery & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>)[]>;
}
