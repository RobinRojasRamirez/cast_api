import { CreateUserUseCase } from 'src/core/application/user-use-case/create-user.usecase';
import { User } from '../schemas/user.schema';
import { LoginUserDto } from 'src/modules/user/dtos/login-user.dto';
export declare class UserController {
    private readonly createUserUseCase;
    constructor(createUserUseCase: CreateUserUseCase);
    createUser(createUserDto: User): Promise<import("../../modules/user/dtos/create-user-response.dto").CreateUserResponseDto>;
    getAll(): Promise<User[]>;
    login(loginDto: LoginUserDto): Promise<{
        user: Partial<User>;
        token: string;
    }>;
}
