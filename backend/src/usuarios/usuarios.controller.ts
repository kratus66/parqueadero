import { BadRequestException, Body, Controller, Post, Get, Param, Put, Delete } from '@nestjs/common';
import { newUser } from './dto/newUser';
import { UsuariosService } from './usuarios.service';
import { Usuario } from './interfaces/usuarioInterface';

@Controller('usuarios')


export class UsuariosController {

    constructor(private readonly usuariosService: UsuariosService) {
     }

    @Post()
    async createUser(@Body() user: newUser): Promise<Usuario> {
        try{
       const nuevoUsuario = await  this.usuariosService.createUser(user);
       return nuevoUsuario;
        } catch (error) {
            throw new BadRequestException(`Error creating user: ${error.message}`);    
        }   

    }
    @Get()
    async getAllUsers(): Promise<Usuario[]> {
        return await this.usuariosService.getUser();

    }


    @Get(":id")
    async getUserId(@Param("id") id:string):Promise <Usuario>{
        return await this.usuariosService.getUserId(id);
    }

    @Put(":id")
    async updateUser(@Param("id") id:string, @Body() user:newUser ): Promise<Usuario>{
        return await this.usuariosService.updateUserId(id, user);
        
    }
}
