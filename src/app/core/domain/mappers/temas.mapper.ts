import { TemaDto } from "../../infrastructure/dto/temas.dto"
import { TemasEntity } from "../entities/temas.entity"

export class TemasMapper {
  static fromDtoToDomain( dto : TemaDto): TemasEntity {
    return {
      id : dto.id,
      nombre_tema: dto.nombre_tema,
      id_materia: dto.id_materia,
      nombre_materia: dto.nombre_materia

    }
  }

  static fromDomainToDto( entity: TemasEntity):TemaDto{
    return {
      id : entity.id,
      nombre_tema: entity.nombre_tema,
      id_materia: entity.id_materia,
      nombre_materia: entity.nombre_materia
    }
  }
}
