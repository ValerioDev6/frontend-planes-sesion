
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AprobacionRespositoryPort } from '../../../domain/ports/repositories/aprobacion.repository.port';

@Injectable({
  providedIn: 'root'
})
export class DeleteAprobacionesUseCase {

  private _Aprobacionesrespository  = inject(AprobacionRespositoryPort);

  execute( aprobacionId: string):Observable<void> {
    return this._Aprobacionesrespository.deleteAprobacion( aprobacionId );
  }

}
