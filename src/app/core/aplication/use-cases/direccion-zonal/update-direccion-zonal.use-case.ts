import { Injectable, inject } from '@angular/core';
import { DireccionZonalEntity } from '../../../domain/entities/direccion-zonal.entity';
import { Observable } from 'rxjs';
import { DireccionZonalRespositoryPort } from '../../../domain/ports/repositories/direccion-zonal.repostory.port';

@Injectable({
  providedIn: 'root'
})
export class UpdateDireccionZonalUseCase {

  private _direccionZonalRespository = inject(DireccionZonalRespositoryPort)

  execute( direccion: DireccionZonalEntity) :Observable<void>{
    return this._direccionZonalRespository.updateDireccionZonal( direccion );
  }
}
