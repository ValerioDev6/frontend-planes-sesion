import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PlanSesionTecRespositoryPort } from '../../../domain/ports/repositories/plan-sesion-tec.repository.port';
import { PlanSesionTecEntity } from '../../../domain/entities/plan-sesion-tec.entity';

@Injectable({
  providedIn: 'root'
})
export class GetPlanSesionTecUseCase {

  private perfilRepository = inject(PlanSesionTecRespositoryPort);

  execute(): Observable<PlanSesionTecEntity[]> {
    return this.perfilRepository.getPlanSesionTecs();
  }

}