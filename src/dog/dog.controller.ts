import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { DogService } from './dog.service';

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

  @Post('edit')
  public modifyDetail(@Body() body: any): string {
    console.log('body:', body);

    return this.catService.modifyDetail();
  }
}
