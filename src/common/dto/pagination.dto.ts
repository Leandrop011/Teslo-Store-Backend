import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsNumber, IsOptional, IsPositive, Min } from "class-validator";

// ! DTO QUE SE USA PARA LA PAGINATION / RESIVIR Y TRANSPORTAR QUERY PARAMS
export class PaginationDTO{

    // * LIMIT
    @ApiProperty({
        default: 10,
        description: 'How many rows do you need'
    })
    @IsOptional()
    @IsPositive()
    @Type(() => Number) // ? realizar la transformacion con el transformer class
    public limit?: number;
    
    // * OFFSET
    @ApiProperty({
        default: 0,
        description: 'How many rows do you need to skip'
    })
    @IsOptional()
    @IsNumber()
    @Min(0)
    @Type(() => Number)
    public offset?: number;

}
