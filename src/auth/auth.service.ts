import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import * as bcrypt from "bcrypt";

import { User } from './entities/user.entity';
import { CreateUserDTO, LoginUserDTO } from './dto/index';
import { JwtPayloadInterface } from './interfaces/jwt-payload.interface';

@Injectable()
export class AuthService {
  
  // * logger objetc
  private readonly logger: Logger = new Logger('AuthService');
  
  constructor(
    // ? repo de user
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    // ? service ya creado e importado en el jwtmodule
    private readonly jwtService: JwtService,
  ) {}
  
  // * METODO QUE CREARA UN NUEVO USER
  async createUser(createUserDto: CreateUserDTO) {
    try {
      // ? desestructuramos el content dto
      const {password, ...userData} = createUserDto;
      
      // ? creamos una instancia/registro para guardar en la db
      const user = this.userRepository.create({
        // ? data
        ...userData,
        // ? password encriptada, usamos el paquete 'bcrypt'
        // ? para encriptarla en un hash( un codigo encriptado irrecuperable )
        password: bcrypt.hashSync( password, 10 ),
      });
      
      // ? guardamos en la db ese user
      await this.userRepository.save(user);
      
      // ? retornamos
      // * cada jwt se relaciona con el payload(email)
      // * asi que ahi hay relacion con el user y el jwt
      return {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        isActive: user.isActive,
        roles: user.roles,
        token: this.getJwToken({id: user.id}) // ? jwt
      };
    } catch (error: any) {
      this.handleDBExceptions(error);
    }
  }
  
  // * METODO QUE REALIZARA LA VERIFICACION Y EL LOGIN DE UN USER
  async loginUser(loginUserDto: LoginUserDTO) {
    try {
      // ? desestructuramos lo que nos da el user
      const {password, email} = loginUserDto;
      
      // ? buscamos el user en la db segun el email y solo retornamos email y password 
      const user = await this.userRepository.findOne({
        where: {email}, // ? solo el registro que haga match con este email
        select: {email: true, password: true, id: true}
      });
      
      // ? si no lo encuentra(malas credenciales o not founded)
      if (!user) {
        throw new NotFoundException('Error, user not founded(email incorrect)')
      }
      
      // ? usamos de bcrypt, el metodo compareSync, que esto nos sirve
      // ? para comparar la password actual con el hash guardado
      // ? esto se logra con unas configuraciones ya guardadas en el hash 
      // ? llamada 'salt', se obtiene esta salt y se replica en la password actual
      // ? y si se llega al mismo hash hay match y devuelve true
      // * seria necesario saber la password correcta para hacer match
      if (!bcrypt.compareSync(password, user.password)) {
        throw new UnauthorizedException('Error, credentials incorrect(password)')
      }
      
      // ? retornamos
      return {
        id: user.id,
        email: user.email, 
        token: this.getJwToken({id: user.id})
      };
    } catch (error: any) {
      this.handleDBExceptions(error);
    }
  }

  // * METODO QUE VUELVE A GENERAR/REVALIDAR UN JWT HACIA UN USER
  public async checkAuthStatus(user: User) {
    
    // ? user 
    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      token: this.getJwToken({id: user.id}) // ? generar nuevo jwt
    }
  }

  // * METODO PARA GENERAR UN JWT( RECOMENDABLE USAR EL ID, EN LUGAR DEL EMAIL )
  private getJwToken( payload: JwtPayloadInterface ){
    // ? generar el jwt en base al paylaod
    const token = this.jwtService.sign( payload );
    return token;
  }

  // * METODO QUE MANEJARA SEGUN UN CODIGO DE ERROR, EJECUTARA UNA EXCEPTION
  private handleDBExceptions(error: any): never {
    
    if (error.code === '404' || error.code === '400') {
      throw new NotFoundException('Error, user not founded');
    }
    
    if (error.code === '401') {
      throw new UnauthorizedException('Error, credenciales incorrectas.');
    }
    
    if (error.code === '23505') {
      throw new BadRequestException(`Error: ${error}`);
    }
    
    // ? (si es un error propio de nest devolvemos ese error mismo que se nos dio(try))
    // ? asi podemos eejcutar nuestras propias exception personalizadas
    if (error instanceof HttpException) throw error;

    this.logger.log(`Error: ${error}`);
    
    throw new InternalServerErrorException('Error, check server logs');
  }
}
