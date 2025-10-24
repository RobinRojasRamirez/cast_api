import { Body, Controller, Get, Param, Post, Query, Res } from '@nestjs/common'
import { Response } from 'express'
import { CatBreed } from 'src/core/domain/cat-breed.interface'
import { CatsUseCase } from '../../core/application/cats-use-cases/cats.use-case'
import { ImageUseCase } from 'src/core/application/cats-use-cases/image.use-cate'

@Controller('/api/cats')
export class CatsController {
  constructor(
    private readonly catsUseCase: CatsUseCase,
    private readonly imageUseCase: ImageUseCase
  ) {}

  @Get('breeds')
  async getBreeds(
    @Query('page') page = 0,
    @Query('rowSize') rowSize = 10,
    @Query('search') search?: string
  ) {
    return this.catsUseCase.breeds(page, rowSize, search)
  }

  @Get('/list/breeds')
  async breeds(): Promise<CatBreed[]> {
    return this.catsUseCase.listBreeds()
  }

  @Get('/breeds/:id')
  async breedById(@Param('id') id: string): Promise<CatBreed> {
    return this.catsUseCase.breedsById(id)
  }

  @Get('/image/:id')
  async imageById(@Param('id') id: string): Promise<any> {
    return this.imageUseCase.getImageByBreedId(id)
  }

  @Post('/search')
  async search(
    @Body('filter') filter: string,
    @Res() res: Response
  ): Promise<CatBreed[]> {
    const breedsFilter = await this.catsUseCase.search(filter)
    res.status(200).json({
      statusCode: 200,
      message: 'Datos filtrados',
      data: breedsFilter
    })
    return
  }
}
