import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UsersService } from 'src/users/users.service';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';


@Injectable()
export class AuthService {
    constructor(
        private userService: UsersService,
        private jwtService: JwtService,
        private configService: ConfigService
    ) {}

    async login(loginDto: LoginDto){
        console.log('logindto', loginDto)
        const user = await this.userService.findUserByEmail(loginDto.email)

        console.log('user', user)

        if (!user)
            throw new UnauthorizedException("This Email Not Found")

        const isMatch = await bcrypt.compare(loginDto.password, user.password)

        if (!isMatch) throw new UnauthorizedException("Wrong Password")
        
        const payload = {
            userId: user.id,
            userEmail: user.email
        }

        
        const secret = this.configService.get<string>('JWT_SECRET');
        const accessExpires = this.configService.get<string>('JWT_ACCESS_EXPIRES_IN');
        const refreshExpires = this.configService.get<string>('JWT_REFRESH_EXPIRES_IN');

        const access_token = await this.jwtService.sign(payload, {
            secret: secret,
            expiresIn: accessExpires as any
        })

        const refresh_token = await this.jwtService.sign(payload, {
            secret: secret,
            expiresIn: refreshExpires as any
        })

        return {
            access_token,
            refresh_token,
            user: {
                id: user.id,
                email: user.email,
                username: user.username
            }
        }
    }
}
