import { MaquinasDto } from "../../../infrastructure/dto/recursos/maquinas.dito"
import { MaquinasEntity } from "../../entities/recursos/maquinas.entity"


export class MaquinasMapper {
  static fromDtoToDomain( dto : MaquinasDto): MaquinasEntity {
    return {
      id : dto.id,
      nombre: dto.nombre,

    }
  }

  static fromDomainToDto( entity: MaquinasEntity):MaquinasDto{
    return {
      id : entity.id,
      nombre: entity.nombre,

    }
  }
}
