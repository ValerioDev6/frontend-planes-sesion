import { TareaDto } from "../../infrastructure/dto/tarea.dto"
import { TareaEntiy } from "../entities/tarea.entity"


export class TareaMapper {
  static fromDtoToDomain( dto : TareaDto): TareaEntiy {
    return {
      id : dto.id,
      nombre_tarea: dto.nombre_tarea,
      descripcion:dto.descripcion,
      id_materia: dto.id_materia,
      nombre_materia: dto.nombre_materia

    }
  }

  static fromDomainToDto( entity: TareaEntiy):TareaDto{
    return {
      id : entity.id,
      nombre_tarea: entity.nombre_tarea,
      descripcion:entity.descripcion,
      id_materia: entity.id_materia,
      nombre_materia: entity.nombre_materia
    }
  }
}
