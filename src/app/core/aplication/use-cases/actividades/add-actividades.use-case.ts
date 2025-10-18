import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ActividadesRespositoryPort } from '../../../domain/ports/repositories/actividades.repository.port';
import { ActividadesEntity } from '../../../domain/entities/plan-sesion/actividades.entity';

@Injectable({
  providedIn: 'root'
})
export class AddActividadesUseCase {

  private _Actividadesesrespository  = inject(ActividadesRespositoryPort);

  execute( Actividadeses: ActividadesEntity):Observable<ActividadesEntity>{
    return this._Actividadesesrespository.addActividades( Actividadeses );
  }
}
