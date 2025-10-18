import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ActividadesRespositoryPort } from '../../../domain/ports/repositories/actividades.repository.port';
import { ActividadesEntity } from '../../../domain/entities/plan-sesion/actividades.entity';

@Injectable({
  providedIn: 'root'
})
export class GetActividadesByIdUseCase {

  private _Actividadesnesrespository  = inject(ActividadesRespositoryPort);

  execute( id: string):Observable<ActividadesEntity>{
    return this._Actividadesnesrespository.getActividadesById( id );
  }
}















