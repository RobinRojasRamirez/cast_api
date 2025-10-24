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
exports.CatsUseCase = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const rxjs_1 = require("rxjs");
const image_use_cate_1 = require("./image.use-cate");
let CatsUseCase = class CatsUseCase {
    constructor(httpService, imageUseCase, configService) {
        this.httpService = httpService;
        this.imageUseCase = imageUseCase;
        this.configService = configService;
        this.aceBaseURI = null;
        this.apiKey = 'live_JBT0Ah0Nt12iyl2IpjQVLDWjcLk0GQwf4zI9wBMfmfejKmcC31mOJp4yJz5TsOUP';
        this.aceBaseURI = this.configService.get('API_URL');
    }
    async breeds(page, rowSize, search) {
        try {
            const breeds = await (0, rxjs_1.firstValueFrom)(this.httpService
                .get(`${this.aceBaseURI}breeds`, {
                headers: { 'x-api-key': this.apiKey }
            })
                .pipe((0, rxjs_1.map)((response) => response.data)));
            let mappedBreeds = breeds.map((breed) => ({
                id: breed.id,
                name: breed.name,
                origin: breed.origin,
                temperament: breed.temperament,
                life_span: breed.life_span,
                image: breed.image,
                weight: breed.weight,
                cfa_url: breed.cfa_url
            }));
            if (search?.trim()) {
                const searchLower = search.toLowerCase();
                mappedBreeds = mappedBreeds.filter((b) => b.name.toLowerCase().includes(searchLower));
            }
            const totalRecords = mappedBreeds.length;
            const safePage = Math.max(0, page);
            const safeRowSize = Math.max(1, rowSize);
            const start = safePage * safeRowSize;
            const end = start + safeRowSize;
            const pagedData = mappedBreeds.slice(start, end);
            return {
                data: pagedData,
                totalRecords
            };
        }
        catch (error) {
            console.error('Error en TheCatAPI:', error?.response?.data || error.message);
            throw new common_1.BadRequestException('No se encontró el servicio de razas de gatos');
        }
    }
    async listBreeds() {
        try {
            const breeds = await (0, rxjs_1.firstValueFrom)(this.httpService
                .get(`${this.aceBaseURI}breeds`, {
                headers: { 'x-api-key': this.apiKey }
            })
                .pipe((0, rxjs_1.map)((response) => response.data)));
            return breeds;
        }
        catch (error) {
            throw new common_1.BadRequestException('No se encontró el servicio de razas de gatos');
        }
    }
    async breedsById(id) {
        try {
            const breed = await (0, rxjs_1.firstValueFrom)(this.httpService
                .get(`${this.aceBaseURI}breeds/${id}`)
                .pipe((0, rxjs_1.map)((response) => response.data)));
            const image = await this.imageUseCase.getById(breed.reference_image_id);
            delete image.breeds;
            breed.image = image ?? image;
            return breed;
        }
        catch (error) {
            throw new common_1.BadRequestException('No se encontro el servicio');
        }
    }
    async search(filter) {
        try {
            const breeds = await (0, rxjs_1.firstValueFrom)(this.httpService
                .get(`${this.aceBaseURI}breeds`)
                .pipe((0, rxjs_1.map)((response) => response.data)));
            const breedsFilter = breeds.filter((cat) => cat.id.includes(filter) || cat.name.includes(filter));
            return breedsFilter;
        }
        catch (error) {
            throw new common_1.BadRequestException('No se encontro el servicio');
        }
    }
};
exports.CatsUseCase = CatsUseCase;
exports.CatsUseCase = CatsUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService,
        image_use_cate_1.ImageUseCase,
        config_1.ConfigService])
], CatsUseCase);
//# sourceMappingURL=cats.use-case.js.map