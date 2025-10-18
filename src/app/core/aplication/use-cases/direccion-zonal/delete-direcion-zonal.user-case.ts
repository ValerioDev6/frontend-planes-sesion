import { Injectable, inject } from '@angular/core';
import { DireccionZonalRespositoryPort } from '../../../domain/ports/repositories/direccion-zonal.repostory.port';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class deleteDireccionZonalUseCase {

  private _direccionZonalRespository = inject(DireccionZonalRespositoryPort);
  execute( direccionId: string):Observable<void> {
    return this._direccionZonalRespository.deleteDireccionZonal( direccionId );
  }

}
