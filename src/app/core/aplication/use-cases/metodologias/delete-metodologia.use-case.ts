import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MetodologiaRespositoryPort } from '../../../domain/ports/repositories/metodologias.repository';

@Injectable({
  providedIn: 'root'
})
export class DeleteMetodologiaUseCase {

  private _Metodologiarespository  = inject(MetodologiaRespositoryPort);

  execute( id: string ):Observable<void>{
    return this._Metodologiarespository.deleteMetodologia( id );
  }
}
