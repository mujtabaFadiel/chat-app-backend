import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/user.dto';
import { JwtAuthGuard } from 'src/auth/jwt.guard';

@Controller('users')
export class UsersController {
    constructor(
        private usersService: UsersService
    ){}

    @UseGuards(JwtAuthGuard)
    @Get()
    findAll() {
        return this.usersService.findAll()
    }

    @Post('register')
    async createUser(@Body() userDto: CreateUserDto) {
        return await this.usersService.createUser(userDto) 
    }
    
    @UseGuards(JwtAuthGuard)
    @Get(':id')
    finduserById(@Param('id') id: number) {
        return this.usersService.findUserById(id)
    }   
}
