import { inject, Injectable } from '@angular/core';
import { TiposPlanRespositoryPort } from '../../domain/ports/repositories/tipos-plan.repository.port';
import { Observable } from 'rxjs';
import { TipoPlanEntity } from '../../domain/entities/plan-sesion/tipo-plan.entity';
import { TipoPlanService } from '../services/tipo-plan.service';

@Injectable({
  providedIn: 'root'
})
export class TiposPlanRepositoryImpl implements TiposPlanRespositoryPort {

  private _tipoPlanService = inject(TipoPlanService);

  getTipoPlanes(): Observable<TipoPlanEntity[]> {

      return this._tipoPlanService.getTiposPLanes();
  }
  addTipoPlan(TipoPlan: TipoPlanEntity): Observable<TipoPlanEntity> {

      return this._tipoPlanService.addTiposPLan( TipoPlan );
  }
  updateTipoPlan(TipoPlan: TipoPlanEntity): Observable<void> {

      return this._tipoPlanService.updateTiposPLan( TipoPlan );
  }
  deleteTipoPlan(id: string): Observable<void> {

      return this._tipoPlanService.deleteTiposPLan( id );
  }
  getTipoPlanById(id: string): Observable<TipoPlanEntity> {

      return this._tipoPlanService.getTiposPLanById( id );
  }
}