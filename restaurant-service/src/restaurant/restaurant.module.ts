import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RestaurantController } from './restaurant.controller';
import { RestaurantService } from './restaurant.service';
import { Restaurant, RestaurantSchema } from './schemas/restaurant.schema';
import { Menu, MenuSchema } from './schemas/menu.schema';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Restaurant.name, schema: RestaurantSchema },
            { name: Menu.name, schema: MenuSchema },
        ]),
    ],
    controllers: [RestaurantController],
    providers: [RestaurantService],
})
export class RestaurantModule { }
