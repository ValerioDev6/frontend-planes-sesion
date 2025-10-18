
import { PlanSesionDto } from "../../infrastructure/dto/plan-sesion.dto"
import { PlanSesionEntity } from "../entities/plan-sesion.entity"

export class PlanSesionMapper {

  static fromDtoToDomain( dto: PlanSesionDto ): PlanSesionEntity {
    return {
      id:                  dto.id,
      nombre_plan:         dto.nombre_plan,
      id_instructor:       dto.id_instructor,
      nombre_instructor:   dto.nombre_instructor,
      id_tema:             dto.id_tema,
      nombre_tema:         dto.nombre_tema,
      id_tipo_plan:        dto.id_tipo_plan,
      nombre_tipo_plan:    dto.nombre_tipo_plan,
      id_objetivo:         dto.id_objetivo,
      descripcion_objetivo:dto.descripcion_objetivo,
      id_actividad:        dto.id_actividad,
      nombre_actividad:    dto.nombre_actividad,
      id_firma:            dto.id_firma,
      fecha_firma:         dto.fecha_firma,
      id_cfp:              dto.id_cfp,
      nombre_cfp:          dto.nombre_cfp,
      id_carrera:          dto.id_carrera,
      nombre_carrera:      dto.nombre_carrera,
      id_materia:          dto.id_materia,
      nombre_materia:      dto.nombre_materia,
      id_semestre:         dto.id_semestre,
      nombre_semestre:     dto.nombre_semestre,
      id_materiales:       dto.id_materiales,
      nombre_materiales:   dto.nombre_materiales,
      id_maquinas:         dto.id_maquinas,
      nombre_maquinas:     dto.nombre_maquinas,
      id_herramientas:     dto.id_herramientas,
      nombre_herramientas: dto.nombre_herramientas,
      id_equipos:          dto.id_equipos,
      nombre_equipos:      dto.nombre_equipos,
      id_instrumentos:     dto.id_instrumentos,
      nombre_instrumentos: dto.nombre_instrumentos,
      id_otros_recursos:   dto.id_otros_recursos,
      nombre_otros_recursos:  dto.nombre_otros_recursos,
      motivacion:          dto.motivacion,
      demostracion:        dto.demostracion,
      aplicacion:          dto.aplicacion,
      evaluacion:          dto.evaluacion,
    }
  }

  static fromDomainToDto( entity: PlanSesionEntity): PlanSesionDto {

    return {
      id:                  entity.id,
      nombre_plan:         entity.nombre_plan,
      id_instructor:       entity.id_instructor,
      nombre_instructor:   entity.nombre_instructor,
      id_tema:             entity.id_tema,
      nombre_tema:         entity.nombre_tema,
      id_tipo_plan:        entity.id_tipo_plan,
      nombre_tipo_plan:    entity.nombre_tipo_plan,
      id_objetivo:         entity.id_objetivo,
      descripcion_objetivo:entity.descripcion_objetivo,
      id_actividad:        entity.id_actividad,
      nombre_actividad:    entity.nombre_actividad,
      id_firma:            entity.id_firma,
      fecha_firma:         entity.fecha_firma,
      id_cfp:              entity.id_cfp,
      nombre_cfp:          entity.nombre_cfp,
      id_carrera:          entity.id_carrera,
      nombre_carrera:      entity.nombre_carrera,
      id_materia:          entity.id_materia,
      nombre_materia:      entity.nombre_materia,
      id_semestre:         entity.id_semestre,
      nombre_semestre:     entity.nombre_semestre,
      id_materiales:       entity.id_materiales,
      nombre_materiales:   entity.nombre_materiales,
      id_maquinas:         entity.id_maquinas,
      nombre_maquinas:     entity.nombre_maquinas,
      id_herramientas:     entity.id_herramientas,
      nombre_herramientas: entity.nombre_herramientas,
      id_equipos:          entity.id_equipos,
      nombre_equipos:      entity.nombre_equipos,
      id_instrumentos:     entity.id_instrumentos,
      nombre_instrumentos: entity.nombre_instrumentos,
      id_otros_recursos:   entity.id_otros_recursos,
      nombre_otros_recursos:  entity.nombre_otros_recursos,
      motivacion:          entity.motivacion,
      demostracion:        entity.demostracion,
      aplicacion:          entity.aplicacion,
      evaluacion:          entity.evaluacion,
    }
  }

}