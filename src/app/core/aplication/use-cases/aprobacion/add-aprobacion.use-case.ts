import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AprobacionRespositoryPort } from '../../../domain/ports/repositories/aprobacion.repository.port';
import { AprobacionEntity } from '../../../domain/entities/aprobacion.entity';

@Injectable({
  providedIn: 'root'
})
export class AddAprobacionesUseCase {

  private _Aprobacionesrespository  = inject(AprobacionRespositoryPort);

  execute( Aprobaciones: AprobacionEntity):Observable<AprobacionEntity>{
    return this._Aprobacionesrespository.addAprobacion( Aprobaciones );
  }
}
