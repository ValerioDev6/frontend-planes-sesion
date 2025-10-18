import { PersonalDto } from "../../infrastructure/dto/personal.dto";
import { PersonalEntity } from "../entities/personal.entity";



export class PersonalMapper {

  static fromDtoToDomain( dto: PersonalDto ): PersonalEntity {
    return {
      id: dto.id,
      usuario: dto.usuario,
      id_cfp: dto.id_cfp,
      nombre_cfp: dto.nombre_cfp
    }
  }

  static fromDomainToDto( entity: PersonalEntity): PersonalDto {

    return {
      id: entity.id,
      usuario: entity.usuario,
      id_cfp: entity.id_cfp,
      nombre_cfp: entity.nombre_cfp
    }
  }

}