import { Controller, Post, Body, Get, UseGuards, Request, UnauthorizedException, Res } from '@nestjs/common';
import { UserService } from './user.service';
import { AuthGuard } from '@nestjs/passport';

@Controller()
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Post('auth/register')
    async register(@Body() body: any) {
        return this.userService.register(body);
    }

    @Post('auth/login')
    async login(@Body() body: any) {
        const user = await this.userService.validateUser(body.email, body.password);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }
        return this.userService.login(user);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get('users/profile')
    getProfile(@Request() req) {
        return req.user;
    }
}
