import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TiposPlanRespositoryPort } from '../../../domain/ports/repositories/tipos-plan.repository.port';
import { TipoPlanEntity } from '../../../domain/entities/plan-sesion/tipo-plan.entity';

@Injectable({
  providedIn: 'root'
})
export class GetTipoPlanesByIdUseCase {

  private _TipoPlanesrespository  = inject(TiposPlanRespositoryPort);

  execute( id: string):Observable<TipoPlanEntity>{
    return this._TipoPlanesrespository.getTipoPlanById( id );
  }
}















