import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
  public getHello(): string {
    return 'HEllO';
  }

  public introduce(): string {
    return 'My name it Tom';
  }
}
