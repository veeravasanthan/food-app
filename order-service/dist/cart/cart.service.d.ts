import { Model } from 'mongoose';
import { Cart, CartDocument } from './schemas/cart.schema';
export declare class CartService {
    private cartModel;
    constructor(cartModel: Model<CartDocument>);
    getCart(userId: string): Promise<CartDocument>;
    addItem(userId: string, item: any): Promise<import("mongoose").Document<unknown, {}, Cart, {}, {}> & Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    removeItem(userId: string, menuId: string): Promise<import("mongoose").Document<unknown, {}, Cart, {}, {}> & Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    updateQuantity(userId: string, menuId: string, delta: number): Promise<import("mongoose").Document<unknown, {}, Cart, {}, {}> & Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    clearCart(userId: string): Promise<import("mongoose").Document<unknown, {}, Cart, {}, {}> & Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    private calculateTotal;
}
