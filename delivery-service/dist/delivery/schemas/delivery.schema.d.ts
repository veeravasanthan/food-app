import { HydratedDocument } from 'mongoose';
export type DeliveryDocument = HydratedDocument<Delivery>;
export declare class Delivery {
    orderId: string;
    driverName: string;
    status: string;
    estimatedTime: number;
}
export declare const DeliverySchema: import("mongoose").Schema<Delivery, import("mongoose").Model<Delivery, any, any, any, import("mongoose").Document<unknown, any, Delivery, any, {}> & Delivery & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Delivery, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Delivery>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Delivery> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
