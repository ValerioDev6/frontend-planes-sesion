import { MateriasDto } from "../../infrastructure/dto/materias.dto"
import { MateriasEntity } from "../entities/materias.entity"

export class MateriasMapper {
  static fromDtoToDomain( dto : MateriasDto): MateriasEntity {
    return {
      id : dto.id,
      nombre_materia: dto.nombre_materia,
      id_carrera: dto.id_carrera,
      nombre_carrera: dto.nombre_carrera

    }
  }

  static fromDomainToDto( entity: MateriasEntity):MateriasDto{
    return {
      id : entity.id,
      nombre_materia: entity.nombre_materia,
      id_carrera: entity.id_carrera,
      nombre_carrera: entity.nombre_carrera
    }
  }
}
