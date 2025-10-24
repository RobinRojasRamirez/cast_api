import { UsersRepository } from './users.repository';
import { JwtService } from '@nestjs/jwt';
import { CreateUserResponseDto } from 'src/modules/user/dtos/create-user-response.dto';
import { User } from 'src/infraestructure/schemas/user.schema';
export declare class CreateUserUseCase {
    private readonly usersRepository;
    private readonly jwtService;
    constructor(usersRepository: UsersRepository, jwtService: JwtService);
    createUser(createUserDto: User): Promise<CreateUserResponseDto>;
    getAllUsers(): Promise<User[]>;
    login(email: string, password: string): Promise<{
        user: Partial<User>;
        token: string;
    }>;
}
