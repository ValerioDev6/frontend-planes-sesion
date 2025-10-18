import { AprobacionDto } from "../../infrastructure/dto/aprobacion.dto"
import { AprobacionEntity } from "../entities/aprobacion.entity"

export class AprobacionMapper {
  static fromDtoToDomain( dto : AprobacionDto): AprobacionEntity {
    return {
      id : dto.id,
      estado: dto.estado,
      fecha_aprobacion: dto.fecha_aprobacion,
      id_plan_sesion: dto.id_plan_sesion,
      nombre_plan: dto.nombre_plan
    }
  }

  static fromDomainToDto( entity: AprobacionEntity):AprobacionDto{
    return {
      id : entity.id,
      estado: entity.estado,
      fecha_aprobacion: entity.fecha_aprobacion,
      id_plan_sesion: entity.id_plan_sesion,
      nombre_plan: entity.nombre_plan
    }
  }
}
