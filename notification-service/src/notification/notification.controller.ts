import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller()
export class NotificationController {

    @EventPattern('order.created')
    handleOrderCreated(@Payload() data: any) {
        console.log(`[EMAIL] Order Confirmation sent to user ${data.userId} for Order ${data._id}`);
        console.log(`[SMS] Order ${data._id} is created!`);
    }

    @EventPattern('order.status.updated')
    handleStatusUpdate(@Payload() data: any) {
        console.log(`[PUSH] Order ${data.id} status updated to: ${data.status}`);
    }

    @EventPattern('delivery.assigned')
    handleDeliveryAssigned(@Payload() data: any) {
        console.log(`[DRIVER] Driver assigned to Order ${data.orderId}`);
    }
}
