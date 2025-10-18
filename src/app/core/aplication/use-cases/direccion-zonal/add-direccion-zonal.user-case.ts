



import { Injectable, inject } from '@angular/core';
import { DireccionZonalRespositoryPort } from '../../../domain/ports/repositories/direccion-zonal.repostory.port';
import { DireccionZonalEntity } from '../../../domain/entities/direccion-zonal.entity';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AddDireccionZonalUseCase {

  private _direccionZonalRepository  = inject(DireccionZonalRespositoryPort);

  execute( direccion: DireccionZonalEntity):Observable<DireccionZonalEntity>{
    return this._direccionZonalRepository.addDireccionZonal( direccion );
  }
}
