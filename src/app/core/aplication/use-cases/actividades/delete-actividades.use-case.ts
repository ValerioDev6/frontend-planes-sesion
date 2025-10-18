
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ActividadesRespositoryPort } from '../../../domain/ports/repositories/actividades.repository.port';

@Injectable({
  providedIn: 'root'
})
export class DeleteActividadesUseCase {

  private _ActividadesRespository  = inject(ActividadesRespositoryPort);

  execute( ActividadesId: string):Observable<void> {
    return this._ActividadesRespository.deleteActividades( ActividadesId );
  }

}
