import { TiposPlanDto } from "../../../infrastructure/dto/tipos-plan.dto"
import { TipoPlanEntity } from "../../entities/plan-sesion/tipo-plan.entity"



export class TipoPlanMapper {
  static fromDtoToDomain( dto : TiposPlanDto): TipoPlanEntity {
    return {
      id : dto.id,
      nombre: dto.nombre,
    }
  }

  static fromDomainToDto( entity: TipoPlanEntity):TiposPlanDto{
    return {
      id : entity.id,
      nombre: entity.nombre,
    }
  }
}
