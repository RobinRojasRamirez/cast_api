import { UsersRepository } from './users.repository'
import * as bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt'
import { CreateUserResponseDto } from 'src/modules/user/dtos/create-user-response.dto'
import { User } from 'src/infraestructure/schemas/user.schema'
import {
  BadRequestException,
  Injectable,
  UnauthorizedException
} from '@nestjs/common'

@Injectable()
export class CreateUserUseCase {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly jwtService: JwtService
  ) {}

  async createUser(createUserDto: User): Promise<CreateUserResponseDto> {
    const userExist = await this.usersRepository.findByEmail(
      createUserDto.email
    )
    if (userExist) {
      throw new BadRequestException('El usuario ya existe')
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10)
    const user = await this.usersRepository.create({
      ...createUserDto,
      password: hashedPassword
    })

    const payload = { id: user._id, email: user.email }
    const token = this.jwtService.sign(payload)

    // devolver tipado con DTO
    return { user, token }
  }

  async getAllUsers(): Promise<User[]> {
    return this.usersRepository.getAllUsers()
  }

  async login(
    email: string,
    password: string
  ): Promise<{ user: Partial<User>; token: string }> {
    const user = await this.usersRepository.findByEmail(email)
    if (!user) throw new UnauthorizedException('Email o contraseña incorrectos')

    const passwordMatch = await bcrypt.compare(password, user.password)
    if (!passwordMatch)
      throw new UnauthorizedException('Email o contraseña incorrectos')

    const payload = { id: user._id, email: user.email }
    const token = this.jwtService.sign(payload)

    return {
      user: {
        _id: user._id,
        email: user.email,
        name: user.name
      },
      token
    }
  }
}
