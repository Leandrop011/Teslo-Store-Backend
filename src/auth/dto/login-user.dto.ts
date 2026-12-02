import {
  IsEmail,
  IsNotEmpty,
  IsString,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

// ! DTO QUE MANEJARA LA INFO QUE NOS ENVIE PARA EL LOGIN DEL USER
export class LoginUserDTO {
  // * PROPIEDAD EMAIL, DEBE SER STRING Y EMAIL
  @ApiProperty({
    description: 'User email(unique)',
    example: 'test1@google.com',
    nullable: false,
  })
  @IsString()
  @IsEmail()
  public email!: string;

  // * PROPIEDAD PASSWORD, DEBE SER STRING, MIN Y MAX
  // * ADEMAS DEBE CUMPLIR CON UNA ESTRUCTURA(EXPRESION REGULAR)
  @ApiProperty({
    description: 'User password',
    example: 'dniewuybdiABSIUbdauiN1212@',
    nullable: false,
  })
  @IsNotEmpty()
  public password!: string;
}
