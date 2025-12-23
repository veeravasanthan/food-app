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
exports.NotificationController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
let NotificationController = class NotificationController {
    handleOrderCreated(data) {
        console.log(`[EMAIL] Order Confirmation sent to user ${data.userId} for Order ${data._id}`);
        console.log(`[SMS] Order ${data._id} is created!`);
    }
    handleStatusUpdate(data) {
        console.log(`[PUSH] Order ${data.id} status updated to: ${data.status}`);
    }
    handleDeliveryAssigned(data) {
        console.log(`[DRIVER] Driver assigned to Order ${data.orderId}`);
    }
};
exports.NotificationController = NotificationController;
__decorate([
    (0, microservices_1.EventPattern)('order.created'),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], NotificationController.prototype, "handleOrderCreated", null);
__decorate([
    (0, microservices_1.EventPattern)('order.status.updated'),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], NotificationController.prototype, "handleStatusUpdate", null);
__decorate([
    (0, microservices_1.EventPattern)('delivery.assigned'),
    __param(0, (0, microservices_1.Payload)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], NotificationController.prototype, "handleDeliveryAssigned", null);
exports.NotificationController = NotificationController = __decorate([
    (0, common_1.Controller)()
], NotificationController);
//# sourceMappingURL=notification.controller.js.map