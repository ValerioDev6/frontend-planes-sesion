
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TiposPlanRespositoryPort } from '../../../domain/ports/repositories/tipos-plan.repository.port';
import { TipoPlanEntity } from '../../../domain/entities/plan-sesion/tipo-plan.entity';

@Injectable({
  providedIn: 'root'
})
export class UpdateTipoPlanUseCase {

  private _TipoPlanrespository  = inject(TiposPlanRespositoryPort);

  execute( TipoPlan: TipoPlanEntity) :Observable<void>{
    return this._TipoPlanrespository.updateTipoPlan( TipoPlan );
  }
}
















