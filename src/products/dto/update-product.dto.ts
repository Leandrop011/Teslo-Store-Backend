// import { PartialType } from '@nestjs/mapped-types';
// ? necesario para que extraiga los decoradores de swagger de las properties
import { PartialType } from '@nestjs/swagger'; 
import { CreateProductDto } from './create-product.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) {}
