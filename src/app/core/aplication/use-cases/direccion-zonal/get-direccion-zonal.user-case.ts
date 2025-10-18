import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { DireccionZonalEntity } from '../../../domain/entities/direccion-zonal.entity';
import { DireccionZonalRespositoryPort } from '../../../domain/ports/repositories/direccion-zonal.repostory.port';

@Injectable({
  providedIn: 'root'
})
export class GetDirecionZonalesUseCase {

  private _direccionZonalRespositoryPort = inject(DireccionZonalRespositoryPort);

  execute():Observable<DireccionZonalEntity[]> {
    return this._direccionZonalRespositoryPort.getDireccionZonal()
  }
}
