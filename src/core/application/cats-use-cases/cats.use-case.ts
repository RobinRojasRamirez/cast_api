import { HttpService } from '@nestjs/axios'
import { BadRequestException, Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { firstValueFrom, map } from 'rxjs'
import { CatBreedList } from '../../domain/cat-breed-list.interface'
import { CatBreed } from '../../domain/cat-breed.interface'
import { ImageUseCase } from './image.use-cate'
import { AxiosResponse } from 'axios'

export interface PagedResult<T> {
  data: T[]
  totalRecords: number
}

@Injectable()
export class CatsUseCase {
  private readonly aceBaseURI = null

  private readonly apiKey =
    'live_JBT0Ah0Nt12iyl2IpjQVLDWjcLk0GQwf4zI9wBMfmfejKmcC31mOJp4yJz5TsOUP'

  constructor(
    private readonly httpService: HttpService,
    private readonly imageUseCase: ImageUseCase,
    private configService: ConfigService
  ) {
    this.aceBaseURI = this.configService.get<string>('API_URL')
  }

  async breeds(
    page: number,
    rowSize: number,
    search?: string
  ): Promise<PagedResult<CatBreedList>> {
    try {
      const breeds: CatBreed[] = await firstValueFrom(
        this.httpService
          .get<CatBreed[]>(`${this.aceBaseURI}breeds`, {
            headers: { 'x-api-key': this.apiKey }
          })
          .pipe(map((response: AxiosResponse<CatBreed[]>) => response.data))
      )
      // Normalizamos solo id y name
      let mappedBreeds: CatBreedList[] = breeds.map((breed) => ({
        id: breed.id,
        name: breed.name,
        origin: breed.origin,
        temperament: breed.temperament,
        life_span: breed.life_span,
        image: breed.image,
        weight: breed.weight,
        cfa_url: breed.cfa_url
      }))
      // Aplicar búsqueda si existe
      if (search?.trim()) {
        const searchLower = search.toLowerCase()
        mappedBreeds = mappedBreeds.filter((b) =>
          b.name.toLowerCase().includes(searchLower)
        )
      }

      const totalRecords = mappedBreeds.length

      // Validar parámetros de paginación
      const safePage = Math.max(0, page)
      const safeRowSize = Math.max(1, rowSize)

      const start = safePage * safeRowSize
      const end = start + safeRowSize

      const pagedData = mappedBreeds.slice(start, end)

      return {
        data: pagedData,
        totalRecords
      }
    } catch (error) {
      console.error(
        'Error en TheCatAPI:',
        error?.response?.data || error.message
      )
      throw new BadRequestException(
        'No se encontró el servicio de razas de gatos'
      )
    }
  }

  async listBreeds(): Promise<CatBreed[]> {
    try {
      const breeds: CatBreed[] = await firstValueFrom(
        this.httpService
          .get<CatBreed[]>(`${this.aceBaseURI}breeds`, {
            headers: { 'x-api-key': this.apiKey }
          })
          .pipe(map((response: AxiosResponse<CatBreed[]>) => response.data))
      )
      return breeds
    } catch (error) {
      throw new BadRequestException(
        'No se encontró el servicio de razas de gatos'
      )
    }
  }

  async breedsById(id: string): Promise<CatBreed> {
    try {
      const breed: CatBreed = await firstValueFrom(
        this.httpService
          .get(`${this.aceBaseURI}breeds/${id}`)
          .pipe(map((response: any) => response.data))
      )

      const image = await this.imageUseCase.getById(breed.reference_image_id)
      delete image.breeds
      breed.image = image ?? image

      return breed
    } catch (error) {
      throw new BadRequestException('No se encontro el servicio')
    }
  }

  async search(filter: string): Promise<CatBreed[]> {
    try {
      const breeds: CatBreed[] = await firstValueFrom(
        this.httpService
          .get(`${this.aceBaseURI}breeds`)
          .pipe(map((response: any) => response.data))
      )

      const breedsFilter: CatBreed[] = breeds.filter(
        (cat) => cat.id.includes(filter) || cat.name.includes(filter)
      )

      return breedsFilter
    } catch (error) {
      throw new BadRequestException('No se encontro el servicio')
    }
  }
}
