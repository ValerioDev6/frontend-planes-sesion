import { Injectable, inject } from '@angular/core';
import { DireccionZonalRespositoryPort } from '../../../domain/ports/repositories/direccion-zonal.repostory.port';
import { Observable } from 'rxjs';
import { DireccionZonalEntity } from '../../../domain/entities/direccion-zonal.entity';

@Injectable({
  providedIn: 'root'
})
export class GetDireccionByIdZonalUseCase {

  private _direccionZonalRepository = inject(DireccionZonalRespositoryPort);


  execute( id: string):Observable<DireccionZonalEntity> {
    return this._direccionZonalRepository.getDireccionZonalById(id);
  }

}
