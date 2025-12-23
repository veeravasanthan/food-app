import { OnModuleInit } from '@nestjs/common';
import { Model, Types } from 'mongoose';
import { Restaurant, RestaurantDocument } from './schemas/restaurant.schema';
import { Menu, MenuDocument } from './schemas/menu.schema';
export declare class RestaurantService implements OnModuleInit {
    private restaurantModel;
    private menuModel;
    constructor(restaurantModel: Model<RestaurantDocument>, menuModel: Model<MenuDocument>);
    onModuleInit(): Promise<void>;
    seedRestaurants(): Promise<void>;
    findAll(): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Restaurant, {}, {}> & Restaurant & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Restaurant, {}, {}> & Restaurant & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: Types.ObjectId;
    }>)[]>;
    findById(id: string): Promise<import("mongoose").FlattenMaps<import("mongoose").Document<unknown, {}, Restaurant, {}, {}> & Restaurant & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }> & Required<{
        _id: Types.ObjectId;
    }>>;
    create(dto: any): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Restaurant, {}, {}> & Restaurant & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Restaurant, {}, {}> & Restaurant & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: Types.ObjectId;
    }>>;
    update(id: string, dto: any): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Restaurant, {}, {}> & Restaurant & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Restaurant, {}, {}> & Restaurant & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: Types.ObjectId;
    }>>;
    delete(id: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Restaurant, {}, {}> & Restaurant & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Restaurant, {}, {}> & Restaurant & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: Types.ObjectId;
    }>>;
    getMenu(restaurantId: string): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Menu, {}, {}> & Menu & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Menu, {}, {}> & Menu & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: Types.ObjectId;
    }>)[]>;
    addMenuItem(restaurantId: string, dto: any): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Menu, {}, {}> & Menu & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Menu, {}, {}> & Menu & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: Types.ObjectId;
    }>>;
    deleteMenuItem(menuId: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Menu, {}, {}> & Menu & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Menu, {}, {}> & Menu & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: Types.ObjectId;
    }>>;
}
