import { PlanSesionTecDto } from "../../infrastructure/dto/plan-sesion-tec.dto"
import { PlanSesionTecEntity } from "../entities/plan-sesion-tec.entity"


export class PlanSesionTecMapper {

  static fromDtoToDomain( dto: PlanSesionTecDto ): PlanSesionTecEntity {
    return {
      id:                   dto.id,
      nombre_sesion:        dto.nombre_sesion,
      id_cfp:               dto.id_cfp,
      nombre_cfp:           dto.nombre_cfp,
      id_instructor:        dto.id_instructor,
      nombre_instructor:    dto.nombre_instructor,
      id_carrera:           dto.id_carrera,
      nombre_carrera:       dto.nombre_carrera,
      id_materia:           dto.id_materia,
      nombre_materia:       dto.nombre_materia,
      id_semestre:          dto.id_semestre,
      nombre_semestre:      dto.nombre_semestre,
      id_tema:              dto.id_tema,
      nombre_tema:          dto.nombre_tema,
      id_objetivo:          dto.id_objetivo,
      descripcion_objetivo: dto.descripcion_objetivo,
      motivacion:           dto.motivacion,
      desarrollo_tema:      dto.desarrollo_tema,
      evaluacion:           dto.evaluacion,
      conclusiones:         dto.conclusiones,
      estrategias:          dto.estrategias,
      medios_didacticos:    dto.medios_didacticos,
      metodologia:          dto.metodologia,
      id_firma:             dto.id_firma,
      firma_url:            dto.firma_url,
    }
  }

  static fromDomainToDto( entity: PlanSesionTecEntity): PlanSesionTecDto {

    return {
      id:                   entity.id,
      nombre_sesion:        entity.nombre_sesion,
      id_cfp:               entity.id_cfp,
      nombre_cfp:           entity.nombre_cfp,
      id_instructor:        entity.id_instructor,
      nombre_instructor:    entity.nombre_instructor,
      id_carrera:           entity.id_carrera,
      nombre_carrera:       entity.nombre_carrera,
      id_materia:           entity.id_materia,
      nombre_materia:       entity.nombre_materia,
      id_semestre:          entity.id_semestre,
      nombre_semestre:      entity.nombre_semestre,
      id_tema:              entity.id_tema,
      nombre_tema:          entity.nombre_tema,
      id_objetivo:          entity.id_objetivo,
      descripcion_objetivo: entity.descripcion_objetivo,
      motivacion:           entity.motivacion,
      desarrollo_tema:      entity.desarrollo_tema,
      evaluacion:           entity.evaluacion,
      conclusiones:         entity.conclusiones,
      estrategias:          entity.estrategias,
      medios_didacticos:    entity.medios_didacticos,
      metodologia:          entity.metodologia,
      id_firma:             entity.id_firma,
      firma_url:            entity.firma_url,
    }
  }

}