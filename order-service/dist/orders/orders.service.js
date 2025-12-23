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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const microservices_1 = require("@nestjs/microservices");
const order_schema_1 = require("./schemas/order.schema");
const cart_service_1 = require("../cart/cart.service");
let OrdersService = class OrdersService {
    constructor(orderModel, client, cartService) {
        this.orderModel = orderModel;
        this.client = client;
        this.cartService = cartService;
    }
    async create(userId) {
        const cart = await this.cartService.getCart(userId);
        if (!cart || cart.items.length === 0) {
            throw new common_1.BadRequestException('Cart is empty');
        }
        const orderId = `ORD-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
        const newOrder = await this.orderModel.create({
            orderId,
            userId,
            restaurantId: cart.restaurantId,
            items: cart.items,
            totalAmount: cart.totalAmount,
            status: order_schema_1.OrderStatus.PENDING,
        });
        await this.cartService.clearCart(userId);
        this.client.emit('order.created', newOrder);
        return newOrder;
    }
    async findAll() {
        return this.orderModel.find().sort({ createdAt: -1 }).exec();
    }
    async findOne(id) {
        return this.orderModel.findById(id).exec();
    }
    async findByUser(userId) {
        return this.orderModel.find({ userId }).sort({ createdAt: -1 }).exec();
    }
    async updateStatus(orderIdStr, status) {
        let order = await this.orderModel.findById(orderIdStr);
        if (!order) {
            order = await this.orderModel.findOne({ orderId: orderIdStr });
        }
        if (!order)
            throw new Error('Order not found');
        order.status = status;
        await order.save();
        this.client.emit('order.status.updated', { id: order._id, orderId: order.orderId, status });
        return order;
    }
    async updateStatusInDbOnly(id, status) {
        return this.orderModel.findByIdAndUpdate(id, { status }, { new: true });
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(order_schema_1.Order.name)),
    __param(1, (0, common_1.Inject)('EVENT_BUS')),
    __metadata("design:paramtypes", [mongoose_2.Model,
        microservices_1.ClientProxy,
        cart_service_1.CartService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map