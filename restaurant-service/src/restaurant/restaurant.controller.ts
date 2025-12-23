import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { RestaurantService } from './restaurant.service';

@Controller('restaurants')
export class RestaurantController {
    constructor(private readonly restaurantService: RestaurantService) { }

    @Get()
    getAllRestaurants() {
        return this.restaurantService.findAll();
    }

    @Post()
    createRestaurant(@Body() body: any) {
        return this.restaurantService.create(body);
    }

    @Get(':id')
    getRestaurant(@Param('id') id: string) {
        return this.restaurantService.findById(id);
    }

    @Put(':id')
    updateRestaurant(@Param('id') id: string, @Body() body: any) {
        return this.restaurantService.update(id, body);
    }

    @Delete(':id')
    deleteRestaurant(@Param('id') id: string) {
        return this.restaurantService.delete(id);
    }

    @Get(':id/menu')
    getMenu(@Param('id') id: string) {
        return this.restaurantService.getMenu(id);
    }

    @Post(':id/menu')
    addMenuItem(@Param('id') id: string, @Body() body: any) {
        return this.restaurantService.addMenuItem(id, body);
    }

    @Delete(':id/menu/:menuId')
    deleteMenuItem(@Param('menuId') menuId: string) {
        return this.restaurantService.deleteMenuItem(menuId);
    }
}
