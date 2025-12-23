import { HydratedDocument } from 'mongoose';
export type CartDocument = HydratedDocument<Cart>;
export declare class CartItem {
    menuId: string;
    name: string;
    price: number;
    quantity: number;
}
export declare class Cart {
    userId: string;
    restaurantId: string;
    items: CartItem[];
    totalAmount: number;
}
export declare const CartSchema: import("mongoose").Schema<Cart, import("mongoose").Model<Cart, any, any, any, import("mongoose").Document<unknown, any, Cart, any, {}> & Cart & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Cart, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Cart>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Cart> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
