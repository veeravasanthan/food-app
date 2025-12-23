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
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const bcrypt = require("bcrypt");
const user_schema_1 = require("./schemas/user.schema");
const jwt_1 = require("@nestjs/jwt");
let UserService = class UserService {
    constructor(userModel, jwtService) {
        this.userModel = userModel;
        this.jwtService = jwtService;
    }
    async onModuleInit() {
        await this.seedUsers();
    }
    async seedUsers() {
        const adminExists = await this.userModel.findOne({ email: 'admin@foodapp.com' });
        if (!adminExists) {
            const hashedPassword = await bcrypt.hash('admin123', 10);
            await this.userModel.create({
                name: 'Super Admin',
                email: 'admin@foodapp.com',
                password: hashedPassword,
                role: 'admin',
            });
            console.log('Seeded Admin User');
        }
        const userExists = await this.userModel.findOne({ email: 'user@foodapp.com' });
        if (!userExists) {
            const hashedPassword = await bcrypt.hash('user123', 10);
            await this.userModel.create({
                name: 'John Doe',
                email: 'user@foodapp.com',
                password: hashedPassword,
                role: 'user',
            });
            console.log('Seeded Standard User');
        }
    }
    async register(dto) {
        const { name, email, password, role } = dto;
        const existing = await this.userModel.findOne({ email });
        if (existing)
            throw new Error('User already exists');
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await this.userModel.create({
            name,
            email,
            password: hashedPassword,
            role: role || 'user',
        });
        return this.login(user);
    }
    async login(user) {
        const payload = { email: user.email, sub: user._id, role: user.role, name: user.name };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        };
    }
    async validateUser(email, pass) {
        const user = await this.userModel.findOne({ email });
        if (user && (await bcrypt.compare(pass, user.password))) {
            return user;
        }
        return null;
    }
    async findById(id) {
        return this.userModel.findById(id).select('-password');
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        jwt_1.JwtService])
], UserService);
//# sourceMappingURL=user.service.js.map