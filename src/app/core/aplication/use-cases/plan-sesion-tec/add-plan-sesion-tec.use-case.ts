
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PlanSesionTecEntity } from '../../../domain/entities/plan-sesion-tec.entity';
import { PlanSesionTecRespositoryPort } from '../../../domain/ports/repositories/plan-sesion-tec.repository.port';

@Injectable({
  providedIn: 'root'
})
export class AddPlanSesionTecUseCase {

  private PlanSesionTecRepository = inject(PlanSesionTecRespositoryPort);

  execute( PlanSesionTec:PlanSesionTecEntity): Observable<PlanSesionTecEntity> {
    return this.PlanSesionTecRepository.addPlanSesionTec( PlanSesionTec )
  }

}