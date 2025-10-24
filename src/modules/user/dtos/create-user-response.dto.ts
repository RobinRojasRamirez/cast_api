import { User } from 'src/infraestructure/schemas/user.schema'
export class CreateUserResponseDto {
  user: User
  token: string
}
