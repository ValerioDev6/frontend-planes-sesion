import { DireccionZonalDto } from "../../infrastructure/dto/direccion-zonal.dto";
import { DireccionZonalEntity } from "../entities/direccion-zonal.entity";



export class DireccionZonalMapper {
  static fromDtoToDomain(dto: DireccionZonalDto): DireccionZonalEntity {
      return {
        id: dto.id,
        nombre: dto.nombre
      }
    }

  static fromDomainToDto(entity: DireccionZonalEntity): DireccionZonalDto {
      return {
          id: entity.id,
          nombre: entity.nombre,
      };
  }
}
