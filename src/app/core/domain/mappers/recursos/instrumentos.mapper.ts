import { InstrumentosDto } from "../../../infrastructure/dto/recursos/instrumentos.dto"
import { InstrumentosEntity } from '../../entities/recursos/intrumentos.entity';

export class InstrumentosMapper {
  static fromDtoToDomain( dto : InstrumentosDto): InstrumentosEntity {
    return {
      id : dto.id,
      nombre: dto.nombre,

    }
  }

  static fromDomainToDto( entity: InstrumentosEntity):InstrumentosDto{
    return {
      id : entity.id,
      nombre: entity.nombre,

    }
  }
}
