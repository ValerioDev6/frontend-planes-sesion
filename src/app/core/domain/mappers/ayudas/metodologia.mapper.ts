import { MetodologiaDto } from "../../../infrastructure/dto/ayudas/metodologia.dto"
import { MetodologiasEntity } from "../../entities/ayudas/metodologias.entity"



export class MetodologiasMapper {
  static  fromDtoToDomain( dto: MetodologiaDto): MetodologiasEntity {
    return {
      id: dto.id,
      nombre: dto.nombre,
    }
  }

  static fromDomainToDto( entity: MetodologiasEntity):MetodologiaDto {
    return {
      id: entity.id,
      nombre: entity.nombre
    }
  }
}