import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { ConfigService, ConfigModule } from '@nestjs/config'
import { UsersRepository } from 'src/core/application/user-use-case/users.repository'
import { CreateUserUseCase } from 'src/core/application/user-use-case/create-user.usecase'
import { UserController } from 'src/infraestructure/controllers/auth.controller'
import { MongooseModule } from '@nestjs/mongoose'
import { User, UserSchema } from 'src/infraestructure/schemas/user.schema'
import { UsersService } from 'src/core/application/user-use-case/users.service'

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    ConfigModule, // Asegúrate de que ConfigModule esté disponible
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: configService.get<string>('JWT_EXPIRES_IN') || '1h'
        }
      })
    })
  ],
  controllers: [UserController],
  providers: [UsersRepository, UsersService, CreateUserUseCase],
  exports: [UsersRepository, UsersService, CreateUserUseCase]
})
export class UsersModule {}
