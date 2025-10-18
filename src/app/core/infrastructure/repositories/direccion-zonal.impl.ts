import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { DireccionZonalEntity } from '../../domain/entities/direccion-zonal.entity';
import { DireccionZonalService } from '../services/direccion-zonal.service';
import { DireccionZonalRespositoryPort } from '../../domain/ports/repositories/direccion-zonal.repostory.port';

@Injectable({
  providedIn: 'root',
})
export class DireccionZonalRespositoryImpl implements DireccionZonalRespositoryPort{
  private _direcionZonalService = inject(DireccionZonalService);

  getDireccionZonal(): Observable<DireccionZonalEntity[]> {
    return this._direcionZonalService.getDirecionZonales();
  }
  addDireccionZonal(
    direccion: DireccionZonalEntity
  ): Observable<DireccionZonalEntity> {
    return this._direcionZonalService.addDireccionZonal(direccion);
  }
  updateDireccionZonal(direccion: DireccionZonalEntity): Observable<void> {
    return this._direcionZonalService.updateDireccionZonal(direccion);
  }
  deleteDireccionZonal(id: string): Observable<void> {
    return this._direcionZonalService.deleteDireccionZonal(id);
  }
  getDireccionZonalById(id: string): Observable<DireccionZonalEntity> {
    return this._direcionZonalService.getDirecionZonalById(id);
  }
}
