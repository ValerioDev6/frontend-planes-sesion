import { EquiposDto } from "../../../infrastructure/dto/recursos/equipos.dto"
import { EquiposEntity } from "../../entities/recursos/equipos.entity"

export class EquiposMapper {
  static fromDtoToDomain( dto : EquiposDto): EquiposEntity {
    return {
      id : dto.id,
      nombre: dto.nombre,

    }
  }

  static fromDomainToDto( entity: EquiposEntity):EquiposDto{
    return {
      id : entity.id,
      nombre: entity.nombre,

    }
  }
}
