import { Controller, Get, Post, Body, Param, Put, Query } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { OrdersService } from './orders.service';
import { OrderStatus } from './schemas/order.schema';

@Controller('orders')
export class OrdersController {
    constructor(private readonly ordersService: OrdersService) { }

    @Post()
    create(@Body('userId') userId: string) {
        return this.ordersService.create(userId);
    }

    @Get()
    findAll(@Query('userId') userId: string) {
        if (userId) return this.ordersService.findByUser(userId);
        return this.ordersService.findAll(); // Admin view
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.ordersService.findOne(id);
    }

    @Get('user/:userId')
    findByUser(@Param('userId') userId: string) {
        return this.ordersService.findByUser(userId);
    }

    @Put(':id/status')
    updateStatus(@Param('id') id: string, @Body('status') status: OrderStatus) {
        return this.ordersService.updateStatus(id, status);
    }

    @EventPattern('order.status.updated')
    async handleStatusUpdate(@Payload() data: any) {
        console.log('Order Updated Event Received:', data);
        // data.id is the MongoDB _id
        await this.ordersService.updateStatusInDbOnly(data.id, data.status);
    }
}
