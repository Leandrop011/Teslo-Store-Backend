import {
  IsArray,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  MinLength,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

// ! DTO PARA LLEVAR LA DATA POR LA API, USAMOS CLASS VALIDATOR PARA DECORAR
export class CreateProductDto {
  // ! PROPIEDAD TITLE DECORADA
  @ApiProperty({
    description: 'Product title(unique)',
    nullable: false,
    minLength: 1 
  })
  @IsString()
  @MinLength(1)
  public title!: string;

  // ! PROPIEDAD PRICE DECORADA
  @ApiProperty()
  @IsNumber()
  @IsPositive()
  @IsNotEmpty()
  public price!: number;
  
  // ! PROPIEDAD SIZES DECORADA
  @ApiProperty()
  @IsString({ each: true }) // ? todo lo del array debe ser string
  @IsArray()
  public sizes!: string[];
  
  // ! PROPIEDAD GENDER DECORADA
  @ApiProperty()
  @IsIn(['men', 'women', 'kid', 'unisex']) // ? solo se permite esas opciones de ingreso
  public gender!: string;
  
  // ! PROPIEDAD DESCRIPTION DECORADA
  @ApiProperty()
  @IsString()
  @IsOptional()
  public description?: string;
  
  // ! PROPIEDAD SLUG DECORADA
  @ApiProperty()
  @IsString()
  @IsOptional()
  public slug?: string;
  
  // ! PROPIEDAD STOCK DECORADA
  @ApiProperty()
  @IsInt()
  @IsPositive()
  @IsOptional()
  public stock?: number;
  
  // ! PROPIEDA DE TAGS
  @ApiProperty()
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  public tags?: string[];
  
  // ! PROPIEDAD IMAGES
  @ApiProperty()
  @IsString({ each: true })
  @IsArray()
  @IsOptional()
  public images?: string[];

}
