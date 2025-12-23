import { HydratedDocument, Types } from 'mongoose';
export type MenuDocument = HydratedDocument<Menu>;
export declare class Menu {
    restaurantId: Types.ObjectId;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    isAvailable: boolean;
}
export declare const MenuSchema: import("mongoose").Schema<Menu, import("mongoose").Model<Menu, any, any, any, import("mongoose").Document<unknown, any, Menu, any, {}> & Menu & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Menu, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Menu>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Menu> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
