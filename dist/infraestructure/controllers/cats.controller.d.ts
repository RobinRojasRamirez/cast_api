import { Response } from 'express';
import { CatBreed } from 'src/core/domain/cat-breed.interface';
import { CatsUseCase } from '../../core/application/cats-use-cases/cats.use-case';
import { ImageUseCase } from 'src/core/application/cats-use-cases/image.use-cate';
export declare class CatsController {
    private readonly catsUseCase;
    private readonly imageUseCase;
    constructor(catsUseCase: CatsUseCase, imageUseCase: ImageUseCase);
    getBreeds(page?: number, rowSize?: number, search?: string): Promise<import("../../core/application/cats-use-cases/cats.use-case").PagedResult<import("../../core/domain/cat-breed-list.interface").CatBreedList>>;
    breeds(): Promise<CatBreed[]>;
    breedById(id: string): Promise<CatBreed>;
    imageById(id: string): Promise<any>;
    search(filter: string, res: Response): Promise<CatBreed[]>;
}
