import { OtrosDto } from "../../../infrastructure/dto/recursos/otros.dto"
import { OtrosEntity } from "../../entities/recursos/otros.entity"

export class OtrosMapper {
  static fromDtoToDomain( dto : OtrosDto): OtrosEntity {
    return {
      id : dto.id,
      nombre: dto.nombre,

    }
  }

  static fromDomainToDto( entity: OtrosEntity):OtrosDto{
    return {
      id : entity.id,
      nombre: entity.nombre,

    }
  }
}
