import { Controller, Get } from '@nestjs/common';

import { SeedService } from './seed.service';
import { ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('SEED')
@Controller('seed')
export class SeedController {
  constructor(private readonly seedService: SeedService) {}

  @Get()
  @ApiResponse({status: 200, description: 'SEED EXECUTED.'})
  // @Auth(ValidRolesEnum.admin) // ! solo para desarrollo (no en ambiente de produccion)
  executeSeed() {
    return this.seedService.runSeed();
  }

}
