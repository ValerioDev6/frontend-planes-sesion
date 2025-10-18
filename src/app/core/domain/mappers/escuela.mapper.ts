import { EscuelaDto } from "../../infrastructure/dto/escuela.dto"
import { EscuelaEntity } from "../entities/escuela.entity"

export class EscuelaMapper {
  static fromDtoToDomain( dto : EscuelaDto): EscuelaEntity {
    return {
      id : dto.id,
      nombre: dto.nombre,
      id_cfp: dto.id_cfp,
      nombre_cfp: dto.nombre_cfp
    }
  }

  static fromDomainToDto( entity: EscuelaEntity):EscuelaDto{
    return {
      id : entity.id,
      nombre: entity.nombre,
      id_cfp : entity.id_cfp,
      nombre_cfp: entity.nombre_cfp
    }
  }
}
