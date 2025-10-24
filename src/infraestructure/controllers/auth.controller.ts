import { Body, Controller, Get, Post } from '@nestjs/common'
import { CreateUserUseCase } from 'src/core/application/user-use-case/create-user.usecase'
import { User } from '../schemas/user.schema'
import { LoginUserDto } from 'src/modules/user/dtos/login-user.dto'

@Controller('/api/auth')
export class UserController {
  constructor(private readonly createUserUseCase: CreateUserUseCase) {}

  @Post('create')
  async createUser(@Body() createUserDto: User) {
    return this.createUserUseCase.createUser(createUserDto)
  }

  @Get('user')
  async getAll(): Promise<User[]> {
    return this.createUserUseCase.getAllUsers()
  }

  @Post('login')
  async login(@Body() loginDto: LoginUserDto) {
    return this.createUserUseCase.login(loginDto.email, loginDto.password)
  }
}
