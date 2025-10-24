import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { CatBreedList } from '../../domain/cat-breed-list.interface';
import { CatBreed } from '../../domain/cat-breed.interface';
import { ImageUseCase } from './image.use-cate';
export interface PagedResult<T> {
    data: T[];
    totalRecords: number;
}
export declare class CatsUseCase {
    private readonly httpService;
    private readonly imageUseCase;
    private configService;
    private readonly aceBaseURI;
    private readonly apiKey;
    constructor(httpService: HttpService, imageUseCase: ImageUseCase, configService: ConfigService);
    breeds(page: number, rowSize: number, search?: string): Promise<PagedResult<CatBreedList>>;
    listBreeds(): Promise<CatBreed[]>;
    breedsById(id: string): Promise<CatBreed>;
    search(filter: string): Promise<CatBreed[]>;
}
