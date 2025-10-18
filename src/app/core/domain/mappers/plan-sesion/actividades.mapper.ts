import { ActividadesDto } from "../../../infrastructure/dto/actividades.dto"
import { ActividadesEntity } from "../../entities/plan-sesion/actividades.entity"


export class ActividadesMapper {
  static fromDtoToDomain( dto : ActividadesDto): ActividadesEntity {
    return {
      id : dto.id,
      nombre: dto.nombre,
    }
  }

  static fromDomainToDto( entity: ActividadesEntity):ActividadesDto{
    return {
      id : entity.id,
      nombre: entity.nombre,
    }
  }
}
