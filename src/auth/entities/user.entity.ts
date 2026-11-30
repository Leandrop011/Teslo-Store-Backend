import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Product } from '../../products/entities';
import { ApiProperty } from '@nestjs/swagger';

// ! ENTIDAD USERS
@Entity({ name: 'users' })
export class User {
  // * PRIMARY KEY UUID
  @ApiProperty({
    example: 'a85b0195-c25b-4840-8f84-1ac871568dd7', // ? example id user in documentation
    description: 'User ID( UUID )' // ? description
  })
  @PrimaryGeneratedColumn('uuid')
  public id!: string;

  // * COLUMN EMAIL UNIQUE
  @ApiProperty()
  @Column('text', {
    nullable: false,
    unique: true,
  })
  public email!: string;

  // * COLUMN PASSWORD
  @ApiProperty()
  @Column('text', {
    nullable: false,
    // ? al momento de realizar una consulta de un registro de user
    // ? el value password no se incluira
    select: false,
  })
  public password!: string;

  // * COLUMN FULLNAME
  @ApiProperty()
  @Column('text', {
    nullable: false,
  })
  public fullName!: string;

  // * COLUMN ISACTIVE
  @ApiProperty()
  @Column('bool', {
    nullable: false,
    default: true,
  })
  public isActive!: boolean;

  // * COLUMN ROLES
  @ApiProperty()
  @Column('text', {
    array: true,
    nullable: false,
    default: ['user'],
  })
  public roles!: string[];

  // ! BEFOREINSERT
  @BeforeInsert()
  checkFieldsBeforeInsert() {
    this.email = this.email.toLowerCase().trim();
  }

  // ! BEFOREUPDATE
  @BeforeUpdate()
  checkFieldsBeforeUpdate() {
    this.checkFieldsBeforeInsert();
  }

  // ! RELACION CON PRODUCTS (PARA SABER QUIEN CREA O EDITA CADA PRODUCT)
  // ! AQUI NO SE CREA UNA COLUMN PRODUCT(ES LA PADRE)
  @OneToMany(() => Product, (product) => product.user)
  public product?: Product;
}
