
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TiposPlanRespositoryPort } from '../../../domain/ports/repositories/tipos-plan.repository.port';

@Injectable({
  providedIn: 'root'
})
export class DeleteTipoPlanesUseCase {

  private _TipoPlanesrespository  = inject(TiposPlanRespositoryPort);

  execute( TipoPlanId: string):Observable<void> {
    return this._TipoPlanesrespository.deleteTipoPlan( TipoPlanId );
  }

}
