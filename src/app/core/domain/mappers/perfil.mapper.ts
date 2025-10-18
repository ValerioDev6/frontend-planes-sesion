import { PerfilDto } from "../../infrastructure/dto/perfil.dto"
import { PerfilEntity } from "../entities/perfil.entity"


export class PerfilMapper {
  static fromDtoToDomain( dto : PerfilDto): PerfilEntity {
    return {
      id : dto.id,
      nombre: dto.nombre,
      id_personal: dto.id_personal,
      nombre_personal: dto.nombre_personal

    }
  }

  static fromDomainToDto( entity: PerfilEntity):PerfilDto{
    return {
      id : entity.id,
      nombre: entity.nombre,
      id_personal: entity.id_personal,
      nombre_personal: entity.nombre_personal
    }
  }
}
