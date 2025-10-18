
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PlanSesionEntity } from '../../../domain/entities/plan-sesion.entity';
import { PlanSesionRespositoryPort } from '../../../domain/ports/repositories/plan-sesion.repository.port';

@Injectable({
  providedIn: 'root'
})
export class AddPlanSesionUseCase {

  private PlanSesionRepository = inject(PlanSesionRespositoryPort);

  execute( PlanSesion:PlanSesionEntity): Observable<PlanSesionEntity> {
    return this.PlanSesionRepository.addPlanSesion( PlanSesion )
  }

}