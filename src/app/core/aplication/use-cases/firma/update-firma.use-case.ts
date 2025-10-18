
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { FirmaEntity } from '../../../domain/entities/firma.entity';
import { FirmaRespositoryPort } from '../../../domain/ports/repositories/firma.respository.port';

@Injectable({
  providedIn: 'root'
})
export class UpdateFirmaUseCase {

  private _Firmarespository  = inject(FirmaRespositoryPort);

  execute( Firma: FirmaEntity) :Observable<void>{
    return this._Firmarespository.updateFirma( Firma );
  }
}
















