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
exports.ImageUseCase = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
let ImageUseCase = class ImageUseCase {
    constructor(httpService) {
        this.httpService = httpService;
        this.aceBaseURI = process.env.API_URL;
    }
    async getById(id) {
        try {
            const image = await (0, rxjs_1.firstValueFrom)(this.httpService
                .get(`${this.aceBaseURI}images/${id}`)
                .pipe((0, rxjs_1.map)((response) => response.data)));
            return image;
        }
        catch (error) {
            throw new common_1.BadRequestException('No se encontro el servicio');
        }
    }
    async getByBreedId(breedId) {
        try {
            const image = await (0, rxjs_1.firstValueFrom)(this.httpService
                .get(`${this.aceBaseURI}images/search?breed_ids=${breedId}`)
                .pipe((0, rxjs_1.map)((response) => response.data)));
            return image;
        }
        catch (error) {
            throw new common_1.BadRequestException('No se encontro el servicio');
        }
    }
    async getImageByBreedId(breedId) {
        try {
            const images = await (0, rxjs_1.firstValueFrom)(this.httpService
                .get(`${this.aceBaseURI}images/search`, {
                params: {
                    limit: 10,
                    breed_ids: breedId
                }
            })
                .pipe((0, rxjs_1.map)((response) => response.data)));
            return images;
        }
        catch (error) {
            throw new common_1.BadRequestException('No se encontraron imágenes para ese breedId');
        }
    }
};
exports.ImageUseCase = ImageUseCase;
exports.ImageUseCase = ImageUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], ImageUseCase);
//# sourceMappingURL=image.use-cate.js.map