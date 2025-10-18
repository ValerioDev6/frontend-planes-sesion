import { MaterialesDto } from "../../../infrastructure/dto/recursos/materiales.dto"
import { MaterialesEntity } from "../../entities/recursos/materiales.entity"


export class MaterialesMapper {
  static fromDtoToDomain( dto : MaterialesDto): MaterialesEntity {
    return {
      id : dto.id,
      nombre: dto.nombre,

    }
  }

  static fromDomainToDto( entity: MaterialesEntity):MaterialesDto{
    return {
      id : entity.id,
      nombre: entity.nombre,

    }
  }
}
