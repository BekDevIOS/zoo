import { Controller, Get, Param, Query, Req } from '@nestjs/common';
import { DogService } from './dog.service';
import { Request } from 'express';

@Controller('dog')
export class DogController {
  constructor(private readonly catService: DogService) {}

  @Get()
  public getHello(): string {
    return this.catService.getHello();
  }

  @Get('great/:id')
  public introduce(@Param() parmas: any, @Query() query: any): string {
    console.log('parmas:', parmas);
    console.log('query:', query);
    return this.catService.introduce();
  }
}
