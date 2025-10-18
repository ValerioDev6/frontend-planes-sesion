import { CarreraDto } from "../../infrastructure/dto/carrera.dto"
import { CarreraEntity } from "../entities/carrera.entity"


export class CarreraMapper {
  static fromDtoToDomain( dto : CarreraDto): CarreraEntity {
    return {
      id : dto.id,
      nombre_carrera: dto.nombre_carrera,
      id_escuela: dto.id_escuela,
      nombre_escuela: dto.nombre_escuela
    }
  }

  static fromDomainToDto( entity: CarreraEntity):CarreraDto{
    return {
      id : entity.id,
      nombre_carrera: entity.nombre_carrera,
      id_escuela : entity.id_escuela,
      nombre_escuela: entity.nombre_escuela
    }
  }
}
