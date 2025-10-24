import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { User, UserDocument } from 'src/infraestructure/schemas/user.schema'

@Injectable()
export class UsersRepository {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>
  ) {}

  async create(userData: Partial<User>): Promise<User> {
    const user = new this.userModel(userData)
    return await user.save()
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.userModel.findOne({ email }).exec()
  }

  async getAllUsers(): Promise<User[]> {
    return await this.userModel.find().exec()
  }
}
