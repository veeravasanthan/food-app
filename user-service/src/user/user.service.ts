import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User, UserDocument } from './schemas/user.schema';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserService implements OnModuleInit {
    constructor(
        @InjectModel(User.name) private userModel: Model<UserDocument>,
        private jwtService: JwtService,
    ) { }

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

    async register(dto: any) {
        const { name, email, password, role } = dto;
        const existing = await this.userModel.findOne({ email });
        if (existing) throw new Error('User already exists');

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await this.userModel.create({
            name,
            email,
            password: hashedPassword,
            role: role || 'user',
        });
        return this.login(user);
    }

    async login(user: any) {
        const payload = { email: user.email, sub: user._id, userId: user._id.toString(), role: user.role, name: user.name };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user._id,
                userId: user._id.toString(),
                name: user.name,
                email: user.email,
                role: user.role
            }
        };
    }

    async validateUser(email: string, pass: string): Promise<any> {
        const user = await this.userModel.findOne({ email });
        if (user && (await bcrypt.compare(pass, user.password))) {
            return user;
        }
        return null;
    }

    async findById(id: string) {
        return this.userModel.findById(id).select('-password');
    }
}
