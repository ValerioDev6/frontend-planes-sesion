import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AprobacionRespositoryPort } from '../../../domain/ports/repositories/aprobacion.repository.port';
import { AprobacionEntity } from '../../../domain/entities/aprobacion.entity';

@Injectable({
  providedIn: 'root'
})
export class GetAprobacionesUseCase {

  private _Aprobacionesrespository  = inject(AprobacionRespositoryPort);

  execute():Observable<AprobacionEntity[]> {
    return this._Aprobacionesrespository.getAprobaciones()
  }
}
