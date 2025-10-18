import { HerramientasDto } from "../../../infrastructure/dto/recursos/herramientas.dto"
import { HerramientasEntity } from "../../entities/recursos/herramientas.entity"


export class HerramientasMapper {
  static fromDtoToDomain( dto : HerramientasDto): HerramientasEntity {
    return {
      id : dto.id,
      nombre: dto.nombre,

    }
  }

  static fromDomainToDto( entity: HerramientasEntity):HerramientasDto{
    return {
      id : entity.id,
      nombre: entity.nombre,

    }
  }
}
