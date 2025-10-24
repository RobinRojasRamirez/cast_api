"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUserUseCase = void 0;
const users_repository_1 = require("./users.repository");
const bcrypt = require("bcrypt");
const jwt_1 = require("@nestjs/jwt");
const common_1 = require("@nestjs/common");
let CreateUserUseCase = class CreateUserUseCase {
    constructor(usersRepository, jwtService) {
        this.usersRepository = usersRepository;
        this.jwtService = jwtService;
    }
    async createUser(createUserDto) {
        const userExist = await this.usersRepository.findByEmail(createUserDto.email);
        if (userExist) {
            throw new common_1.BadRequestException('El usuario ya existe');
        }
        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
        const user = await this.usersRepository.create({
            ...createUserDto,
            password: hashedPassword
        });
        const payload = { id: user._id, email: user.email };
        const token = this.jwtService.sign(payload);
        return { user, token };
    }
    async getAllUsers() {
        return this.usersRepository.getAllUsers();
    }
    async login(email, password) {
        const user = await this.usersRepository.findByEmail(email);
        if (!user)
            throw new common_1.UnauthorizedException('Email o contraseña incorrectos');
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch)
            throw new common_1.UnauthorizedException('Email o contraseña incorrectos');
        const payload = { id: user._id, email: user.email };
        const token = this.jwtService.sign(payload);
        return {
            user: {
                _id: user._id,
                email: user.email,
                name: user.name
            },
            token
        };
    }
};
exports.CreateUserUseCase = CreateUserUseCase;
exports.CreateUserUseCase = CreateUserUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_repository_1.UsersRepository,
        jwt_1.JwtService])
], CreateUserUseCase);
//# sourceMappingURL=create-user.usecase.js.map