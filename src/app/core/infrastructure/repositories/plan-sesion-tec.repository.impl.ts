import { inject, Injectable } from '@angular/core';
import { PlanSesionTecRespositoryPort } from '../../domain/ports/repositories/plan-sesion-tec.repository.port';
import { Observable } from 'rxjs';
import { PlanSesionTecEntity } from '../../domain/entities/plan-sesion-tec.entity';
import { PlanSesionTecService } from '../services/plan-sesion-tec.service';

@Injectable({
  providedIn: 'root'
})
export class PlanSesionTecRepositoryIml implements PlanSesionTecRespositoryPort {

  private _planSesionTecService = inject(PlanSesionTecService);

  getPlanSesionTecs(): Observable<PlanSesionTecEntity[]> {
      return  this._planSesionTecService.getPlanSesionTecs();
  }
  addPlanSesionTec(PlanSesionTec: PlanSesionTecEntity): Observable<PlanSesionTecEntity> {
      return this._planSesionTecService.addPlanSesionTec( PlanSesionTec );
  }
  updatePlanSesionTec(PlanSesionTec: PlanSesionTecEntity): Observable<void> {
      throw new Error('Method not implemented.');
  }
  deletePlanSesionTec(id: string): Observable<void> {
      throw new Error('Method not implemented.');
  }
  getPlanSesionTecById(id: string): Observable<PlanSesionTecEntity> {
      throw new Error('Method not implemented.');
  }
}