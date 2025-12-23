import { Controller, Get } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { DeliveryService } from './delivery.service';

@Controller('deliveries')
export class DeliveryController {
    constructor(private readonly deliveryService: DeliveryService) { }

    @EventPattern('order.created')
    async handleOrderCreated(@Payload() data: any) {
        console.log('DeliveryService: Order Created Event Received', data);
        await this.deliveryService.assignDriver(data);
    }

    @Get()
    getAll() {
        return this.deliveryService.findAll();
    }
}
