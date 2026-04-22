import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.stratgey';

@Module({
  providers: [AuthService, JwtStrategy],
  controllers: [AuthController],
  imports: [UsersModule,
    JwtModule.register({
      secret: 'secretKey',
      signOptions: {
        expiresIn: '1h'
      }
    })
  ]
})
export class AuthModule {}
