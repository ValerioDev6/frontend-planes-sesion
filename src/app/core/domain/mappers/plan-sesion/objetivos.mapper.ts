import { ObjetivosDto } from "../../../infrastructure/dto/objetivos.dto"
import { ObjetivosEntity } from "../../entities/plan-sesion/objetivos.entity"



export class ObjetivosMapper {
  static fromDtoToDomain( dto : ObjetivosDto): ObjetivosEntity {
    return {
      id : dto.id,
      descripcion: dto.descripcion,
    }
  }

  static fromDomainToDto( entity: ObjetivosEntity):ObjetivosDto{
    return {
      id : entity.id,
      descripcion: entity.descripcion,
    }
  }
}
