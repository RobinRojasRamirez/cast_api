import { UsersRepository } from './users.repository';
import { User } from 'src/infraestructure/schemas/user.schema';
export declare class UsersService {
    private readonly usersRepository;
    constructor(usersRepository: UsersRepository);
    create(userData: Partial<User>): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
    getAllUsers(): Promise<User[]>;
}
