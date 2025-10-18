import { UserDto } from "../../infrastructure/dto/user.dto";
import { UserEntity } from "../entities/user.entity";


export class UserMapper {
  static fromDtoToDomain( dto: UserDto):UserEntity {
    return new UserEntity(
      dto.id,
      dto.usuario,
      dto.apellidos,
      dto.email,
      dto.edad,
      dto.tipo_usuario,
      dto.estado,
      dto.imagen,
    )
  }

  static fromDomainToDto( entity: UserEntity):UserDto {
    return {
      id : entity.id,
      usuario : entity.usuario,
      apellidos : entity.apellidos,
      email : entity.email,
      edad : entity.edad,
      tipo_usuario : entity.tipo_usuario,
      estado : entity.estado,
      imagen : entity.imagen,
    }
  }
}
