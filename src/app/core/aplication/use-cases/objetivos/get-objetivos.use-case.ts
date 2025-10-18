import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AprobacionRespositoryPort } from '../../../domain/ports/repositories/aprobacion.repository.port';
import { AprobacionEntity } from '../../../domain/entities/aprobacion.entity';
import { ObjetivosRespositoryPort } from '../../../domain/ports/repositories/objetivos.repository.port';
import { ObjetivosEntity } from '../../../domain/entities/plan-sesion/objetivos.entity';

@Injectable({
  providedIn: 'root'
})
export class GetObjetivosUseCase {

  private _Objetivosrespository  = inject(ObjetivosRespositoryPort);

  execute():Observable<ObjetivosEntity[]> {
    return this._Objetivosrespository.getObjetivos()
  }
}
