import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PlanSesionRespositoryPort } from '../../../domain/ports/repositories/plan-sesion.repository.port';
import { PlanSesionEntity } from '../../../domain/entities/plan-sesion.entity';

@Injectable({
  providedIn: 'root',
})
export class GetPlanSesionByIdUseCase {

  private PlanSesionRepository = inject(PlanSesionRespositoryPort);

  execute(PlanSesionId:string): Observable<PlanSesionEntity> {
    return this.PlanSesionRepository.getPlanSesionById(PlanSesionId);
  }
}
