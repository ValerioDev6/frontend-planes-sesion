import { AyudasDto } from "../../infrastructure/dto/ayuda.dto";
import { AyudaEntity } from "../entities/ayuda.entity";



export class AyudaMapper {
  static  fromDtoToDomain( dto: AyudasDto): AyudaEntity {
    return {
      id: dto.id,
      id_estrategia: dto.id_estrategia,
      nombre_estrategia: dto.nombre_estrategia,
      id_medios: dto.id_medios,
      nombre_medios: dto.nombre_medios,
      id_metodologia: dto.id_metodologia,
      nombre_metodologia: dto.nombre_metodologia
    }
  }

  static fromDomainToDto( entity: AyudaEntity):AyudasDto {
    return {
      id: entity.id,
      id_estrategia: entity.id_estrategia,
      nombre_estrategia: entity.nombre_estrategia,
      id_medios: entity.id_medios,
      nombre_medios: entity.nombre_medios,
      id_metodologia: entity.id_metodologia,
      nombre_metodologia: entity.nombre_metodologia
    }
  }
}