import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { CoreModule } from './core/core.module'
import { CatsController } from './infraestructure/controllers/cats.controller'
import { MongooseModule } from '@nestjs/mongoose'
import { UsersModule } from './modules/user/user.module'
import { UserController } from './infraestructure/controllers/auth.controller'

@Module({
  imports: [
    CoreModule,
    UsersModule,
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot('mongodb://localhost:27017', {
      dbName: 'miBaseDeDatos'
    })
  ],
  controllers: [CatsController, UserController]
})
export class AppModule {}
