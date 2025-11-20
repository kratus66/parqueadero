import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
// interface
import { Usuario } from './interfaces/usuarioInterface';
// dto
import { newUser } from './dto/newUser';

let usuarios: Usuario[] = [
  {
    tipoDocumento: "CC",
    cedula: "1001234567",
    nombre: "Carlos",
    apellido: "Ramírez",
    correo: "carlos.ramirez@example.com",
    telefono: "3001234567",
    direccion: "Calle 10 #15-20"
  },
  {
    tipoDocumento: "CC",
    cedula: "1019876543",
    nombre: "María",
    apellido: "López",
    correo: "maria.lopez@example.com",
    telefono: "3019876543",
    direccion: "Carrera 8 #45-12"
  },
  {
    tipoDocumento: "TI",
    cedula: "990112233",
    nombre: "Juan",
    apellido: "Hernández",
    correo: "juan.hernandez@example.com",
    telefono: "3021122334",
    direccion: "Avenida Siempreviva 742"
  },
  {
    tipoDocumento: "CC",
    cedula: "1022233344",
    nombre: "Laura",
    apellido: "Gómez",
    correo: "laura.gomez@example.com",
    telefono: "3004455667",
    direccion: "Calle 50 #20-10"
  },
  {
    tipoDocumento: "CE",
    cedula: "2003344556",
    nombre: "Andrés",
    apellido: "Montoya",
    correo: "andres.montoya@example.com",
    telefono: "3157788990",
    direccion: "Transversal 23 #99-21"
  }
];

@Injectable()
export class UsuariosService {
    
  constructor() {}

  // ==================================================
  // CREATE
  // ==================================================
  createUser(user: newUser): Usuario {
    
    // Validar si ya existe
    const existe = usuarios.find(u => u.cedula === user.cedula);
    if (existe) {
      throw new BadRequestException("El usuario ya existe con esa cédula");
    }

    const nuevoUsuario: Usuario = {
      tipoDocumento: user.tipoDocumento,
      cedula: user.cedula,
      nombre: user.nombre,
      apellido: user.apellido,
      correo: user.correo,
      telefono: user.telefono,
      direccion: user.direccion
    };

    usuarios.push(nuevoUsuario);

    return nuevoUsuario;
  }

  // ==================================================
  // GET TODOS
  // ==================================================
  getUser(): Usuario[] {
    return usuarios;
  }

  // ==================================================
  // GET POR ID (CÉDULA)
  // ==================================================
  getUserId(id: string): Usuario {

    const usuario = usuarios.find(u => u.cedula === id);

    if (!usuario) {
      throw new NotFoundException("Usuario no encontrado");
    }

    return usuario;
  }

  // ==================================================
  // UPDATE
  // ==================================================
  updateUserId(id: string, user: newUser): Usuario {

    const usuario = usuarios.find(u => u.cedula === id);

    if (!usuario) {
      throw new NotFoundException('Error al actualizar: usuario no encontrado');
    }

    // Actualiza solo los campos enviados
    Object.assign(usuario, user);

    return usuario;
  }
}
