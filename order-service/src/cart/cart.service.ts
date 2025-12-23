import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Cart, CartDocument } from './schemas/cart.schema';

@Injectable()
export class CartService {
    constructor(@InjectModel(Cart.name) private cartModel: Model<CartDocument>) { }

    async getCart(userId: string): Promise<CartDocument> {
        let cart = await this.cartModel.findOne({ userId });
        if (!cart) {
            cart = await this.cartModel.create({ userId, restaurantId: '', items: [], totalAmount: 0 });
        }
        return cart;
    }

    async addItem(userId: string, item: any) {
        const cart = await this.getCart(userId);

        // If from different restaurant, clear and start new
        if (cart.items.length > 0 && cart.restaurantId !== item.restaurantId) {
            cart.items = [];
            cart.restaurantId = item.restaurantId;
        }

        if (cart.items.length === 0) {
            cart.restaurantId = item.restaurantId;
        }

        const existingItem = cart.items.find(i => i.menuId === item.menuId);
        if (existingItem) {
            existingItem.quantity += item.quantity || 1;
        } else {
            cart.items.push(item);
        }

        this.calculateTotal(cart);
        return cart.save();
    }

    async removeItem(userId: string, menuId: string) {
        const cart = await this.getCart(userId);
        cart.items = cart.items.filter(i => i.menuId !== menuId);
        if (cart.items.length === 0) cart.restaurantId = '';
        this.calculateTotal(cart);
        return cart.save();
    }

    async updateQuantity(userId: string, menuId: string, delta: number) {
        const cart = await this.getCart(userId);
        const item = cart.items.find(i => i.menuId === menuId);
        if (item) {
            item.quantity = Math.max(0, item.quantity + delta);
            if (item.quantity === 0) {
                cart.items = cart.items.filter(i => i.menuId !== menuId);
            }
        }
        if (cart.items.length === 0) cart.restaurantId = '';
        this.calculateTotal(cart);
        return cart.save();
    }

    async clearCart(userId: string) {
        const cart = await this.getCart(userId);
        cart.items = [];
        cart.restaurantId = '';
        cart.totalAmount = 0;
        return cart.save();
    }

    private calculateTotal(cart: CartDocument) {
        cart.totalAmount = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }
}
