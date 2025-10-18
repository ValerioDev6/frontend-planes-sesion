import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { FirmaRespositoryPort } from '../../../domain/ports/repositories/firma.respository.port';
import { FirmaEntity } from '../../../domain/entities/firma.entity';

@Injectable({
  providedIn: 'root'
})
export class AddFirmaUseCase {

  private _Firmarespository  = inject(FirmaRespositoryPort);

  execute( Firma: FirmaEntity):Observable<FirmaEntity>{
    return this._Firmarespository.addFirma( Firma );
  }
}
