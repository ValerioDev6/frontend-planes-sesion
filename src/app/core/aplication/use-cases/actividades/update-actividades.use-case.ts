
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ActividadesRespositoryPort } from '../../../domain/ports/repositories/actividades.repository.port';
import { ActividadesEntity } from '../../../domain/entities/plan-sesion/actividades.entity';

@Injectable({
  providedIn: 'root'
})
export class UpdateActividadesUseCase {

  private _Actividadesrespository  = inject(ActividadesRespositoryPort);

  execute( Actividades: ActividadesEntity) :Observable<void>{
    return this._Actividadesrespository.updateActividades( Actividades );
  }
}
















