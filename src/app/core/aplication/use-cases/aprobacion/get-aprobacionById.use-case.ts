import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AprobacionRespositoryPort } from '../../../domain/ports/repositories/aprobacion.repository.port';
import { AprobacionEntity } from '../../../domain/entities/aprobacion.entity';

@Injectable({
  providedIn: 'root'
})
export class GetAprobacionesByIdUseCase {

  private _Aprobacionesrespository  = inject(AprobacionRespositoryPort);

  execute( id: string):Observable<AprobacionEntity>{
    return this._Aprobacionesrespository.getAprobacionById( id );
  }
}















