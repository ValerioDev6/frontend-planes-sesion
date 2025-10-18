
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AprobacionRespositoryPort } from '../../../domain/ports/repositories/aprobacion.repository.port';
import { ObjetivosRespositoryPort } from '../../../domain/ports/repositories/objetivos.repository.port';

@Injectable({
  providedIn: 'root'
})
export class DeleteObjetivosUseCase {

  private _Objetivosesrespository  = inject(ObjetivosRespositoryPort);

  execute( ObjetivosId: string):Observable<void> {
    return this._Objetivosesrespository.deleteObjetivos( ObjetivosId );
  }

}
