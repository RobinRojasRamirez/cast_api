import { HttpService } from '@nestjs/axios';
import { Image } from '../../domain/image.interface';
export declare class ImageUseCase {
    private readonly httpService;
    private readonly aceBaseURI;
    constructor(httpService: HttpService);
    getById(id: string): Promise<Image>;
    getByBreedId(breedId: string): Promise<Image>;
    getImageByBreedId(breedId: string): Promise<any[]>;
}
