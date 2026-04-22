import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './Entities/User';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private userRepo: Repository<User>
    ){}

    findAll(){
        return this.userRepo.find({
            select: ['id', 'username', 'email', 'createdAt']
        })
    }

    async createUser(userDto: CreateUserDto) {
        console.log('userDto', userDto)
        const existingEmail = await this.userRepo.findOne({
            where: {email: userDto.email}
        })

        if (existingEmail)
            throw new ConflictException("This email already exists")

        const hashedPassword = await bcrypt.hash(userDto.password, 10)

        const user = await this.userRepo.create({
            username: userDto.username,
            email: userDto.email,
            password: hashedPassword
        })

        return await this.userRepo.save(user)
    }

    findUserByEmail(email: string){
        return this.userRepo.findOne({
            where: {email}
        })
    }

    findUserById(id: number) {
        return this.userRepo.findOne({
            where: {id}
        })
    }
    
}
