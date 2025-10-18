import { MediosDto } from "../../../infrastructure/dto/ayudas/medios.dto"
import { MediosEntity } from "../../entities/ayudas/medios.entity"


export class MediosMapper {
  static  fromDtoToDomain( dto: MediosDto): MediosEntity {
    return {
      id: dto.id,
      nombre: dto.nombre,
    }
  }

  static fromDomainToDto( entity: MediosEntity):MediosDto {
    return {
      id: entity.id,
      nombre: entity.nombre
    }
  }
}