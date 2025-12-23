"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const cart_schema_1 = require("./schemas/cart.schema");
let CartService = class CartService {
    constructor(cartModel) {
        this.cartModel = cartModel;
    }
    async getCart(userId) {
        let cart = await this.cartModel.findOne({ userId });
        if (!cart) {
            cart = await this.cartModel.create({ userId, restaurantId: '', items: [], totalAmount: 0 });
        }
        return cart;
    }
    async addItem(userId, item) {
        const cart = await this.getCart(userId);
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
        }
        else {
            cart.items.push(item);
        }
        this.calculateTotal(cart);
        return cart.save();
    }
    async removeItem(userId, menuId) {
        const cart = await this.getCart(userId);
        cart.items = cart.items.filter(i => i.menuId !== menuId);
        if (cart.items.length === 0)
            cart.restaurantId = '';
        this.calculateTotal(cart);
        return cart.save();
    }
    async updateQuantity(userId, menuId, delta) {
        const cart = await this.getCart(userId);
        const item = cart.items.find(i => i.menuId === menuId);
        if (item) {
            item.quantity = Math.max(0, item.quantity + delta);
            if (item.quantity === 0) {
                cart.items = cart.items.filter(i => i.menuId !== menuId);
            }
        }
        if (cart.items.length === 0)
            cart.restaurantId = '';
        this.calculateTotal(cart);
        return cart.save();
    }
    async clearCart(userId) {
        const cart = await this.getCart(userId);
        cart.items = [];
        cart.restaurantId = '';
        cart.totalAmount = 0;
        return cart.save();
    }
    calculateTotal(cart) {
        cart.totalAmount = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(cart_schema_1.Cart.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], CartService);
//# sourceMappingURL=cart.service.js.map