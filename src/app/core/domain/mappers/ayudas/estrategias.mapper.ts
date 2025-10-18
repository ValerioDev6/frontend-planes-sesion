import { EstrategiaDto } from "../../../infrastructure/dto/ayudas/estrategias.dto"
import { EstrategiasEntity } from "../../entities/ayudas/estrategias.entity"




export class EstrategiasMapper {
  static  fromDtoToDomain( dto: EstrategiaDto): EstrategiasEntity {
    return {
      id: dto.id,
      nombre: dto.nombre,
    }
  }

  static fromDomainToDto( entity: EstrategiasEntity):EstrategiaDto {
    return {
      id: entity.id,
      nombre: entity.nombre
    }
  }
}