import { inject, Injectable } from '@angular/core';
import { PlanSesionRespositoryPort } from '../../domain/ports/repositories/plan-sesion.repository.port';
import { Observable } from 'rxjs';
import { PlanSesionEntity } from '../../domain/entities/plan-sesion.entity';
import { PlanSesionService } from '../services/plan-sesion.service';

@Injectable({
  providedIn: 'root'
})
export class PlanSesionRepositoryImpl implements PlanSesionRespositoryPort {

  private _planSesionService = inject(PlanSesionService);

  getPlanSesiones(): Observable<PlanSesionEntity[]> {

      return this._planSesionService.getPlanSesiones();
  }
  addPlanSesion(PlanSesion: PlanSesionEntity): Observable<PlanSesionEntity> {

      return this._planSesionService.addPlanSesiones( PlanSesion );
  }
  updatePlanSesion(PlanSesion: PlanSesionEntity): Observable<void> {
    throw new Error('Method not implemented.');
  }
  deletePlanSesion(id: string): Observable<void> {
      return this._planSesionService.deletePlanSesion(id);
  }
  getPlanSesionById(id: string): Observable<PlanSesionEntity> {
      return this._planSesionService.getPlanSesionById(id);
  }
}