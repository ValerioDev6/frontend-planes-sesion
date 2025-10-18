import { SemestreDto } from "../../infrastructure/dto/semestres.dto"
import { SemestreEntity } from "../entities/semestre.entity"

export class SemestreMapper {
  static fromDtoToDomain( dto : SemestreDto): SemestreEntity {
    return {
      id : dto.id,
      nombre_semestre: dto.nombre_carrera,
      id_carrera: dto.id_carrera,
      nombre_carrera: dto.nombre_carrera

    }
  }

  static fromDomainToDto( entity: SemestreEntity):SemestreDto{
    return {
      id : entity.id,
      nombre_semestre: entity.nombre_carrera,
      id_carrera: entity.id_carrera,
      nombre_carrera: entity.nombre_carrera
    }
  }
}
