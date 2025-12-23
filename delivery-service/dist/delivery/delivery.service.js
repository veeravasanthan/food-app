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
exports.DeliveryService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const microservices_1 = require("@nestjs/microservices");
const delivery_schema_1 = require("./schemas/delivery.schema");
let DeliveryService = class DeliveryService {
    constructor(deliveryModel, client) {
        this.deliveryModel = deliveryModel;
        this.client = client;
    }
    async assignDriver(order) {
        const delivery = await this.deliveryModel.create({
            orderId: order._id,
            driverName: 'John Doe (Driver)',
            status: 'ASSIGNED',
            estimatedTime: 30,
        });
        console.log(`Driver assigned to order ${order._id}`);
        this.simulateDelivery(order._id);
    }
    simulateDelivery(orderId) {
        setTimeout(() => {
            console.log(`Order ${orderId} is PREPARING`);
            this.client.emit('order.status.updated', { id: orderId, status: 'PREPARING' });
        }, 5000);
        setTimeout(() => {
            console.log(`Order ${orderId} is OUT_FOR_DELIVERY`);
            this.client.emit('order.status.updated', { id: orderId, status: 'OUT_FOR_DELIVERY' });
        }, 15000);
        setTimeout(() => {
            console.log(`Order ${orderId} is DELIVERED`);
            this.client.emit('order.status.updated', { id: orderId, status: 'DELIVERED' });
            this.deliveryModel.updateOne({ orderId }, { status: 'DELIVERED' }).exec();
        }, 25000);
    }
    async findAll() {
        return this.deliveryModel.find().exec();
    }
};
exports.DeliveryService = DeliveryService;
exports.DeliveryService = DeliveryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(delivery_schema_1.Delivery.name)),
    __param(1, (0, common_1.Inject)('EVENT_BUS')),
    __metadata("design:paramtypes", [mongoose_2.Model,
        microservices_1.ClientProxy])
], DeliveryService);
//# sourceMappingURL=delivery.service.js.map