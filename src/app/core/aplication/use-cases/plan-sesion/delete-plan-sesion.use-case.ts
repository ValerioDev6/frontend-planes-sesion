import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PlanSesionRespositoryPort } from '../../../domain/ports/repositories/plan-sesion.repository.port';

@Injectable({
  providedIn: 'root',
})
export class DeletePlanSesionUseCase {

  private PlanSesionRepository = inject(PlanSesionRespositoryPort);

  execute(PlanSesionId:string): Observable<void> {
    return this.PlanSesionRepository.deletePlanSesion(PlanSesionId);
  }
}
