import { Controller, Get, Post, Body, Delete, Param, Put, Query } from '@nestjs/common';
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {
    constructor(private readonly cartService: CartService) { }

    @Get()
    getCart(@Query('userId') userId: string) {
        return this.cartService.getCart(userId);
    }

    @Post('add')
    addItem(@Body() body: { userId: string, item: any }) {
        return this.cartService.addItem(body.userId, body.item);
    }

    @Put('update')
    updateQuantity(@Body() body: { userId: string, menuId: string, delta: number }) {
        return this.cartService.updateQuantity(body.userId, body.menuId, body.delta);
    }

    @Delete('item/:menuId')
    removeItem(@Param('menuId') menuId: string, @Query('userId') userId: string) {
        return this.cartService.removeItem(userId, menuId);
    }

    @Delete('clear')
    clearCart(@Query('userId') userId: string) {
        return this.cartService.clearCart(userId);
    }
}
