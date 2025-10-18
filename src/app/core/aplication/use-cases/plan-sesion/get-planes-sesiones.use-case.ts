import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PlanSesionRespositoryPort } from '../../../domain/ports/repositories/plan-sesion.repository.port';
import { PlanSesionEntity } from '../../../domain/entities/plan-sesion.entity';

@Injectable({
  providedIn: 'root'
})
export class GetPlanSesionUseCase {

  private perfilRepository = inject(PlanSesionRespositoryPort);

  execute(): Observable<PlanSesionEntity[]> {
    return this.perfilRepository.getPlanSesiones();
  }

}