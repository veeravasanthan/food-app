import { CartService } from './cart.service';
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    getCart(userId: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/cart.schema").Cart, {}, {}> & import("./schemas/cart.schema").Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    addItem(body: {
        userId: string;
        item: any;
    }): Promise<import("mongoose").Document<unknown, {}, import("./schemas/cart.schema").Cart, {}, {}> & import("./schemas/cart.schema").Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    updateQuantity(body: {
        userId: string;
        menuId: string;
        delta: number;
    }): Promise<import("mongoose").Document<unknown, {}, import("./schemas/cart.schema").Cart, {}, {}> & import("./schemas/cart.schema").Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    removeItem(menuId: string, userId: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/cart.schema").Cart, {}, {}> & import("./schemas/cart.schema").Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    clearCart(userId: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/cart.schema").Cart, {}, {}> & import("./schemas/cart.schema").Cart & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
}
