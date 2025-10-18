
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { FirmaRespositoryPort } from '../../../domain/ports/repositories/firma.respository.port';

@Injectable({
  providedIn: 'root'
})
export class DeleteFirmaUseCase {

  private _Firmarespository  = inject(FirmaRespositoryPort);

  execute( firmaID: string):Observable<void> {
    return this._Firmarespository.deleteFirma( firmaID );
  }

}
