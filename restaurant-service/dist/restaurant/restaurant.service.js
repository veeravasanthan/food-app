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
exports.RestaurantService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const restaurant_schema_1 = require("./schemas/restaurant.schema");
const menu_schema_1 = require("./schemas/menu.schema");
let RestaurantService = class RestaurantService {
    constructor(restaurantModel, menuModel) {
        this.restaurantModel = restaurantModel;
        this.menuModel = menuModel;
    }
    async onModuleInit() {
        await this.seedRestaurants();
    }
    async seedRestaurants() {
        const count = await this.restaurantModel.countDocuments();
        if (count > 0)
            return;
        const restaurants = [
            {
                name: 'The Pizza Press',
                address: '123 Italian Way, New York',
                description: 'Artisan pizzas crafted with the finest ingredients and a touch of passion.',
                image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80',
                rating: 4.8,
                menu: [
                    { name: 'Truffle Mushroom', price: 18.99, description: 'Wild mushrooms, truffle oil, and fresh mozzarella.', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80', category: 'Pizza' },
                    { name: 'Spicy Salami', price: 16.99, description: 'Salami, chili honey, and roasted peppers.', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&q=80', category: 'Pizza' },
                    { name: 'Margherita', price: 12.99, description: 'Classic tomato, basil, and mozzarella.', image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?w=800&q=80', category: 'Pizza' },
                    { name: 'BBQ Chicken', price: 17.50, description: 'Grilled chicken, red onions, and tangy BBQ sauce.', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80', category: 'Pizza' },
                    { name: 'Garlic Knots', price: 5.99, description: 'Freshly baked knots with parsley and garlic butter.', image: 'https://images.unsplash.com/photo-1626078436897-4001d8985287?w=800&q=80', category: 'Appetizers' }
                ]
            },
            {
                name: 'Burger Loft',
                address: '456 Grill St, Brooklyn',
                description: 'Gourmet burgers and hand-cut fries in a rustic setting.',
                image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
                rating: 4.6,
                menu: [
                    { name: 'The Signature', price: 14.99, description: 'Aged beef, brioche bun, and our secret sauce.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80', category: 'Burgers' },
                    { name: 'Truffle Fries', price: 6.99, description: 'Crispy fries tossed in parmesan and truffle oil.', image: 'https://images.unsplash.com/photo-1573080496987-aeb7d53384c3?w=800&q=80', category: 'Sides' },
                    { name: 'Crispy Chicken Burger', price: 13.50, description: 'Buttermilk fried chicken with spicy slaw.', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80', category: 'Burgers' },
                    { name: 'Double Cheese', price: 16.00, description: 'Two patties, four slices of cheddar, pure bliss.', image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=800&q=80', category: 'Burgers' },
                    { name: 'Onion Rings', price: 4.99, description: 'Double-dipped and golden fried.', image: 'https://images.unsplash.com/photo-1639024471283-035188801981?w=800&q=80', category: 'Sides' }
                ]
            },
            {
                name: 'Moshi Moshi Sushi',
                address: '789 Zen Lane, San Francisco',
                description: 'Fresh, sustainable, and artfully prepared Japanese cuisine.',
                image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80',
                rating: 4.9,
                menu: [
                    { name: 'Dragon Roll', price: 21.99, description: 'Eel, cucumber, and avocado with eel sauce.', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80', category: 'Sushi' },
                    { name: 'Omaskase Set', price: 45.99, description: 'Chefs selection of the days freshest fish.', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80', category: 'Sushi' },
                    { name: 'Miso Soup', price: 3.99, description: 'Traditional dashi with tofu and seaweed.', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80', category: 'Sides' },
                    { name: 'Salmon Sashimi', price: 18.00, description: 'Fresh Atlantic salmon slices.', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80', category: 'Sushi' },
                    { name: 'Tempura Prawns', price: 12.50, description: 'Six jumbo prawns in light, airy batter.', image: 'https://images.unsplash.com/photo-1590577976322-3d231fc7f9ad?w=800&q=80', category: 'Appetizers' }
                ]
            },
            {
                name: 'Spice Garden',
                address: '101 Curray Ave, London',
                description: 'Authentic Indian flavors with a modern twist.',
                image: 'https://images.unsplash.com/photo-1585937421612-70a0f2455f75?w=800&q=80',
                rating: 4.7,
                menu: [
                    { name: 'Butter Chicken', price: 19.99, description: 'Tender chicken in a rich, creamy tomato gravy.', image: 'https://images.unsplash.com/photo-1603894584713-f484439d3b13?w=800&q=80', category: 'Curry' },
                    { name: 'Garlic Naan', price: 3.50, description: 'Freshly baked in tandoor with garlic and butter.', image: 'https://images.unsplash.com/photo-1601050638917-3af3823e2079?w=800&q=80', category: 'Bread' },
                    { name: 'Paneer Tikka', price: 15.99, description: 'Grilled cottage cheese marinated in spices.', image: 'https://images.unsplash.com/photo-1567184109171-9661c3d14488?w=800&q=80', category: 'Starter' },
                    { name: 'Lamb Rogan Josh', price: 21.00, description: 'Slow-cooked lamb in a robust onion-tomato sauce.', image: 'https://images.unsplash.com/photo-1585937421612-70a0f2455f75?w=800&q=80', category: 'Curry' },
                    { name: 'Biryani', price: 22.00, description: 'Fragrant basmati rice with aromatic spices.', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&q=80', category: 'Rice' }
                ]
            }
        ];
        for (const r of restaurants) {
            const created = await this.restaurantModel.create({
                name: r.name,
                address: r.address,
                description: r.description,
                image: r.image,
                rating: r.rating
            });
            for (const m of r.menu) {
                await this.menuModel.create(Object.assign({ restaurantId: created._id }, m));
            }
        }
        console.log('Seeded Restaurants and Menus');
    }
    async findAll() {
        return this.restaurantModel.find().exec();
    }
    async findById(id) {
        const restaurant = await this.restaurantModel.findById(id).lean().exec();
        if (restaurant) {
            restaurant.menu = await this.getMenu(id);
        }
        return restaurant;
    }
    async create(dto) {
        return this.restaurantModel.create(dto);
    }
    async update(id, dto) {
        return this.restaurantModel.findByIdAndUpdate(id, dto, { new: true });
    }
    async delete(id) {
        return this.restaurantModel.findByIdAndDelete(id);
    }
    async getMenu(restaurantId) {
        return this.menuModel.find({ restaurantId }).exec();
    }
    async addMenuItem(restaurantId, dto) {
        console.log(`Adding menu item for restaurant: ${restaurantId}`, dto);
        const existing = await this.menuModel.findOne({
            restaurantId: new mongoose_2.Types.ObjectId(restaurantId),
            name: { $regex: new RegExp(`^${dto.name}$`, 'i') }
        }).exec();
        if (existing) {
            console.log(`Duplicate menu item found: ${dto.name}`);
            throw new common_1.ConflictException('Menu item with this name already exists');
        }
        return this.menuModel.create(Object.assign({ restaurantId: new mongoose_2.Types.ObjectId(restaurantId) }, dto));
    }
    async deleteMenuItem(menuId) {
        console.log(`Deleting menu item: ${menuId}`);
        return this.menuModel.findByIdAndDelete(menuId);
    }
};
exports.RestaurantService = RestaurantService;
exports.RestaurantService = RestaurantService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(restaurant_schema_1.Restaurant.name)),
    __param(1, (0, mongoose_1.InjectModel)(menu_schema_1.Menu.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], RestaurantService);
//# sourceMappingURL=restaurant.service.js.map