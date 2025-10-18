import { CfpDto } from "../../infrastructure/dto/cfp.dto";
import { CfpEntiTy } from "../entities/cfp.entity";



export class CfpMapper {
  static fromDtoToDomain( dto : CfpDto): CfpEntiTy {
    return {
      id : dto.id,
      nombre_cfp: dto.nombre_cfp,
      id_direccion_zonal: dto.id_direccion_zonal,
      nombre_direccion_zonal: dto.nombre_direccion_zonal
    }
  }

  static fromDomainToDto( entity: CfpEntiTy):CfpDto{
    return {
      id : entity.id,
      nombre_cfp: entity.nombre_cfp,
      id_direccion_zonal : entity.id_direccion_zonal,
      nombre_direccion_zonal: entity.nombre_direccion_zonal
    }
  }
}
