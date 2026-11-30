import {
  IsEmail,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

// ! DTO QUE MANEJARA LA INFO QUE NOS ENVIE PARA LA CREACION DE UN USER
export class CreateUserDTO {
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
  @IsString()
  @MinLength(6)
  @MaxLength(50)
  @Matches(
    // ? expresion regular que se debe de cumplir
    /^(?![.\n])(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[\W_]).*$/,
    {
      message:
      'The password must have a Uppercase, lowercase letter, special character and a number',
    },
  )
  public password!: string;
  
  // * PROPIEDAD FULLNAME
  @ApiProperty({
    description: 'User fullname',
    example: 'Patroclo Eltio',
    nullable: false,
  })
  @IsString()
  @MinLength(1)
  public fullName!: string;
}
