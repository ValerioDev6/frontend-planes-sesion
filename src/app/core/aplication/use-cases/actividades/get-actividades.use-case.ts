import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AprobacionEntity } from '../../../domain/entities/aprobacion.entity';
import { ActividadesRespositoryPort } from '../../../domain/ports/repositories/actividades.repository.port';
import { ActividadesEntity } from '../../../domain/entities/plan-sesion/actividades.entity';

@Injectable({
  providedIn: 'root'
})
export class GetActividadesUseCase {

  private _Actividadesesrespository  = inject(ActividadesRespositoryPort);

  execute():Observable<ActividadesEntity[]> {
    return this._Actividadesesrespository.getActividades()
  }
}
