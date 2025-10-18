import { FirmasDto } from "../../infrastructure/dto/firma.dto"
import { FirmaEntity } from "../entities/firma.entity"

export class FirmaMapper {
  static fromDtoToDomain( dto : FirmasDto): FirmaEntity {
    return {
      id:     dto.id,
      fecha_firma:  dto.fecha_firma,
      id_personal: dto.id_personal,
      nombre_personal:  dto.nombre_personal,
      firma_url: dto.firma_url,
      sello_url: dto.sello_url
    }
  }

  static fromDomainToDto( entity: FirmaEntity):FirmasDto{
    return {
      id:     entity.id,
      fecha_firma:  entity.fecha_firma,
      id_personal: entity.id_personal,
      nombre_personal:  entity.nombre_personal,
      firma_url: entity.firma_url,
      sello_url: entity.sello_url
    }
  }
}
