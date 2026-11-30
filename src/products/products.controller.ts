import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';

import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PaginationDTO } from '../common/dto/pagination.dto';
import { Auth, GetUser } from '../auth/decorators';
import { ValidRolesEnum } from '../auth/interfaces';
import { User } from '../auth/entities/user.entity';
import { ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Product } from './entities';

@ApiTags('Products') // * el tag en la documentacion en swager(de estos endpoints)
@Controller('products')
// @Auth() // ? es necesario que este autenticado para que use cualquier ruta
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // ! ENDPOINT POST QUE CREA UN NUEVO PRODUCT (PROTEGIDA)
  @Post()
  @Auth(ValidRolesEnum.admin)
  @ApiResponse({
    status: 201,
    description: 'Product was created',
    type: Product,
  })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  @ApiResponse({ status: 403, description: 'Forbidden. Token releated' })
  create(@Body() createProductDto: CreateProductDto, @GetUser() user: User) {
    return this.productsService.create(createProductDto, user);
  }

  // ! ENDPOINT GET QUE OBTIENE UNA CANTIDAD DE PRODUCT (PAGINADOS) (REQUIERE AUTHENTICATION)
  @Get()
  @ApiResponse({ status: 200, description: 'Products returned' })
  findAll(@Query() paginationDTO: PaginationDTO) {
    return this.productsService.findAll(paginationDTO);
  }

  // ! ENDPOINT GET QUE OBTIENE UN PRODUCT POR ID
  @Get(':term')
  @ApiParam({
    name: 'term',
    type: String,
    description: 'UUID, título o slug',
    example: `Men's 3D Large Wordmark Tee`,
  })
  @ApiResponse({ status: 200, description: 'Product finded' })
  @ApiResponse({ status: 404, description: 'Product not founded' })
  findOne(
    @Param('term')
    term: string,
  ) {
    return this.productsService.findOnePlain(term);
  }
  
  // ! ENDPOINT PATCH QUE ACTUALIZA UN PRODUCT POR ID (PROTEGIDA)
  @Patch(':id')
  @ApiParam({
    name: 'id',
    type: String,
    description: 'UUID product',
    example: `0afe14a0-dbe8-4bde-a1ac-ccb9a901f35d`,
  })
  @ApiResponse({ status: 200, description: 'Product was updated' })
  @ApiResponse({ status: 404, description: 'Product not founded' })
  @ApiResponse({ status: 403, description: 'Forbidden. Token releated' })
  @Auth(ValidRolesEnum.admin)
  update(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
    @Body() updateProductDto: UpdateProductDto,
    @GetUser() user: User, // ? decorador qu eobtiene el user que esta realizando esa accion
  ) {
    return this.productsService.update(id, updateProductDto, user);
  }
  
  // ! ENDPOINT DELETE QUE ELIMINA UN PRODUCT POR ID (PROTEGIDA)
  @Delete(':id')
  @ApiParam({
    name: 'id',
    type: String,
    description: 'UUID product',
    example: `0afe14a0-dbe8-4bde-a1ac-ccb9a901f35d`,
  })
  @ApiResponse({ status: 200, description: 'Product was deleted' })
  @ApiResponse({ status: 404, description: 'Product not founded' })
  @ApiResponse({ status: 403, description: 'Forbidden. Token releated' })
  @Auth(ValidRolesEnum.admin, ValidRolesEnum.superUser)
  remove(@Param('id', new ParseUUIDPipe({ version: '4' })) id: string) {
    return this.productsService.remove(id);
  }
}
